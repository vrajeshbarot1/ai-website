import React, { useState } from 'react';
import { Sparkles, Code, Globe, Zap, ArrowRight } from 'lucide-react';
import { Project } from '../types/Project';

interface ProjectCreatorProps {
  onProjectCreated: (project: Project) => void;
}

const ProjectCreator: React.FC<ProjectCreatorProps> = ({ onProjectCreated }) => {
  const [description, setDescription] = useState('');
  const [framework, setFramework] = useState<'react' | 'vue' | 'html'>('react');
  const [projectName, setProjectName] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [language, setLanguage] = useState('en');

  const frameworks = [
    { id: 'react', name: 'React', icon: '⚛️', description: 'Modern component-based UI' },
    { id: 'vue', name: 'Vue.js', icon: '🟢', description: 'Progressive framework' },
    { id: 'html', name: 'HTML/CSS', icon: '🌐', description: 'Classic web technologies' }
  ];

  const languages = [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'es', name: 'Spanish', flag: '🇪🇸' },
    { code: 'fr', name: 'French', flag: '🇫🇷' },
    { code: 'de', name: 'German', flag: '🇩🇪' },
    { code: 'zh', name: 'Chinese', flag: '🇨🇳' },
    { code: 'ja', name: 'Japanese', flag: '🇯🇵' }
  ];

  const examplePrompts = [
    "A minimalist portfolio website for a photographer with a dark theme",
    "An e-commerce landing page for handmade jewelry with elegant styling",
    "A modern blog about technology with clean typography",
    "A restaurant website with online ordering and vibrant colors"
  ];

  const handleGenerate = async () => {
    if (!description.trim() || !projectName.trim()) return;
    
    setIsGenerating(true);
    
    // Simulate AI generation
    setTimeout(() => {
      const generatedCode = generateMockCode(description, framework);
      
      const project: Project = {
        id: Date.now().toString(),
        name: projectName,
        description,
        framework,
        generatedCode,
        createdAt: new Date(),
        status: 'draft',
        language
      };
      
      setIsGenerating(false);
      onProjectCreated(project);
    }, 3000);
  };

  const generateMockCode = (desc: string, fw: string) => {
    if (fw === 'react') {
      return `import React from 'react';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-gray-900">
            Generated Website
          </h1>
          <p className="text-gray-600 mt-2">${desc}</p>
        </div>
      </header>
      
      <main className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-4">Feature 1</h2>
            <p className="text-gray-600">Your AI-generated content will appear here.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-4">Feature 2</h2>
            <p className="text-gray-600">Customized based on your description.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-4">Feature 3</h2>
            <p className="text-gray-600">Ready to deploy and customize further.</p>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;`;
    }
    return `<!DOCTYPE html>
<html lang="${language}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Generated Website</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, sans-serif; margin: 0; }
    .header { background: white; padding: 2rem; box-shadow: 0 2px 4px rgba(0,0,0,0.1); }
    .main { padding: 3rem; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); min-height: 70vh; }
    .card { background: white; padding: 2rem; border-radius: 8px; margin: 1rem 0; }
  </style>
</head>
<body>
  <header class="header">
    <h1>Generated Website</h1>
    <p>${desc}</p>
  </header>
  <main class="main">
    <div class="card">
      <h2>AI-Generated Content</h2>
      <p>Your website has been created based on your description.</p>
    </div>
  </main>
</body>
</html>`;
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
          <Sparkles className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Create Your Website</h1>
        <p className="text-lg text-gray-600">Describe your vision and let AI generate the perfect website for you.</p>
      </div>

      <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
        {/* Project Name */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">Project Name</label>
          <input
            type="text"
            value={projectName}
            onChange={(e) => setProjectName(e.target.value)}
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
            placeholder="My Awesome Website"
          />
        </div>

        {/* Description */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Describe Your Website
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full h-32 px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors resize-none"
            placeholder="A modern portfolio website with a clean design, showcasing my photography work with a gallery section and contact form..."
          />
          <p className="text-sm text-gray-500 mt-2">Be as detailed as possible for better results</p>
        </div>

        {/* Example Prompts */}
        <div className="mb-6">
          <p className="text-sm font-medium text-gray-700 mb-3">Try these examples:</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {examplePrompts.map((prompt, index) => (
              <button
                key={index}
                onClick={() => setDescription(prompt)}
                className="text-left p-3 rounded-lg border border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-colors text-sm"
              >
                "{prompt}"
              </button>
            ))}
          </div>
        </div>

        {/* Framework Selection */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-3">Choose Framework</label>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {frameworks.map(fw => (
              <button
                key={fw.id}
                onClick={() => setFramework(fw.id as any)}
                className={`p-4 rounded-lg border-2 transition-all ${
                  framework === fw.id
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-gray-200 hover:border-gray-300 text-gray-700'
                }`}
              >
                <div className="text-2xl mb-2">{fw.icon}</div>
                <h3 className="font-semibold">{fw.name}</h3>
                <p className="text-sm opacity-75">{fw.description}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Language Selection */}
        <div className="mb-8">
          <label className="block text-sm font-medium text-gray-700 mb-3">Primary Language</label>
          <div className="grid grid-cols-2 md:grid-cols-6 gap-2">
            {languages.map(lang => (
              <button
                key={lang.code}
                onClick={() => setLanguage(lang.code)}
                className={`p-3 rounded-lg border transition-colors ${
                  language === lang.code
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="text-lg mb-1">{lang.flag}</div>
                <div className="text-sm font-medium">{lang.name}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Generate Button */}
        <button
          onClick={handleGenerate}
          disabled={!description.trim() || !projectName.trim() || isGenerating}
          className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-4 rounded-lg font-semibold hover:from-blue-600 hover:to-purple-700 transition-all duration-200 transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
        >
          {isGenerating ? (
            <div className="flex items-center justify-center space-x-2">
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              <span>Generating your website...</span>
            </div>
          ) : (
            <div className="flex items-center justify-center space-x-2">
              <Zap className="w-5 h-5" />
              <span>Generate Website</span>
              <ArrowRight className="w-5 h-5" />
            </div>
          )}
        </button>
      </div>

      {isGenerating && (
        <div className="bg-white rounded-xl p-6 shadow-lg">
          <div className="text-center">
            <div className="flex justify-center space-x-2 mb-4">
              {[...Array(3)].map((_, i) => (
                <div
                  key={i}
                  className={`w-3 h-3 bg-blue-500 rounded-full animate-bounce`}
                  style={{ animationDelay: `${i * 0.1}s` }}
                ></div>
              ))}
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">AI is working its magic...</h3>
            <p className="text-gray-600">Analyzing your requirements and generating optimized code</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectCreator;