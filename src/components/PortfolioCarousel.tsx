import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, Award } from 'lucide-react';

const PortfolioCarousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      client: 'TechStore Inc.',
      category: 'Web Application',
      image: 'https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?auto=compress&cs=tinysrgb&w=800',
      result: '+200% Sales Increase',
      description: 'Modern e-commerce platform with inventory management and analytics dashboard',
      technologies: ['React', 'Node.js', 'PostgreSQL', 'Stripe'],
      metrics: {
        performance: '+40% faster loading',
        conversion: '+200% sales increase',
        users: '10K+ active users'
      }
    },
    {
      id: 2,
      title: 'Healthcare Management System',
      client: 'MedCare Solutions',
      category: 'Software Solution',
      image: 'https://images.pexels.com/photos/40568/medical-appointment-doctor-healthcare-40568.jpeg?auto=compress&cs=tinysrgb&w=800',
      result: '+60% Efficiency Gain',
      description: 'Comprehensive patient management system with appointment scheduling',
      technologies: ['Angular', 'Django', 'MySQL', 'AWS'],
      metrics: {
        efficiency: '+60% workflow improvement',
        patients: '5K+ patients managed',
        uptime: '99.9% system reliability'
      }
    },
    {
      id: 3,
      title: 'Financial Analytics API',
      client: 'FinTech Innovations',
      category: 'API Development',
      image: 'https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=800',
      result: '+150% Data Processing',
      description: 'Real-time financial data processing API with machine learning insights',
      technologies: ['Python', 'FastAPI', 'Redis', 'Docker'],
      metrics: {
        performance: '+150% faster processing',
        accuracy: '99.5% prediction accuracy',
        requests: '1M+ daily API calls'
      }
    },
    {
      id: 4,
      title: 'Real Estate Platform',
      client: 'PropertyPro',
      category: 'Website',
      image: 'https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=800',
      result: '+300% Lead Generation',
      description: 'Modern real estate platform with virtual tours and CRM integration',
      technologies: ['Vue.js', 'Laravel', 'MySQL', 'AWS S3'],
      metrics: {
        leads: '+300% lead generation',
        engagement: '+85% user engagement',
        listings: '2K+ active properties'
      }
    }
  ];

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % projects.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, projects.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % projects.length);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + projects.length) % projects.length);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  return (
    <div className="relative max-w-6xl mx-auto">
      <div className="overflow-hidden rounded-2xl bg-gray-800/50 backdrop-blur-sm border border-gray-700">
        <div 
          className="flex transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {projects.map((project) => (
            <div key={project.id} className="w-full flex-shrink-0">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8">
                {/* Project Image */}
                <div className="relative group">
                  <div className="aspect-video rounded-xl overflow-hidden">
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      {project.category}
                    </div>
                  </div>
                </div>

                {/* Project Details */}
                <div className="flex flex-col justify-center">
                  <div className="flex items-center space-x-2 mb-3">
                    <Award className="w-5 h-5 text-yellow-500" />
                    <span className="text-yellow-500 font-semibold">{project.result}</span>
                  </div>
                  
                  <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
                  <p className="text-blue-400 mb-4">{project.client}</p>
                  <p className="text-gray-300 mb-6 leading-relaxed">{project.description}</p>
                  
                  {/* Technologies */}
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-gray-400 mb-2">Technologies Used:</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span key={tech} className="bg-blue-500/20 text-blue-400 px-3 py-1 rounded-full text-sm">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Metrics */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                    {Object.entries(project.metrics).map(([key, value]) => (
                      <div key={key} className="text-center">
                        <div className="text-lg font-bold text-white">{value}</div>
                        <div className="text-sm text-gray-400 capitalize">{key}</div>
                      </div>
                    ))}
                  </div>

                  <button className="group flex items-center space-x-2 text-amber-400 hover:text-amber-300 transition-colors duration-300">
                    <span>View Case Study</span>
                    <ExternalLink className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Buttons */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white p-3 rounded-full transition-all duration-300 hover:scale-110"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white p-3 rounded-full transition-all duration-300 hover:scale-110"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Dots Indicator */}
      <div className="flex justify-center space-x-2 mt-6">
        {projects.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide 
                ? 'bg-blue-500 scale-125' 
                : 'bg-gray-600 hover:bg-gray-500'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default PortfolioCarousel;