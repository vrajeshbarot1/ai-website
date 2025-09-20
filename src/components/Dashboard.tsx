import React from 'react';
import { Plus, Globe, Clock, Zap } from 'lucide-react';
import { Project } from '../types/Project';

interface DashboardProps {
  projects: Project[];
  onProjectSelect: (project: Project) => void;
  onCreateNew: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ projects, onProjectSelect, onCreateNew }) => {
  const stats = [
    { label: 'Total Projects', value: projects.length, icon: Globe, color: 'bg-blue-500' },
    { label: 'Active Projects', value: projects.filter(p => p.status !== 'draft').length, icon: Zap, color: 'bg-green-500' },
    { label: 'This Month', value: '12', icon: Clock, color: 'bg-purple-500' },
  ];

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome back!</h1>
        <p className="text-gray-600">Manage your AI-generated websites and create new ones.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                  <p className="text-3xl font-bold text-gray-900 mt-1">{stat.value}</p>
                </div>
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <button
            onClick={onCreateNew}
            className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-6 rounded-xl hover:from-blue-600 hover:to-purple-700 transition-all duration-200 transform hover:scale-105 shadow-lg"
          >
            <Plus className="w-8 h-8 mx-auto mb-3" />
            <h3 className="font-semibold">New Project</h3>
            <p className="text-sm opacity-90 mt-1">Start from scratch</p>
          </button>
          
          <div className="bg-white p-6 rounded-xl border border-gray-100 hover:shadow-md transition-shadow cursor-pointer">
            <Globe className="w-8 h-8 mx-auto mb-3 text-green-500" />
            <h3 className="font-semibold text-gray-900">Import Site</h3>
            <p className="text-sm text-gray-600 mt-1">From existing code</p>
          </div>
          
          <div className="bg-white p-6 rounded-xl border border-gray-100 hover:shadow-md transition-shadow cursor-pointer">
            <Zap className="w-8 h-8 mx-auto mb-3 text-yellow-500" />
            <h3 className="font-semibold text-gray-900">AI Assistant</h3>
            <p className="text-sm text-gray-600 mt-1">Get help & tips</p>
          </div>
          
          <div className="bg-white p-6 rounded-xl border border-gray-100 hover:shadow-md transition-shadow cursor-pointer">
            <Clock className="w-8 h-8 mx-auto mb-3 text-purple-500" />
            <h3 className="font-semibold text-gray-900">Recent</h3>
            <p className="text-sm text-gray-600 mt-1">Continue working</p>
          </div>
        </div>
      </div>

      {/* Projects List */}
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Your Projects</h2>
        {projects.length === 0 ? (
          <div className="bg-white rounded-xl p-12 text-center border border-gray-100">
            <Globe className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No projects yet</h3>
            <p className="text-gray-600 mb-6">Create your first AI-generated website to get started.</p>
            <button
              onClick={onCreateNew}
              className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition-colors font-medium"
            >
              Create First Project
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map(project => (
              <div
                key={project.id}
                onClick={() => onProjectSelect(project)}
                className="bg-white rounded-xl p-6 border border-gray-100 hover:shadow-lg transition-all duration-200 cursor-pointer hover:border-blue-200"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 mb-1">{project.name}</h3>
                    <p className="text-sm text-gray-600 line-clamp-2">{project.description}</p>
                  </div>
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                    project.status === 'published' ? 'bg-green-100 text-green-800' :
                    project.status === 'deploying' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {project.status}
                  </span>
                </div>
                
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span className="capitalize">{project.framework}</span>
                  <span>{new Date(project.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;