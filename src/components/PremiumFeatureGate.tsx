import React from 'react';
import { Lock, Crown, Star } from 'lucide-react';

interface PremiumFeatureGateProps {
  requiredPlan: 'pro' | 'team';
  userPlan: 'free' | 'pro' | 'team';
  featureName: string;
  children: React.ReactNode;
  onUpgrade: () => void;
}

const PremiumFeatureGate: React.FC<PremiumFeatureGateProps> = ({
  requiredPlan,
  userPlan,
  featureName,
  children,
  onUpgrade
}) => {
  const hasAccess = () => {
    if (requiredPlan === 'pro') {
      return userPlan === 'pro' || userPlan === 'team';
    }
    if (requiredPlan === 'team') {
      return userPlan === 'team';
    }
    return true;
  };

  if (hasAccess()) {
    return <>{children}</>;
  }

  const planColors = {
    pro: 'from-blue-500 to-purple-600',
    team: 'from-purple-500 to-pink-600'
  };

  const planIcons = {
    pro: Star,
    team: Crown
  };

  const Icon = planIcons[requiredPlan];

  return (
    <div className="relative">
      {/* Blurred content */}
      <div className="filter blur-sm pointer-events-none opacity-50">
        {children}
      </div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-white/80 backdrop-blur-sm flex items-center justify-center">
        <div className="text-center p-8 max-w-md">
          <div className={`bg-gradient-to-r ${planColors[requiredPlan]} w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4`}>
            <Icon className="w-8 h-8 text-white" />
          </div>
          
          <h3 className="text-xl font-bold text-gray-900 mb-2">
            Premium Feature
          </h3>
          
          <p className="text-gray-600 mb-6">
            {featureName} is available with the {requiredPlan.charAt(0).toUpperCase() + requiredPlan.slice(1)} plan.
            Upgrade now to unlock this feature and many more!
          </p>

          <button
            onClick={onUpgrade}
            className={`bg-gradient-to-r ${planColors[requiredPlan]} text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-200 transform hover:scale-105 flex items-center space-x-2 mx-auto`}
          >
            <Lock className="w-4 h-4" />
            <span>Upgrade to {requiredPlan.charAt(0).toUpperCase() + requiredPlan.slice(1)}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default PremiumFeatureGate;