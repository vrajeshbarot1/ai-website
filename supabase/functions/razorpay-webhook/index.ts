import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'
import { createHmac } from 'https://deno.land/std@0.168.0/node/crypto.ts'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type, x-razorpay-signature',
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const signature = req.headers.get('x-razorpay-signature')
    const body = await req.text()
    
    if (!signature) {
      throw new Error('Missing Razorpay signature')
    }

    // Verify webhook signature
    const webhookSecret = Deno.env.get('RAZORPAY_WEBHOOK_SECRET')
    if (!webhookSecret) {
      throw new Error('Webhook secret not configured')
    }

    const expectedSignature = createHmac('sha256', webhookSecret)
      .update(body)
      .digest('hex')

    if (expectedSignature !== signature) {
      throw new Error('Invalid webhook signature')
    }

    const event = JSON.parse(body)
    console.log('Webhook event:', event.event)

    // Initialize Supabase
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    )

    // Handle different webhook events
    switch (event.event) {
      case 'payment.captured':
        await handlePaymentCaptured(supabase, event.payload.payment.entity)
        break
      
      case 'payment.failed':
        await handlePaymentFailed(supabase, event.payload.payment.entity)
        break
      
      case 'subscription.charged':
        await handleSubscriptionCharged(supabase, event.payload.subscription.entity)
        break
      
      case 'subscription.cancelled':
        await handleSubscriptionCancelled(supabase, event.payload.subscription.entity)
        break
      
      default:
        console.log('Unhandled webhook event:', event.event)
    }

    return new Response(
      JSON.stringify({ status: 'success' }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200,
      },
    )
  } catch (error) {
    console.error('Webhook error:', error)
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 400,
      },
    )
  }
})

async function handlePaymentCaptured(supabase: any, payment: any) {
  console.log('Payment captured:', payment.id)
  
  // Update payment status
  await supabase
    .from('payments')
    .update({
      status: 'captured',
      updated_at: new Date().toISOString()
    })
    .eq('razorpay_payment_id', payment.id)
}

async function handlePaymentFailed(supabase: any, payment: any) {
  console.log('Payment failed:', payment.id)
  
  // Update payment status
  await supabase
    .from('payments')
    .update({
      status: 'failed',
      updated_at: new Date().toISOString()
    })
    .eq('razorpay_payment_id', payment.id)
}

async function handleSubscriptionCharged(supabase: any, subscription: any) {
  console.log('Subscription charged:', subscription.id)
  
  // Extend user subscription
  const { data: user } = await supabase
    .from('users')
    .select('*')
    .eq('razorpay_subscription_id', subscription.id)
    .single()

  if (user) {
    const newEndDate = new Date(user.subscription_end_date)
    newEndDate.setMonth(newEndDate.getMonth() + 1)

    await supabase
      .from('users')
      .update({
        subscription_end_date: newEndDate.toISOString(),
        subscription_status: 'active',
        updated_at: new Date().toISOString()
      })
      .eq('id', user.id)
  }
}

async function handleSubscriptionCancelled(supabase: any, subscription: any) {
  console.log('Subscription cancelled:', subscription.id)
  
  // Update user subscription status
  await supabase
    .from('users')
    .update({
      subscription_status: 'cancelled',
      updated_at: new Date().toISOString()
    })
    .eq('razorpay_subscription_id', subscription.id)
}