import React from 'react';
import { Globe, Zap, Award, Users, ArrowRight, CheckCircle } from 'lucide-react';

const Services = () => {
  const services = [
    {
      id: 'websites',
      title: 'Website Development',
      description: 'Custom, responsive websites with CMS integration and modern frameworks',
      longDescription: 'We create stunning, high-performance websites that engage your audience and drive conversions. From simple brochure sites to complex e-commerce platforms, our websites are built with the latest technologies and best practices.',
      icon: Globe,
      color: 'from-slate-800 to-slate-600',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Gatsby', 'WordPress', 'Shopify'],
      features: [
        'Responsive Design',
        'SEO Optimization',
        'CMS Integration',
        'E-commerce Functionality',
        'Performance Optimization',
        'Accessibility Compliance'
      ],
      projects: [
        { name: 'E-commerce Platform', result: '+200% Sales' },
        { name: 'Corporate Website', result: '+150% Traffic' },
        { name: 'Portfolio Site', result: '+300% Engagement' }
      ]
    },
    {
      id: 'webapps',
      title: 'Web Application Development',
      description: 'Scalable web applications for business automation and user engagement',
      longDescription: 'Build powerful web applications that streamline your business processes and enhance user experiences. Our applications are designed to scale with your business and integrate seamlessly with your existing systems.',
      icon: Zap,
      color: 'from-slate-700 to-slate-500',
      technologies: ['React', 'Angular', 'Vue.js', 'Node.js', 'Python', 'Firebase', 'AWS'],
      features: [
        'Real-time Features',
        'Progressive Web Apps',
        'User Authentication',
        'Data Visualization',
        'API Integration',
        'Cloud Deployment'
      ],
      projects: [
        { name: 'Healthcare System', result: '+60% Efficiency' },
        { name: 'CRM Platform', result: '+80% Productivity' },
        { name: 'Analytics Dashboard', result: '+40% Insights' }
      ]
    },
    {
      id: 'mobile-apps',
      title: 'Mobile Application Development',
      description: 'Custom iOS and Android applications designed to engage users and streamline business operations',
      longDescription: 'We create powerful mobile applications that deliver exceptional user experiences across iOS and Android platforms. From consumer apps to enterprise-grade mobile solutions, our apps are built with the latest technologies and best practices for performance, security, and scalability.',
      icon: Users,
      color: 'from-slate-600 to-slate-400',
      technologies: ['Swift', 'Kotlin', 'Flutter', 'React Native', 'Firebase', 'AWS Amplify'],
      features: [
        'Native iOS & Android',
        'Cross-platform Development',
        'Push Notifications',
        'Offline Functionality',
        'App Store Optimization',
        'Enterprise Integration'
      ],
      projects: [
        { name: 'Fitness Tracking App', result: '+60% User Engagement' },
        { name: 'E-commerce Mobile App', result: '+180% Mobile Sales' },
        { name: 'Enterprise Workflow App', result: '+45% Productivity' }
      ]
    },
    {
      id: 'apis',
      title: 'API Development',
      description: 'Secure, scalable APIs for system integration and mobile backends',
      longDescription: 'Create robust APIs that connect your systems and enable seamless data exchange. Our APIs are designed for security, scalability, and ease of integration with comprehensive documentation.',
      icon: Award,
      color: 'from-slate-500 to-slate-300',
      technologies: ['REST', 'GraphQL', 'Node.js', 'Python', 'AWS Lambda', 'MongoDB', 'PostgreSQL'],
      features: [
        'RESTful Architecture',
        'GraphQL Support',
        'Authentication & Security',
        'Rate Limiting',
        'Comprehensive Documentation',
        'Version Management'
      ],
      projects: [
        { name: 'Financial API', result: '+150% Processing' },
        { name: 'Mobile Backend', result: '99.9% Uptime' },
        { name: 'Integration Platform', result: '+200% Efficiency' }
      ]
    },
    {
      id: 'software',
      title: 'Custom Software Solutions',
      description: 'Bespoke software for ERP, SaaS, or automation needs',
      longDescription: 'Develop custom software solutions tailored to your specific business requirements. From enterprise systems to SaaS platforms, we build software that grows with your business.',
      icon: Award,
      color: 'from-slate-400 to-slate-200',
      technologies: ['Python', 'Django', '.NET', 'Java', 'PostgreSQL', 'MongoDB', 'Docker'],
      features: [
        'Custom Development',
        'System Integration',
        'Database Design',
        'Cloud Architecture',
        'DevOps Implementation',
        '24/7 Support'
      ],
      projects: [
        { name: 'ERP System', result: '+70% Automation' },
        { name: 'SaaS Platform', result: '10K+ Users' },
        { name: 'Workflow Tool', result: '+90% Efficiency' }
      ]
    }
  ];

  const process = [
    {
      step: '01',
      title: 'Discovery',
      description: 'We analyze your requirements and define project scope',
      icon: '🔍'
    },
    {
      step: '02',
      title: 'Design',
      description: 'Create wireframes, mockups, and user experience flows',
      icon: '🎨'
    },
    {
      step: '03',
      title: 'Development',
      description: 'Build your solution using modern technologies and best practices',
      icon: '💻'
    },
    {
      step: '04',
      title: 'Testing',
      description: 'Comprehensive testing to ensure quality and performance',
      icon: '🧪'
    },
    {
      step: '05',
      title: 'Launch',
      description: 'Deploy your solution and provide ongoing support',
      icon: '🚀'
    }
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-slate-100 to-amber-400 bg-clip-text text-transparent">
            Our Services
          </h1>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto mb-8">
            Tailored solutions for your digital ambitions. From pixel-perfect websites to robust APIs, 
            we deliver innovation that transforms businesses.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-32">
            {services.map((service, index) => {
              const Icon = service.icon;
              const isEven = index % 2 === 0;

              return (
                <div key={service.id} id={service.id} className="scroll-mt-20">
                  <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${!isEven ? 'lg:grid-flow-col-dense' : ''}`}>
                    {/* Service Info */}
                    <div className={`${!isEven ? 'lg:col-start-2' : ''}`}>
                      <div className={`w-16 h-16 bg-gradient-to-r ${service.color} rounded-2xl flex items-center justify-center mb-6`}>
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      
                      <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                        {service.title}
                      </h2>
                      
                      <p className="text-xl text-gray-300 mb-6">
                        {service.longDescription}
                      </p>

                      {/* Features */}
                      <div className="mb-8">
                        <h3 className="text-lg font-semibold text-white mb-4">Key Features:</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {service.features.map((feature) => (
                            <div key={feature} className="flex items-center space-x-3">
                              <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                              <span className="text-gray-300">{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Technologies */}
                      <div className="mb-8">
                        <h3 className="text-lg font-semibold text-white mb-4">Technologies:</h3>
                        <div className="flex flex-wrap gap-2">
                          {service.technologies.map((tech) => (
                            <span key={tech} className="bg-gray-800 text-gray-300 px-3 py-1 rounded-full text-sm border border-gray-700">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Project Examples */}
                    <div className={`${!isEven ? 'lg:col-start-1 lg:row-start-1' : ''}`}>
                      <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700">
                        <h3 className="text-xl font-semibold text-white mb-6">Recent Projects</h3>
                        <div className="space-y-6">
                          {service.projects.map((project, idx) => (
                            <div key={idx} className="border-l-4 border-blue-500 pl-6">
                              <h4 className="font-semibold text-white mb-2">{project.name}</h4>
                              <div className="flex items-center space-x-2">
                                <span className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-sm font-semibold">
                                  {project.result}
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process Timeline */}
      <section className="py-20 bg-gray-800/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Our Development Process
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              A proven methodology that ensures project success from concept to completion
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-px h-full w-0.5 bg-gradient-to-b from-blue-500 to-green-400"></div>
            
            <div className="space-y-16">
              {process.map((item, index) => (
                <div key={item.step} className={`relative flex items-center ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}>
                  <div className={`w-full max-w-md ${index % 2 === 0 ? 'pr-8' : 'pl-8'}`}>
                    <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
                      <div className="flex items-center space-x-4 mb-4">
                        <span className="text-2xl">{item.icon}</span>
                        <span className="text-blue-400 font-bold text-lg">{item.step}</span>
                      </div>
                      <h3 className="text-xl font-semibold text-white mb-2">{item.title}</h3>
                      <p className="text-gray-400">{item.description}</p>
                    </div>
                  </div>
                  
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-blue-500 rounded-full border-4 border-gray-900"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary-500 via-slate-800 to-slate-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Let's discuss how we can bring your vision to life with our expert development services.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-300 flex items-center justify-center space-x-2"
            >
              <span>Get Free Consultation</span>
              <ArrowRight className="w-5 h-5" />
            </a>
            <a
              href="/portfolio"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors duration-300"
            >
              View Our Work
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;