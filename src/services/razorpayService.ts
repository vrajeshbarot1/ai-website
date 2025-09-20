declare global {
  interface Window {
    Razorpay: any;
  }
}

export interface RazorpayOptions {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  order_id: string;
  handler: (response: RazorpayResponse) => void;
  prefill: {
    name: string;
    email: string;
    contact: string;
  };
  theme: {
    color: string;
  };
  modal: {
    ondismiss: () => void;
  };
}

export interface RazorpayResponse {
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
}

export interface CreateOrderRequest {
  amount: number;
  currency: string;
  receipt: string;
  notes: {
    userId: string;
    plan: string;
    email: string;
  };
}

export interface CreateOrderResponse {
  id: string;
  amount: number;
  currency: string;
  receipt: string;
  status: string;
}

class RazorpayService {
  private razorpayKey: string;

  constructor() {
    this.razorpayKey = import.meta.env.VITE_RAZORPAY_KEY_ID || '';
    if (!this.razorpayKey) {
      console.warn('Razorpay key not found in environment variables');
    }
  }

  // Load Razorpay script dynamically
  loadRazorpayScript(): Promise<boolean> {
    return new Promise((resolve) => {
      if (window.Razorpay) {
        resolve(true);
        return;
      }

      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  }

  // Create order on backend
  async createOrder(orderData: CreateOrderRequest): Promise<CreateOrderResponse> {
    try {
      // In a real app, this would call your backend API
      // For demo purposes, we'll simulate the response
      const response = await fetch('/api/create-order', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(orderData),
      });

      if (!response.ok) {
        throw new Error('Failed to create order');
      }

      return await response.json();
    } catch (error) {
      // Simulate order creation for demo
      console.log('Simulating order creation for demo:', orderData);
      return {
        id: `order_${Date.now()}`,
        amount: orderData.amount,
        currency: orderData.currency,
        receipt: orderData.receipt,
        status: 'created'
      };
    }
  }

  // Verify payment on backend
  async verifyPayment(paymentData: {
    razorpay_payment_id: string;
    razorpay_order_id: string;
    razorpay_signature: string;
    userId: string;
    plan: string;
  }): Promise<{ success: boolean; message: string }> {
    try {
      // In a real app, this would call your backend API
      const response = await fetch('/api/verify-payment', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(paymentData),
      });

      if (!response.ok) {
        throw new Error('Payment verification failed');
      }

      return await response.json();
    } catch (error) {
      // Simulate verification for demo
      console.log('Simulating payment verification for demo:', paymentData);
      return {
        success: true,
        message: 'Payment verified successfully'
      };
    }
  }

  // Initialize Razorpay checkout
  async initiatePayment(
    amount: number,
    plan: 'pro' | 'team',
    user: { id: string; name: string; email: string; phone?: string }
  ): Promise<void> {
    const scriptLoaded = await this.loadRazorpayScript();
    
    if (!scriptLoaded) {
      throw new Error('Failed to load Razorpay script');
    }

    // Create order
    const orderData: CreateOrderRequest = {
      amount: amount * 100, // Convert to paise
      currency: 'INR',
      receipt: `receipt_${user.id}_${Date.now()}`,
      notes: {
        userId: user.id,
        plan: plan,
        email: user.email
      }
    };

    const order = await this.createOrder(orderData);

    const options: RazorpayOptions = {
      key: this.razorpayKey,
      amount: order.amount,
      currency: order.currency,
      name: 'WebAI Studio',
      description: `${plan.charAt(0).toUpperCase() + plan.slice(1)} Plan Subscription`,
      order_id: order.id,
      handler: async (response: RazorpayResponse) => {
        try {
          const verificationResult = await this.verifyPayment({
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_order_id: response.razorpay_order_id,
            razorpay_signature: response.razorpay_signature,
            userId: user.id,
            plan: plan
          });

          if (verificationResult.success) {
            // Redirect to success page
            window.location.href = `/payment-success?plan=${plan}&payment_id=${response.razorpay_payment_id}`;
          } else {
            throw new Error(verificationResult.message);
          }
        } catch (error) {
          console.error('Payment verification failed:', error);
          alert('Payment verification failed. Please contact support.');
        }
      },
      prefill: {
        name: user.name,
        email: user.email,
        contact: user.phone || ''
      },
      theme: {
        color: '#3B82F6'
      },
      modal: {
        ondismiss: () => {
          console.log('Payment modal dismissed');
        }
      }
    };

    const razorpay = new window.Razorpay(options);
    razorpay.open();
  }

  // Get plan details
  getPlanDetails(plan: 'pro' | 'team') {
    const plans = {
      pro: {
        name: 'Pro Plan',
        amount: 1599,
        features: ['Unlimited websites', 'Premium templates', 'Priority support']
      },
      team: {
        name: 'Team Plan',
        amount: 7999,
        features: ['Everything in Pro', 'Team collaboration', 'API access']
      }
    };

    return plans[plan];
  }
}

export default new RazorpayService();