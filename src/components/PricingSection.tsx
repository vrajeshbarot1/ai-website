import React, { useState } from 'react';
import { Check, Star, Zap, Users, Crown, Shield } from 'lucide-react';

interface PricingSectionProps {
  currentUser?: any;
  onPlanSelect: (plan: 'pro' | 'team') => void;
}

const PricingSection: React.FC<PricingSectionProps> = ({ currentUser, onPlanSelect }) => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');

  const plans = [
    {
      id: 'free',
      name: 'Free',
      price: { monthly: 0, yearly: 0 },
      description: 'Perfect for getting started',
      icon: Zap,
      color: 'from-gray-500 to-gray-600',
      features: [
        '3 AI-generated websites',
        'Basic templates',
        'HTML/CSS export',
        'Community support',
        '1GB storage'
      ],
      limitations: [
        'No custom domains',
        'WebAI Studio branding',
        'Limited customization'
      ],
      popular: false,
      buttonText: 'Current Plan',
      buttonStyle: 'bg-gray-100 text-gray-600 cursor-not-allowed'
    },
    {
      id: 'pro',
      name: 'Pro',
      price: { monthly: 1599, yearly: 15990 },
      description: 'For professional developers',
      icon: Star,
      color: 'from-blue-500 to-purple-600',
      features: [
        'Unlimited AI websites',
        'Premium templates',
        'React/Vue.js export',
        'Priority support',
        '10GB storage',
        'Custom domains',
        'Remove branding',
        'Advanced customization',
        'SEO optimization',
        'Analytics integration'
      ],
      popular: true,
      buttonText: 'Upgrade to Pro',
      buttonStyle: 'bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:from-blue-600 hover:to-purple-700'
    },
    {
      id: 'team',
      name: 'Team',
      price: { monthly: 7999, yearly: 79990 },
      description: 'For teams and agencies',
      icon: Users,
      color: 'from-purple-500 to-pink-600',
      features: [
        'Everything in Pro',
        'Team collaboration',
        'Unlimited team members',
        '100GB storage',
        'White-label solution',
        'API access',
        'Custom integrations',
        'Dedicated support',
        'Advanced analytics',
        'Multi-brand management'
      ],
      popular: false,
      buttonText: 'Upgrade to Team',
      buttonStyle: 'bg-gradient-to-r from-purple-500 to-pink-600 text-white hover:from-purple-600 hover:to-pink-700'
    }
  ];

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0
    }).format(price);
  };

  const getDiscountPercentage = (monthly: number, yearly: number) => {
    if (monthly === 0) return 0;
    return Math.round(((monthly * 12 - yearly) / (monthly * 12)) * 100);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      {/* Header */}
      <div className="text-center mb-16">
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
          <Crown className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Choose Your Plan
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Unlock the full potential of AI-powered website generation
        </p>

        {/* Billing Toggle */}
        <div className="flex items-center justify-center space-x-4 mb-8">
          <span className={`text-sm font-medium ${billingCycle === 'monthly' ? 'text-gray-900' : 'text-gray-500'}`}>
            Monthly
          </span>
          <button
            onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'yearly' : 'monthly')}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
              billingCycle === 'yearly' ? 'bg-blue-600' : 'bg-gray-200'
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                billingCycle === 'yearly' ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
          <span className={`text-sm font-medium ${billingCycle === 'yearly' ? 'text-gray-900' : 'text-gray-500'}`}>
            Yearly
          </span>
          {billingCycle === 'yearly' && (
            <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
              Save up to 17%
            </span>
          )}
        </div>
      </div>

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        {plans.map((plan) => {
          const Icon = plan.icon;
          const currentPrice = plan.price[billingCycle];
          const isCurrentPlan = currentUser?.plan === plan.id;
          const discount = getDiscountPercentage(plan.price.monthly, plan.price.yearly);

          return (
            <div
              key={plan.id}
              className={`relative bg-white rounded-2xl shadow-lg border-2 transition-all duration-200 hover:shadow-xl ${
                plan.popular 
                  ? 'border-blue-500 transform scale-105' 
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-4 py-1 rounded-full text-sm font-medium">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="p-8">
                {/* Plan Header */}
                <div className="text-center mb-8">
                  <div className={`bg-gradient-to-r ${plan.color} w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                  <p className="text-gray-600 mb-4">{plan.description}</p>
                  
                  <div className="mb-4">
                    <span className="text-4xl font-bold text-gray-900">
                      {formatPrice(currentPrice)}
                    </span>
                    {plan.id !== 'free' && (
                      <span className="text-gray-600">
                        /{billingCycle === 'monthly' ? 'month' : 'year'}
                      </span>
                    )}
                  </div>

                  {billingCycle === 'yearly' && plan.id !== 'free' && discount > 0 && (
                    <div className="text-sm text-green-600 font-medium">
                      Save {discount}% with yearly billing
                    </div>
                  )}
                </div>

                {/* Features */}
                <div className="space-y-4 mb-8">
                  {plan.features.map((feature, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <Check className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                  
                  {plan.limitations && plan.limitations.map((limitation, index) => (
                    <div key={index} className="flex items-start space-x-3 opacity-60">
                      <div className="w-5 h-5 mt-0.5 flex-shrink-0">
                        <div className="w-3 h-3 border border-gray-400 rounded-full mx-auto mt-1"></div>
                      </div>
                      <span className="text-gray-500 text-sm">{limitation}</span>
                    </div>
                  ))}
                </div>

                {/* CTA Button */}
                <button
                  onClick={() => {
                    if (plan.id !== 'free' && !isCurrentPlan) {
                      onPlanSelect(plan.id as 'pro' | 'team');
                    }
                  }}
                  disabled={isCurrentPlan}
                  className={`w-full py-3 px-6 rounded-lg font-semibold transition-all duration-200 ${
                    isCurrentPlan 
                      ? plan.buttonStyle
                      : plan.id === 'free'
                      ? 'bg-gray-100 text-gray-600 cursor-not-allowed'
                      : `${plan.buttonStyle} transform hover:scale-105`
                  }`}
                >
                  {isCurrentPlan ? 'Current Plan' : plan.buttonText}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Trust Indicators */}
      <div className="text-center">
        <div className="flex items-center justify-center space-x-8 mb-8">
          <div className="flex items-center space-x-2 text-gray-600">
            <Shield className="w-5 h-5" />
            <span className="text-sm">Secure Payment</span>
          </div>
          <div className="flex items-center space-x-2 text-gray-600">
            <Check className="w-5 h-5" />
            <span className="text-sm">30-day Money Back</span>
          </div>
          <div className="flex items-center space-x-2 text-gray-600">
            <Zap className="w-5 h-5" />
            <span className="text-sm">Instant Activation</span>
          </div>
        </div>
        
        <p className="text-sm text-gray-500">
          All plans include SSL certificates, 99.9% uptime guarantee, and 24/7 support.
          <br />
          Prices are in Indian Rupees (INR). Cancel anytime.
        </p>
      </div>
    </div>
  );
};

export default PricingSection;