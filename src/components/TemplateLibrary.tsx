import React, { useState } from 'react';
import { Search, Filter, Star, Download, Eye } from 'lucide-react';
import { Template } from '../types/Project';

interface TemplateLibraryProps {
  onTemplateSelect: (template: Template) => void;
}

const TemplateLibrary: React.FC<TemplateLibraryProps> = ({ onTemplateSelect }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedFramework, setSelectedFramework] = useState('all');

  const templates: Template[] = [
    {
      id: '1',
      name: 'Modern Portfolio',
      description: 'A sleek portfolio template perfect for designers and developers',
      framework: 'react',
      category: 'Portfolio',
      preview: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800',
      code: `<!-- Modern Portfolio Template -->
<div class="min-h-screen bg-gradient-to-br from-slate-900 to-blue-900 text-white">
  <nav class="p-6">
    <div class="max-w-6xl mx-auto flex justify-between items-center">
      <h1 class="text-2xl font-bold">Portfolio</h1>
      <div class="space-x-6">
        <a href="#about" class="hover:text-blue-400">About</a>
        <a href="#work" class="hover:text-blue-400">Work</a>
        <a href="#contact" class="hover:text-blue-400">Contact</a>
      </div>
    </div>
  </nav>
  <main class="max-w-6xl mx-auto px-6 py-20">
    <h2 class="text-5xl font-bold mb-6">Creative Developer</h2>
    <p class="text-xl text-gray-300 mb-8">Building digital experiences that matter</p>
    <button class="bg-blue-600 px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors">View My Work</button>
  </main>
</div>`,
      tags: ['modern', 'responsive', 'dark-theme']
    },
    {
      id: '2',
      name: 'Business Landing',
      description: 'Professional landing page for businesses and startups',
      framework: 'html',
      category: 'Business',
      preview: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800',
      code: `<!-- Business Landing Template -->
<div class="min-h-screen bg-white">
  <header class="bg-blue-600 text-white p-6">
    <div class="max-w-6xl mx-auto">
      <nav class="flex justify-between items-center">
        <h1 class="text-2xl font-bold">BusinessPro</h1>
        <div class="space-x-6">
          <a href="#services">Services</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>
    </div>
  </header>
  <main class="max-w-6xl mx-auto px-6 py-20 text-center">
    <h2 class="text-4xl font-bold text-gray-900 mb-6">Grow Your Business</h2>
    <p class="text-xl text-gray-600 mb-8">Professional solutions for modern companies</p>
    <button class="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700">Get Started</button>
  </main>
</div>`,
      tags: ['professional', 'clean', 'conversion']
    },
    {
      id: '3',
      name: 'Creative Blog',
      description: 'Stylish blog template with beautiful typography',
      framework: 'vue',
      category: 'Blog',
      preview: 'https://images.pexels.com/photos/261662/pexels-photo-261662.jpeg?auto=compress&cs=tinysrgb&w=800',
      code: `<!-- Creative Blog Template -->
<div class="min-h-screen bg-gray-50">
  <header class="bg-white shadow-sm p-6">
    <div class="max-w-4xl mx-auto">
      <h1 class="text-3xl font-bold text-center text-gray-900">Creative Journal</h1>
      <p class="text-center text-gray-600 mt-2">Thoughts, ideas, and inspiration</p>
    </div>
  </header>
  <main class="max-w-4xl mx-auto px-6 py-12">
    <article class="bg-white p-8 rounded-lg shadow-sm mb-8">
      <h2 class="text-2xl font-bold text-gray-900 mb-4">The Art of Storytelling</h2>
      <p class="text-gray-600 leading-relaxed">Every great story begins with a single moment of inspiration...</p>
      <a href="#" class="text-blue-600 hover:text-blue-700 mt-4 inline-block">Read More</a>
    </article>
  </main>
</div>`,
      tags: ['typography', 'minimal', 'readable']
    },
    {
      id: '4',
      name: 'E-commerce Store',
      description: 'Modern online store with product showcase',
      framework: 'react',
      category: 'E-commerce',
      preview: 'https://images.pexels.com/photos/3965545/pexels-photo-3965545.jpeg?auto=compress&cs=tinysrgb&w=800',
      code: `<!-- E-commerce Template -->
<div class="min-h-screen bg-gray-100">
  <header class="bg-white shadow-sm p-4">
    <div class="max-w-7xl mx-auto flex justify-between items-center">
      <h1 class="text-2xl font-bold text-gray-900">StyleShop</h1>
      <div class="flex items-center space-x-4">
        <button class="text-gray-600">Search</button>
        <button class="text-gray-600">Cart (0)</button>
      </div>
    </div>
  </header>
  <main class="max-w-7xl mx-auto px-4 py-8">
    <div class="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
      <div class="bg-white p-4 rounded-lg shadow-sm">
        <div class="aspect-square bg-gray-200 rounded mb-4"></div>
        <h3 class="font-semibold text-gray-900">Product Name</h3>
        <p class="text-gray-600">$29.99</p>
      </div>
    </div>
  </main>
</div>`,
      tags: ['ecommerce', 'products', 'shopping']
    },
    {
      id: '5',
      name: 'Agency Website',
      description: 'Creative agency template with team showcase',
      framework: 'html',
      category: 'Agency',
      preview: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800',
      code: `<!-- Agency Template -->
<div class="min-h-screen bg-white">
  <header class="bg-gradient-to-r from-purple-600 to-blue-600 text-white p-6">
    <div class="max-w-6xl mx-auto text-center">
      <h1 class="text-4xl font-bold mb-4">Creative Agency</h1>
      <p class="text-xl">We bring ideas to life</p>
    </div>
  </header>
  <main class="max-w-6xl mx-auto px-6 py-16">
    <section class="text-center mb-16">
      <h2 class="text-3xl font-bold text-gray-900 mb-8">Our Services</h2>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div class="p-6 bg-gray-50 rounded-lg">
          <h3 class="text-xl font-semibold mb-3">Design</h3>
          <p class="text-gray-600">Beautiful, functional design solutions</p>
        </div>
      </div>
    </section>
  </main>
</div>`,
      tags: ['agency', 'creative', 'services']
    },
    {
      id: '6',
      name: 'Restaurant Menu',
      description: 'Elegant restaurant website with menu display',
      framework: 'vue',
      category: 'Restaurant',
      preview: 'https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg?auto=compress&cs=tinysrgb&w=800',
      code: `<!-- Restaurant Template -->
<div class="min-h-screen bg-amber-50">
  <header class="bg-amber-800 text-white p-6">
    <div class="max-w-6xl mx-auto text-center">
      <h1 class="text-3xl font-bold">Bella Vista</h1>
      <p class="text-amber-200">Authentic Italian Cuisine</p>
    </div>
  </header>
  <main class="max-w-4xl mx-auto px-6 py-12">
    <section class="mb-12">
      <h2 class="text-2xl font-bold text-amber-900 mb-8 text-center">Menu</h2>
      <div class="space-y-6">
        <div class="flex justify-between border-b border-amber-200 pb-4">
          <div>
            <h3 class="font-semibold text-amber-900">Margherita Pizza</h3>
            <p class="text-amber-700">Fresh tomatoes, mozzarella, basil</p>
          </div>
          <span class="font-bold text-amber-900">$18</span>
        </div>
      </div>
    </section>
  </main>
</div>`,
      tags: ['restaurant', 'menu', 'elegant']
    }
  ];

  const categories = ['all', 'Portfolio', 'Business', 'Blog', 'E-commerce', 'Agency', 'Restaurant'];
  const frameworks = ['all', 'react', 'vue', 'html'];

  const filteredTemplates = templates.filter(template => {
    const matchesSearch = template.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || template.category === selectedCategory;
    const matchesFramework = selectedFramework === 'all' || template.framework === selectedFramework;
    
    return matchesSearch && matchesCategory && matchesFramework;
  });

  return (
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Template Library</h1>
        <p className="text-gray-600">Choose from professionally designed templates to jumpstart your project</p>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 mb-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0 lg:space-x-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search templates..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              {categories.map(category => (
                <option key={category} value={category}>
                  {category === 'all' ? 'All Categories' : category}
                </option>
              ))}
            </select>
            
            <select
              value={selectedFramework}
              onChange={(e) => setSelectedFramework(e.target.value)}
              className="px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              {frameworks.map(framework => (
                <option key={framework} value={framework}>
                  {framework === 'all' ? 'All Frameworks' : framework.toUpperCase()}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Templates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTemplates.map(template => (
          <div
            key={template.id}
            className="bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-lg transition-all duration-200 overflow-hidden group"
          >
            <div className="relative">
              <img
                src={template.preview}
                alt={template.name}
                className="w-full h-48 object-cover"
              />
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-200 flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 space-x-2">
                  <button className="bg-white text-gray-900 p-2 rounded-full hover:bg-gray-100">
                    <Eye className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="absolute top-3 left-3">
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                  template.framework === 'react' ? 'bg-blue-100 text-blue-800' :
                  template.framework === 'vue' ? 'bg-green-100 text-green-800' :
                  'bg-orange-100 text-orange-800'
                }`}>
                  {template.framework.toUpperCase()}
                </span>
              </div>
            </div>
            
            <div className="p-6">
              <div className="flex items-start justify-between mb-2">
                <h3 className="text-lg font-semibold text-gray-900">{template.name}</h3>
                <div className="flex items-center text-yellow-400">
                  <Star className="w-4 h-4 fill-current" />
                  <span className="text-sm text-gray-600 ml-1">4.8</span>
                </div>
              </div>
              
              <p className="text-gray-600 text-sm mb-4">{template.description}</p>
              
              <div className="flex flex-wrap gap-1 mb-4">
                {template.tags.slice(0, 3).map(tag => (
                  <span
                    key={tag}
                    className="px-2 py-1 text-xs bg-gray-100 text-gray-600 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              
              <div className="flex space-x-2">
                <button
                  onClick={() => onTemplateSelect(template)}
                  className="flex-1 bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-600 transition-colors font-medium"
                >
                  Use Template
                </button>
                <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                  <Download className="w-4 h-4 text-gray-600" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredTemplates.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-4">
            <Search className="w-12 h-12 mx-auto" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No templates found</h3>
          <p className="text-gray-600">Try adjusting your search criteria or browse all templates</p>
        </div>
      )}
    </div>
  );
};

export default TemplateLibrary;