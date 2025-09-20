import React, { useEffect, useState } from 'react';
import { CheckCircle, Sparkles, ArrowRight, Download } from 'lucide-react';

interface PaymentSuccessProps {
  plan: 'pro' | 'team';
  onContinue: () => void;
}

const PaymentSuccess: React.FC<PaymentSuccessProps> = ({ plan, onContinue }) => {
  const [showConfetti, setShowConfetti] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowConfetti(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  const planDetails = {
    pro: {
      name: 'Pro Plan',
      price: '₹1,599/month',
      color: 'from-blue-500 to-purple-600',
      features: [
        'Unlimited AI websites',
        'Premium templates',
        'React/Vue.js export',
        'Custom domains',
        'Priority support'
      ]
    },
    team: {
      name: 'Team Plan',
      price: '₹7,999/month',
      color: 'from-purple-500 to-pink-600',
      features: [
        'Everything in Pro',
        'Team collaboration',
        'Unlimited team members',
        'White-label solution',
        'API access'
      ]
    }
  };

  const currentPlan = planDetails[plan];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 flex items-center justify-center p-4">
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-bounce"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${2 + Math.random() * 2}s`
              }}
            >
              <Sparkles className="w-4 h-4 text-yellow-400" />
            </div>
          ))}
        </div>
      )}

      <div className="max-w-2xl mx-auto text-center">
        {/* Success Icon */}
        <div className="mb-8">
          <div className="bg-green-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
            <CheckCircle className="w-12 h-12 text-green-600" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Payment Successful! 🎉
          </h1>
          <p className="text-xl text-gray-600">
            Welcome to the {currentPlan.name}! Your subscription is now active.
          </p>
        </div>

        {/* Plan Details Card */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <div className={`bg-gradient-to-r ${currentPlan.color} w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6`}>
            <Sparkles className="w-8 h-8 text-white" />
          </div>
          
          <h2 className="text-2xl font-bold text-gray-900 mb-2">{currentPlan.name}</h2>
          <p className="text-lg text-gray-600 mb-6">{currentPlan.price}</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            {currentPlan.features.map((feature, index) => (
              <div key={index} className="flex items-center space-x-3">
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                <span className="text-gray-700">{feature}</span>
              </div>
            ))}
          </div>

          <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-lg p-6 mb-6">
            <h3 className="font-semibold text-gray-900 mb-2">What's Next?</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>• Your premium features are now unlocked</li>
              <li>• Check your email for the receipt and welcome guide</li>
              <li>• Start creating unlimited AI-powered websites</li>
              <li>• Access premium templates and advanced customization</li>
            </ul>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={onContinue}
            className={`bg-gradient-to-r ${currentPlan.color} text-white px-8 py-4 rounded-lg font-semibold hover:shadow-lg transition-all duration-200 transform hover:scale-105 flex items-center justify-center space-x-2`}
          >
            <span>Start Creating</span>
            <ArrowRight className="w-5 h-5" />
          </button>
          
          <button className="bg-white text-gray-700 px-8 py-4 rounded-lg font-semibold border border-gray-300 hover:bg-gray-50 transition-colors flex items-center justify-center space-x-2">
            <Download className="w-5 h-5" />
            <span>Download Receipt</span>
          </button>
        </div>

        {/* Support Info */}
        <div className="mt-8 text-sm text-gray-500">
          <p>
            Need help getting started? Contact our support team at{' '}
            <a href="mailto:support@webai-studio.com" className="text-blue-600 hover:text-blue-700">
              support@webai-studio.com
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default PaymentSuccess;