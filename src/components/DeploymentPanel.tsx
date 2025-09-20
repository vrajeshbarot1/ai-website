import React, { useState } from 'react';
import { Globe, Github, Zap, CheckCircle, Clock, AlertCircle, ExternalLink } from 'lucide-react';
import { Project } from '../types/Project';

interface DeploymentPanelProps {
  project: Project;
}

const DeploymentPanel: React.FC<DeploymentPanelProps> = ({ project }) => {
  const [selectedProvider, setSelectedProvider] = useState<'netlify' | 'github-pages' | 'vercel'>('netlify');
  const [isDeploying, setIsDeploying] = useState(false);
  const [deploymentStatus, setDeploymentStatus] = useState<'idle' | 'building' | 'deployed' | 'failed'>('idle');
  const [deployUrl, setDeployUrl] = useState<string>('');

  const providers = [
    {
      id: 'netlify',
      name: 'Netlify',
      icon: '🟢',
      description: 'Deploy instantly with continuous deployment',
      features: ['Free SSL', 'CDN', 'Form handling', 'Instant deploys'],
      pricing: 'Free tier: 100GB bandwidth'
    },
    {
      id: 'github-pages',
      name: 'GitHub Pages',
      icon: '🐙',
      description: 'Host directly from your GitHub repository',
      features: ['Free hosting', 'Custom domains', 'HTTPS', 'Jekyll support'],
      pricing: 'Free for public repositories'
    },
    {
      id: 'vercel',
      name: 'Vercel',
      icon: '▲',
      description: 'Deploy with zero configuration',
      features: ['Edge network', 'Preview deployments', 'Analytics', 'Performance insights'],
      pricing: 'Free tier: 100GB bandwidth'
    }
  ];

  const deploymentSteps = [
    { id: 1, name: 'Preparing build', status: deploymentStatus === 'building' ? 'current' : deploymentStatus === 'deployed' ? 'complete' : 'pending' },
    { id: 2, name: 'Building project', status: deploymentStatus === 'building' ? 'current' : deploymentStatus === 'deployed' ? 'complete' : 'pending' },
    { id: 3, name: 'Deploying to CDN', status: deploymentStatus === 'deployed' ? 'complete' : deploymentStatus === 'building' ? 'pending' : 'pending' },
    { id: 4, name: 'Going live', status: deploymentStatus === 'deployed' ? 'complete' : 'pending' }
  ];

  const handleDeploy = async () => {
    setIsDeploying(true);
    setDeploymentStatus('building');

    // Simulate deployment process
    setTimeout(() => {
      setDeploymentStatus('deployed');
      setDeployUrl(`https://${project.name.toLowerCase().replace(/\s+/g, '-')}-${Math.random().toString(36).substr(2, 8)}.netlify.app`);
      setIsDeploying(false);
    }, 5000);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'complete':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'current':
        return <Clock className="w-5 h-5 text-blue-500" />;
      case 'failed':
        return <AlertCircle className="w-5 h-5 text-red-500" />;
      default:
        return <div className="w-5 h-5 rounded-full border-2 border-gray-300" />;
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <div className="bg-gradient-to-r from-green-500 to-blue-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
          <Globe className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Deploy Your Website</h1>
        <p className="text-gray-600">Choose a hosting provider and make your website live</p>
      </div>

      {deploymentStatus === 'deployed' && (
        <div className="bg-green-50 border border-green-200 rounded-xl p-6 mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <CheckCircle className="w-8 h-8 text-green-500" />
              <div>
                <h3 className="text-lg font-semibold text-green-900">Deployment Successful!</h3>
                <p className="text-green-700">Your website is now live and accessible</p>
              </div>
            </div>
            <div className="text-right">
              <a
                href={deployUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-500 text-white px-6 py-2 rounded-lg hover:bg-green-600 transition-colors inline-flex items-center space-x-2"
              >
                <span>Visit Site</span>
                <ExternalLink className="w-4 h-4" />
              </a>
              <p className="text-sm text-green-600 mt-1">{deployUrl}</p>
            </div>
          </div>
        </div>
      )}

      {/* Provider Selection */}
      {deploymentStatus === 'idle' && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Choose Hosting Provider</h2>
          
          <div className="space-y-4">
            {providers.map(provider => (
              <div
                key={provider.id}
                onClick={() => setSelectedProvider(provider.id as any)}
                className={`p-6 rounded-lg border-2 cursor-pointer transition-all ${
                  selectedProvider === provider.id
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-start space-x-4">
                  <div className="text-3xl">{provider.icon}</div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-lg font-semibold text-gray-900">{provider.name}</h3>
                      <div className={`w-5 h-5 rounded-full border-2 ${
                        selectedProvider === provider.id
                          ? 'bg-blue-500 border-blue-500'
                          : 'border-gray-300'
                      }`}>
                        {selectedProvider === provider.id && (
                          <CheckCircle className="w-5 h-5 text-white -m-0.5" />
                        )}
                      </div>
                    </div>
                    <p className="text-gray-600 mb-3">{provider.description}</p>
                    
                    <div className="grid grid-cols-2 gap-4 mb-3">
                      <div>
                        <h4 className="text-sm font-medium text-gray-900 mb-2">Features</h4>
                        <ul className="space-y-1">
                          {provider.features.map((feature, index) => (
                            <li key={index} className="text-sm text-gray-600 flex items-center">
                              <CheckCircle className="w-3 h-3 text-green-500 mr-2" />
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="text-sm font-medium text-gray-900 mb-2">Pricing</h4>
                        <p className="text-sm text-gray-600">{provider.pricing}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Deployment Progress */}
      {(deploymentStatus === 'building' || deploymentStatus === 'deployed') && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Deployment Progress</h2>
          
          <div className="space-y-4">
            {deploymentSteps.map(step => (
              <div key={step.id} className="flex items-center space-x-4">
                {getStatusIcon(step.status)}
                <div className="flex-1">
                  <p className={`font-medium ${
                    step.status === 'complete' ? 'text-green-700' :
                    step.status === 'current' ? 'text-blue-700' :
                    'text-gray-500'
                  }`}>
                    {step.name}
                  </p>
                </div>
                {step.status === 'current' && (
                  <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Project Details */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Project Details</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-medium text-gray-700 mb-2">Project Name</h3>
            <p className="text-gray-900">{project.name}</p>
          </div>
          
          <div>
            <h3 className="font-medium text-gray-700 mb-2">Framework</h3>
            <p className="text-gray-900 capitalize">{project.framework}</p>
          </div>
          
          <div>
            <h3 className="font-medium text-gray-700 mb-2">Build Command</h3>
            <code className="bg-gray-100 px-2 py-1 rounded text-sm">npm run build</code>
          </div>
          
          <div>
            <h3 className="font-medium text-gray-700 mb-2">Output Directory</h3>
            <code className="bg-gray-100 px-2 py-1 rounded text-sm">dist</code>
          </div>
        </div>
      </div>

      {/* Deploy Button */}
      {deploymentStatus === 'idle' && (
        <div className="text-center">
          <button
            onClick={handleDeploy}
            disabled={isDeploying}
            className="bg-gradient-to-r from-green-500 to-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:from-green-600 hover:to-blue-700 transition-all duration-200 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
          >
            <div className="flex items-center space-x-2">
              <Zap className="w-5 h-5" />
              <span>Deploy to {providers.find(p => p.id === selectedProvider)?.name}</span>
            </div>
          </button>
          <p className="text-sm text-gray-500 mt-3">
            This will deploy your website and make it publicly accessible
          </p>
        </div>
      )}
    </div>
  );
};

export default DeploymentPanel;