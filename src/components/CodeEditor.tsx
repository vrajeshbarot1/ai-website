import React, { useState } from 'react';
import { Code, Eye, Smartphone, Monitor, Download, Share, Settings, Play } from 'lucide-react';
import { Project } from '../types/Project';

interface CodeEditorProps {
  project: Project;
  onDeploy: () => void;
}

const CodeEditor: React.FC<CodeEditorProps> = ({ project, onDeploy }) => {
  const [activeTab, setActiveTab] = useState<'code' | 'preview'>('preview');
  const [previewMode, setPreviewMode] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [code, setCode] = useState(project.generatedCode);
  const [isEditing, setIsEditing] = useState(false);

  const tabs = [
    { id: 'preview', label: 'Live Preview', icon: Eye },
    { id: 'code', label: 'Source Code', icon: Code }
  ];

  const previewSizes = [
    { id: 'desktop', label: 'Desktop', icon: Monitor, width: '100%' },
    { id: 'tablet', label: 'Tablet', icon: Monitor, width: '768px' },
    { id: 'mobile', label: 'Mobile', icon: Smartphone, width: '375px' }
  ];

  const handleCodeChange = (newCode: string) => {
    setCode(newCode);
  };

  const handleSave = () => {
    // Save code changes
    setIsEditing(false);
  };

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="bg-white rounded-t-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{project.name}</h1>
            <p className="text-gray-600">{project.description}</p>
          </div>
          
          <div className="flex items-center space-x-3">
            <button className="flex items-center space-x-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
              <Settings className="w-4 h-4" />
              <span>Settings</span>
            </button>
            
            <button className="flex items-center space-x-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors">
              <Share className="w-4 h-4" />
              <span>Share</span>
            </button>
            
            <button
              onClick={onDeploy}
              className="flex items-center space-x-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
            >
              <Play className="w-4 h-4" />
              <span>Deploy</span>
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex space-x-1 border-b border-gray-200">
          {tabs.map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center space-x-2 px-4 py-2 font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'text-blue-600 border-b-2 border-blue-600'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Content */}
      <div className="bg-white rounded-b-xl shadow-sm border-l border-r border-b border-gray-200 min-h-[600px]">
        {activeTab === 'preview' && (
          <div className="p-6">
            {/* Preview Controls */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-2">
                {previewSizes.map(size => {
                  const Icon = size.icon;
                  return (
                    <button
                      key={size.id}
                      onClick={() => setPreviewMode(size.id as any)}
                      className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors ${
                        previewMode === size.id
                          ? 'bg-blue-100 text-blue-700'
                          : 'text-gray-600 hover:bg-gray-100'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span className="text-sm">{size.label}</span>
                    </button>
                  );
                })}
              </div>
              
              <div className="text-sm text-gray-500">
                Preview - {previewSizes.find(s => s.id === previewMode)?.width}
              </div>
            </div>

            {/* Preview Frame */}
            <div className="flex justify-center">
              <div 
                className="bg-white border border-gray-300 rounded-lg shadow-lg overflow-hidden transition-all duration-300"
                style={{ 
                  width: previewSizes.find(s => s.id === previewMode)?.width,
                  maxWidth: '100%'
                }}
              >
                <div className="bg-gray-100 px-4 py-2 border-b border-gray-300">
                  <div className="flex items-center space-x-2">
                    <div className="flex space-x-1">
                      <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                      <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                      <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                    </div>
                    <div className="flex-1 bg-white rounded px-3 py-1 text-sm text-gray-600">
                      {project.deployUrl || 'preview.webai-studio.com'}
                    </div>
                  </div>
                </div>
                
                <div className="h-96 bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
                  {project.framework === 'react' ? (
                    <div className="p-8 text-center">
                      <h2 className="text-2xl font-bold text-gray-900 mb-4">Generated Website Preview</h2>
                      <p className="text-gray-600 mb-6">{project.description}</p>
                      <div className="grid grid-cols-1 gap-4 max-w-md">
                        <div className="bg-white p-4 rounded-lg shadow-sm">
                          <h3 className="font-semibold mb-2">Feature 1</h3>
                          <p className="text-sm text-gray-600">AI-generated content</p>
                        </div>
                        <div className="bg-white p-4 rounded-lg shadow-sm">
                          <h3 className="font-semibold mb-2">Feature 2</h3>
                          <p className="text-sm text-gray-600">Responsive design</p>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <iframe
                      srcDoc={code}
                      className="w-full h-full"
                      style={{ minHeight: '400px' }}
                    />
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'code' && (
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <Code className="w-5 h-5 text-gray-500" />
                <span className="font-medium text-gray-700">Source Code</span>
                <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full uppercase">
                  {project.framework}
                </span>
              </div>
              
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setIsEditing(!isEditing)}
                  className={`px-3 py-1 rounded text-sm transition-colors ${
                    isEditing ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {isEditing ? 'Save' : 'Edit'}
                </button>
                
                <button className="flex items-center space-x-1 px-3 py-1 bg-gray-100 text-gray-700 rounded hover:bg-gray-200 transition-colors">
                  <Download className="w-4 h-4" />
                  <span>Download</span>
                </button>
              </div>
            </div>

            <div className="bg-gray-900 rounded-lg overflow-hidden">
              <div className="bg-gray-800 px-4 py-2 border-b border-gray-700">
                <div className="flex items-center space-x-2">
                  <div className="flex space-x-1">
                    <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                    <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                    <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                  </div>
                  <span className="text-gray-400 text-sm">
                    {project.framework === 'react' ? 'App.tsx' : 'index.html'}
                  </span>
                </div>
              </div>
              
              {isEditing ? (
                <textarea
                  value={code}
                  onChange={(e) => handleCodeChange(e.target.value)}
                  className="w-full h-96 bg-gray-900 text-gray-100 p-4 font-mono text-sm resize-none focus:outline-none"
                  spellCheck={false}
                />
              ) : (
                <pre className="text-gray-100 p-4 text-sm overflow-x-auto h-96 overflow-y-auto">
                  <code>{code}</code>
                </pre>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CodeEditor;