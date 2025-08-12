import React, { useState } from 'react';
import { Download, BookOpen, FileText, TrendingUp, Search, Filter, ExternalLink, Calculator } from 'lucide-react';

const Resources = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const categories = ['All', 'Guides', 'Whitepapers', 'Case Studies', 'Tools', 'Infographics'];

  const resources = [
    {
      id: 1,
      title: 'The Ultimate Guide to SEO-Optimized Websites',
      type: 'Guide',
      category: 'Guides',
      description: 'Complete guide to building websites that rank high in search engines and drive organic traffic.',
      image: 'https://images.pexels.com/photos/270348/pexels-photo-270348.jpeg?auto=compress&cs=tinysrgb&w=600',
      downloadCount: '2.5K',
      readTime: '15 min read',
      format: 'PDF',
      size: '3.2 MB'
    },
    {
      id: 2,
      title: 'Modern Web Development Trends 2024',
      type: 'Whitepaper',
      category: 'Whitepapers',
      description: 'In-depth analysis of the latest web development trends, technologies, and best practices.',
      image: 'https://images.pexels.com/photos/276452/pexels-photo-276452.jpeg?auto=compress&cs=tinysrgb&w=600',
      downloadCount: '1.8K',
      readTime: '20 min read',
      format: 'PDF',
      size: '4.1 MB'
    },
    {
      id: 3,
      title: 'E-Commerce Performance Optimization',
      type: 'Case Study',
      category: 'Case Studies',
      description: 'How we increased conversion rates by 300% for a major e-commerce client.',
      image: 'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=600',
      downloadCount: '3.1K',
      readTime: '12 min read',
      format: 'PDF',
      size: '2.8 MB'
    },
    {
      id: 4,
      title: 'API Development Best Practices',
      type: 'Guide',
      category: 'Guides',
      description: 'Essential guidelines for building secure, scalable, and maintainable APIs.',
      image: 'https://images.pexels.com/photos/577585/pexels-photo-577585.jpeg?auto=compress&cs=tinysrgb&w=600',
      downloadCount: '1.9K',
      readTime: '18 min read',
      format: 'PDF',
      size: '3.5 MB'
    },
    {
      id: 5,
      title: 'Web Performance Metrics Infographic',
      type: 'Infographic',
      category: 'Infographics',
      description: 'Visual guide to understanding and optimizing Core Web Vitals and performance metrics.',
      image: 'https://images.pexels.com/photos/590020/pexels-photo-590020.jpeg?auto=compress&cs=tinysrgb&w=600',
      downloadCount: '4.2K',
      readTime: '5 min read',
      format: 'PNG',
      size: '1.2 MB'
    },
    {
      id: 6,
      title: 'Progressive Web App Development',
      type: 'Whitepaper',
      category: 'Whitepapers',
      description: 'Comprehensive guide to building PWAs that deliver native app experiences.',
      image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=600',
      downloadCount: '2.7K',
      readTime: '25 min read',
      format: 'PDF',
      size: '5.3 MB'
    }
  ];

  const tools = [
    {
      name: 'Website Performance Checker',
      description: 'Analyze your website\'s performance with real-time insights powered by Google Lighthouse.',
      icon: TrendingUp,
      action: 'Check Performance',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      name: 'ROI Calculator',
      description: 'Calculate the return on investment for your web development project.',
      icon: Calculator,
      action: 'Calculate ROI',
      color: 'from-green-500 to-teal-500'
    }
  ];

  const filteredResources = resources.filter(resource => {
    const matchesFilter = activeFilter === 'All' || resource.category === activeFilter;
    const matchesSearch = resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-gray-900 via-blue-900/20 to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white to-blue-400 bg-clip-text text-transparent">
            Knowledge Hub
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Explore our comprehensive collection of guides, whitepapers, case studies, and tools 
            to help you make informed decisions about your digital transformation.
          </p>
        </div>
      </section>

      {/* Interactive Tools */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Interactive <span className="bg-gradient-to-r from-blue-500 to-green-400 bg-clip-text text-transparent">Tools</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Free tools to help you analyze and optimize your digital presence
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {tools.map((tool) => {
              const Icon = tool.icon;
              return (
                <div key={tool.name} className="group bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700 hover:border-blue-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-500/10">
                  <div className={`w-16 h-16 bg-gradient-to-r ${tool.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors duration-300">
                    {tool.name}
                  </h3>
                  
                  <p className="text-gray-400 mb-6 leading-relaxed">
                    {tool.description}
                  </p>
                  
                  <button className="bg-gradient-to-r from-blue-500 to-green-400 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 transform hover:scale-105 flex items-center space-x-2">
                    <span>{tool.action}</span>
                    <ExternalLink className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Filters and Search */}
      <section className="py-12 bg-gray-800/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row justify-between items-center space-y-6 lg:space-y-0">
            {/* Category Filters */}
            <div className="flex items-center space-x-2">
              <Filter className="w-5 h-5 text-gray-400" />
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setActiveFilter(category)}
                    className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                      activeFilter === category
                        ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/25'
                        : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search resources..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors w-80"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Resources Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredResources.map((resource) => (
              <div
                key={resource.id}
                className="group bg-gray-800/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-gray-700 hover:border-blue-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-500/10 hover:-translate-y-2"
              >
                {/* Resource Image */}
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={resource.image}
                    alt={resource.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  
                  {/* Type Badge */}
                  <div className="absolute top-4 left-4 bg-blue-500/90 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {resource.type}
                  </div>
                  
                  {/* Download Count */}
                  <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm">
                    {resource.downloadCount} downloads
                  </div>
                </div>

                {/* Resource Details */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors duration-300 line-clamp-2">
                    {resource.title}
                  </h3>
                  
                  <p className="text-gray-400 mb-4 line-clamp-3">
                    {resource.description}
                  </p>

                  {/* Resource Meta */}
                  <div className="flex items-center justify-between text-sm text-gray-400 mb-4">
                    <span className="flex items-center space-x-1">
                      <BookOpen className="w-4 h-4" />
                      <span>{resource.readTime}</span>
                    </span>
                    <span>{resource.format} • {resource.size}</span>
                  </div>

                  {/* Download Button */}
                  <button className="w-full bg-gradient-to-r from-blue-500 to-green-400 text-white py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2">
                    <Download className="w-5 h-5" />
                    <span>Download {resource.type}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {filteredResources.length === 0 && (
            <div className="text-center py-16">
              <div className="text-gray-400 mb-4">No resources found matching your criteria.</div>
              <button
                onClick={() => {
                  setActiveFilter('All');
                  setSearchTerm('');
                }}
                className="text-blue-400 hover:text-blue-300 transition-colors"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-20 bg-gray-800/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-gradient-to-r from-primary-500 via-slate-800 to-slate-900 rounded-2xl p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Stay Updated with Latest Insights
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Get exclusive access to new resources, industry insights, and expert tips delivered to your inbox.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-300"
              />
              <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-300 whitespace-nowrap">
                Subscribe
              </button>
            </div>
            
            <p className="text-blue-200 text-sm mt-4">
              Join 5,000+ subscribers. Unsubscribe at any time.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Need Custom Solutions?
          </h2>
          <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
            Our resources provide great insights, but every business is unique. 
            Let's discuss how we can create a tailored solution for your specific needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="bg-gradient-to-r from-blue-500 to-green-400 text-white px-8 py-4 rounded-lg font-semibold hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 flex items-center justify-center space-x-2"
            >
              <span>Get Custom Consultation</span>
              <ExternalLink className="w-5 h-5" />
            </a>
            <a
              href="/services"
              className="border-2 border-gray-600 text-gray-300 px-8 py-4 rounded-lg font-semibold hover:border-blue-500 hover:text-blue-400 transition-colors duration-300"
            >
              Explore Our Services
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Resources;