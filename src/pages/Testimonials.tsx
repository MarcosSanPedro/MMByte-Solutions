import React, { useState } from 'react';
import { Star, Quote, Play, Award, TrendingUp, Users } from 'lucide-react';

const Testimonials = () => {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const videoTestimonials = [
    {
      id: 1,
      name: 'Sarah Johnson',
      title: 'CEO, TechStart Inc.',
      company: 'TechStart Inc.',
      image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400',
      videoThumbnail: 'https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=800',
      quote: 'MMByte Solutions transformed our digital presence completely. Their attention to detail and innovative approach resulted in a 300% increase in our online conversions. The team\'s expertise and dedication exceeded all our expectations.',
      rating: 5,
      project: 'E-commerce Platform Redesign',
      result: '+300% Conversions',
      duration: '2:30'
    },
    {
      id: 2,
      name: 'Michael Chen',
      title: 'CTO, DataFlow Systems',
      company: 'DataFlow Systems',
      image: 'https://images.pexels.com/photos/697509/pexels-photo-697509.jpeg?auto=compress&cs=tinysrgb&w=400',
      videoThumbnail: 'https://images.pexels.com/photos/3184639/pexels-photo-3184639.jpeg?auto=compress&cs=tinysrgb&w=800',
      quote: 'The API solution they built for us handles millions of requests daily with incredible reliability. Their technical expertise is unmatched in the industry. We couldn\'t be happier with the results.',
      rating: 5,
      project: 'Enterprise API Infrastructure',
      result: '99.9% Uptime',
      duration: '3:15'
    },
    {
      id: 3,
      name: 'Emily Rodriguez',
      title: 'Marketing Director, GrowthCorp',
      company: 'GrowthCorp',
      image: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=400',
      videoThumbnail: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800',
      quote: 'Working with MMByte was a game-changer. They delivered a stunning website that not only looks amazing but also drives real business results. Our lead generation increased by 250% within the first month.',
      rating: 5,
      project: 'Corporate Website Redesign',
      result: '+250% Lead Generation',
      duration: '2:45'
    }
  ];

  const caseStudies = [
    {
      id: 1,
      title: 'E-Commerce Platform Transformation',
      client: 'TechStore Inc.',
      industry: 'Retail Technology',
      image: 'https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?auto=compress&cs=tinysrgb&w=600',
      challenge: 'Legacy e-commerce platform with poor performance and low conversion rates',
      solution: 'Complete platform rebuild with modern React frontend, Node.js backend, and optimized checkout flow',
      results: {
        conversions: '+300% conversion rate increase',
        performance: '75% faster page load times',
        revenue: '$2M additional annual revenue',
        satisfaction: '95% customer satisfaction score'
      },
      technologies: ['React', 'Node.js', 'PostgreSQL', 'Stripe', 'AWS'],
      testimonial: 'The transformation exceeded all our expectations. MMByte delivered a solution that not only looks incredible but drives real business results.',
      clientName: 'Sarah Johnson, CEO'
    },
    {
      id: 2,
      title: 'Healthcare Management System',
      client: 'MedCare Solutions',
      industry: 'Healthcare',
      image: 'https://images.pexels.com/photos/40568/medical-appointment-doctor-healthcare-40568.jpeg?auto=compress&cs=tinysrgb&w=600',
      challenge: 'Manual patient management processes causing inefficiencies and errors',
      solution: 'Comprehensive digital system with patient records, scheduling, and billing integration',
      results: {
        efficiency: '+60% workflow efficiency',
        errors: '90% reduction in data errors',
        patients: '5,000+ patients managed daily',
        staff: '40% reduction in administrative time'
      },
      technologies: ['Angular', 'Django', 'MySQL', 'AWS', 'Docker'],
      testimonial: 'This system revolutionized our operations. We can now focus more on patient care rather than paperwork.',
      clientName: 'Dr. Michael Thompson, CMO'
    },
    {
      id: 3,
      title: 'Financial Analytics API',
      client: 'FinTech Innovations',
      industry: 'Financial Technology',
      image: 'https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=600',
      challenge: 'Need for real-time financial data processing and analysis at scale',
      solution: 'High-performance API with machine learning insights and automated reporting',
      results: {
        processing: '+150% faster data processing',
        accuracy: '99.5% prediction accuracy',
        requests: '1M+ daily API requests handled',
        clients: '200+ financial institutions served'
      },
      technologies: ['Python', 'FastAPI', 'Redis', 'MongoDB', 'TensorFlow'],
      testimonial: 'The API solution is incredibly robust and has become the backbone of our financial services platform.',
      clientName: 'Jennifer Liu, Head of Engineering'
    }
  ];

  const trustBadges = [
    { name: 'AWS Certified Partner', logo: '☁️' },
    { name: 'Google Developer Certified', logo: '🔍' },
    { name: 'Shopify Partner', logo: '🛍️' },
    { name: 'Microsoft Azure Partner', logo: '🔷' },
    { name: 'Stripe Partner', logo: '💳' },
    { name: 'Verified by Clutch', logo: '⭐' }
  ];

  const clientLogos = [
    'TechStart Inc.', 'DataFlow Systems', 'GrowthCorp', 'MedCare Solutions', 
    'FinTech Innovations', 'PropertyPro', 'EduTech Pro', 'Gourmet Delights'
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-gray-900 via-blue-900/20 to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white to-blue-400 bg-clip-text text-transparent">
            Client Success Stories
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Discover how we've helped businesses achieve their digital transformation goals 
            with measurable results and exceptional experiences.
          </p>
        </div>
      </section>

      {/* Video Testimonials */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Hear From Our <span className="bg-gradient-to-r from-blue-500 to-green-400 bg-clip-text text-transparent">Clients</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Real stories from real clients about their experience working with MMByte Solutions
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
            {videoTestimonials.map((testimonial, index) => (
              <div
                key={testimonial.id}
                className={`group cursor-pointer transition-all duration-300 ${
                  activeTestimonial === index ? 'lg:col-span-2' : ''
                }`}
                onClick={() => setActiveTestimonial(index)}
              >
                <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-gray-700 hover:border-blue-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-500/10">
                  {/* Video Thumbnail */}
                  <div className="relative aspect-video">
                    <img
                      src={testimonial.videoThumbnail}
                      alt={`${testimonial.name} testimonial`}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/30 transition-colors">
                      <div className="bg-white/90 rounded-full p-4 group-hover:scale-110 transition-transform duration-300">
                        <Play className="w-8 h-8 text-blue-600" />
                      </div>
                    </div>
                    <div className="absolute top-4 right-4 bg-black/60 text-white px-2 py-1 rounded text-sm">
                      {testimonial.duration}
                    </div>
                  </div>

                  {/* Testimonial Content */}
                  <div className="p-6">
                    <div className="flex items-center space-x-1 mb-3">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                      ))}
                    </div>

                    <blockquote className="text-gray-300 mb-4 italic">
                      "{activeTestimonial === index ? testimonial.quote : testimonial.quote.substring(0, 120) + '...'}"
                    </blockquote>

                    <div className="flex items-center space-x-4">
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                      <div>
                        <div className="font-semibold text-white">{testimonial.name}</div>
                        <div className="text-blue-400 text-sm">{testimonial.title}</div>
                      </div>
                    </div>

                    <div className="mt-4 pt-4 border-t border-gray-700 flex justify-between text-sm">
                      <span className="text-gray-400">Project: {testimonial.project}</span>
                      <span className="text-green-400 font-semibold">{testimonial.result}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-20 bg-gray-800/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Detailed Case Studies
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              In-depth analysis of our most impactful projects and their measurable results
            </p>
          </div>

          <div className="space-y-20">
            {caseStudies.map((study, index) => (
              <div key={study.id} className="relative">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                  {/* Case Study Image */}
                  <div className={`${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                    <div className="relative group">
                      <img
                        src={study.image}
                        alt={study.title}
                        className="w-full aspect-video object-cover rounded-2xl"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent rounded-2xl"></div>
                      <div className="absolute bottom-6 left-6 right-6">
                        <div className="bg-blue-500/90 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-semibold inline-block mb-2">
                          {study.industry}
                        </div>
                        <h3 className="text-2xl font-bold text-white">{study.title}</h3>
                      </div>
                    </div>
                  </div>

                  {/* Case Study Details */}
                  <div className={`${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                    <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700">
                      <h3 className="text-2xl font-bold text-white mb-4">{study.client}</h3>
                      
                      {/* Challenge */}
                      <div className="mb-6">
                        <h4 className="text-lg font-semibold text-red-400 mb-2">Challenge</h4>
                        <p className="text-gray-300">{study.challenge}</p>
                      </div>

                      {/* Solution */}
                      <div className="mb-6">
                        <h4 className="text-lg font-semibold text-blue-400 mb-2">Solution</h4>
                        <p className="text-gray-300">{study.solution}</p>
                      </div>

                      {/* Technologies */}
                      <div className="mb-6">
                        <h4 className="text-lg font-semibold text-purple-400 mb-2">Technologies</h4>
                        <div className="flex flex-wrap gap-2">
                          {study.technologies.map((tech) => (
                            <span key={tech} className="bg-gray-700/50 text-gray-300 px-3 py-1 rounded-full text-sm">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Results */}
                      <div className="mb-6">
                        <h4 className="text-lg font-semibold text-green-400 mb-3">Results</h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {Object.entries(study.results).map(([key, value]) => (
                            <div key={key} className="bg-gray-700/30 rounded-lg p-3">
                              <div className="text-green-400 font-semibold text-sm">{value}</div>
                              <div className="text-gray-400 text-xs capitalize">{key}</div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Client Quote */}
                      <div className="relative">
                        <Quote className="absolute -top-2 -left-2 w-8 h-8 text-blue-500/30" />
                        <blockquote className="text-gray-300 italic pl-6 border-l-4 border-blue-500/50">
                          "{study.testimonial}"
                        </blockquote>
                        <div className="text-blue-400 text-sm mt-2 pl-6">— {study.clientName}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Badges & Client Logos */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Trust Badges */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Trusted & Certified
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-12">
              Our partnerships and certifications demonstrate our commitment to excellence
            </p>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {trustBadges.map((badge) => (
                <div key={badge.name} className="group bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700 hover:border-blue-500/50 transition-all duration-300 hover:scale-105">
                  <div className="text-4xl mb-3">{badge.logo}</div>
                  <div className="text-sm text-gray-300 group-hover:text-blue-400 transition-colors">
                    {badge.name}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Client Logos */}
          <div className="text-center">
            <h3 className="text-xl font-semibold text-white mb-8">
              Trusted by <span className="text-blue-400">50+ Companies</span> Worldwide
            </h3>
            <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
              {clientLogos.map((logo) => (
                <div key={logo} className="text-gray-400 font-semibold hover:text-blue-400 transition-colors cursor-default">
                  {logo}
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
            Ready to Join Our Success Stories?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Let's create your next success story together. Get in touch and discover how we can transform your business.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-300 flex items-center justify-center space-x-2"
            >
              <span>Share Your Success Story</span>
              <Award className="w-5 h-5" />
            </a>
            <a
              href="/portfolio"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors duration-300"
            >
              View Our Portfolio
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Testimonials;