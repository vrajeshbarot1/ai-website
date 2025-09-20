import React, { useState } from 'react';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import ProjectCreator from './components/ProjectCreator';
import CodeEditor from './components/CodeEditor';
import TemplateLibrary from './components/TemplateLibrary';
import DeploymentPanel from './components/DeploymentPanel';
import PricingSection from './components/PricingSection';
import PaymentSuccess from './components/PaymentSuccess';
import PremiumFeatureGate from './components/PremiumFeatureGate';
import { Project } from './types/Project';
import { useAuth } from './hooks/useAuth';
import razorpayService from './services/razorpayService';

function App() {
  const [activeView, setActiveView] = useState<'dashboard' | 'create' | 'edit' | 'templates' | 'deploy' | 'pricing' | 'payment-success'>('dashboard');
  const [currentProject, setCurrentProject] = useState<Project | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [selectedPlan, setSelectedPlan] = useState<'pro' | 'team' | null>(null);
  const { user, loading, updateUserPlan, isPremium } = useAuth();

  const handleProjectCreated = (project: Project) => {
    setProjects([...projects, project]);
    setCurrentProject(project);
    setActiveView('edit');
  };

  const handleProjectSelect = (project: Project) => {
    setCurrentProject(project);
    setActiveView('edit');
  };

  const handleViewChange = (view: 'dashboard' | 'create' | 'edit' | 'templates' | 'deploy' | 'pricing' | 'payment-success') => {
    setActiveView(view);
  };

  const handlePlanSelect = async (plan: 'pro' | 'team') => {
    if (!user) {
      alert('Please log in to upgrade your plan');
      return;
    }

    try {
      setSelectedPlan(plan);
      const planDetails = razorpayService.getPlanDetails(plan);
      
      await razorpayService.initiatePayment(
        planDetails.amount,
        plan,
        {
          id: user.id,
          name: user.name,
          email: user.email,
          phone: '9999999999' // You should get this from user profile
        }
      );
    } catch (error) {
      console.error('Payment initiation failed:', error);
      alert('Failed to initiate payment. Please try again.');
    }
  };

  const handlePaymentSuccess = () => {
    if (selectedPlan) {
      updateUserPlan(selectedPlan);
    }
    setActiveView('dashboard');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      <Header activeView={activeView} onViewChange={handleViewChange} />
      
      <main className="container mx-auto px-4 py-8">
        {activeView === 'dashboard' && (
          <Dashboard 
            projects={projects} 
            onProjectSelect={handleProjectSelect}
            onCreateNew={() => setActiveView('create')}
          />
        )}
        
        {activeView === 'create' && (
          <PremiumFeatureGate
            requiredPlan="pro"
            userPlan={user?.plan || 'free'}
            featureName="AI Website Generation"
            onUpgrade={() => setActiveView('pricing')}
          >
            <ProjectCreator onProjectCreated={handleProjectCreated} />
          </PremiumFeatureGate>
        )}
        
        {activeView === 'edit' && currentProject && (
          <PremiumFeatureGate
            requiredPlan="pro"
            userPlan={user?.plan || 'free'}
            featureName="Advanced Code Editor"
            onUpgrade={() => setActiveView('pricing')}
          >
            <CodeEditor 
              project={currentProject} 
              onDeploy={() => setActiveView('deploy')}
            />
          </PremiumFeatureGate>
        )}
        
        {activeView === 'templates' && (
          <TemplateLibrary onTemplateSelect={(template) => {
            if (!isPremium && template.category !== 'Basic') {
              setActiveView('pricing');
              return;
            }
            
            // Create project from template
            const project: Project = {
              id: Date.now().toString(),
              name: template.name,
              description: `Project based on ${template.name} template`,
              framework: template.framework,
              generatedCode: template.code,
              createdAt: new Date(),
              status: 'draft'
            };
            handleProjectCreated(project);
          }} />
        )}
        
        {activeView === 'deploy' && currentProject && (
          <PremiumFeatureGate
            requiredPlan="pro"
            userPlan={user?.plan || 'free'}
            featureName="Website Deployment"
            onUpgrade={() => setActiveView('pricing')}
          >
            <DeploymentPanel project={currentProject} />
          </PremiumFeatureGate>
        )}
        
        {activeView === 'pricing' && (
          <PricingSection 
            currentUser={user}
            onPlanSelect={handlePlanSelect}
          />
        )}
        
        {activeView === 'payment-success' && selectedPlan && (
          <PaymentSuccess 
            plan={selectedPlan}
            onContinue={handlePaymentSuccess}
          />
        )}
      </main>
    </div>
  );
}

export default App;