import React, { useState } from 'react';
import { Search, Plus, Minus, MessageCircle, Clock, Shield, Code, Zap, Users } from 'lucide-react';

const FAQ = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [openFAQ, setOpenFAQ] = useState<number | null>(0);
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = [
    { name: 'All', icon: null, count: 28 },
    { name: 'General', icon: MessageCircle, count: 8 },
    { name: 'Process', icon: Clock, count: 6 },
    { name: 'Technical', icon: Code, count: 7 },
    { name: 'Pricing', icon: Zap, count: 4 },
    { name: 'Support', icon: Shield, count: 3 }
  ];

  const faqs = [
    {
      category: 'General',
      question: 'What services does MMByte Solutions offer?',
      answer: 'We specialize in website development, web applications, API development, and custom software solutions. Our team creates everything from simple brochure sites to complex enterprise applications, always focusing on performance, security, and user experience.'
    },
    {
      category: 'General',
      question: 'How long has MMByte Solutions been in business?',
      answer: 'MMByte Solutions was founded in 2019 and has been growing steadily since then. We\'ve completed over 100 projects and served 50+ clients worldwide, building a reputation for quality and innovation in the web development industry.'
    },
    {
      category: 'General',
      question: 'Do you work with clients outside of Atlanta?',
      answer: 'Absolutely! While we\'re based in Atlanta, GA, we work with clients globally. Thanks to modern communication tools and our streamlined remote collaboration process, we\'ve successfully delivered projects for clients across the United States and internationally.'
    },
    {
      category: 'General',
      question: 'What makes MMByte Solutions different from other agencies?',
      answer: 'Our unique combination of technical expertise, creative design, and transparent communication sets us apart. We focus on measurable results, use cutting-edge technologies, and maintain close relationships with our clients throughout the entire project lifecycle.'
    },
    {
      category: 'Process',
      question: 'What is your typical project timeline?',
      answer: 'Project timelines vary based on complexity and scope. Simple websites typically take 2-4 weeks, while complex web applications can take 8-16 weeks. We provide detailed timelines during our initial consultation and keep you updated throughout the development process.'
    },
    {
      category: 'Process',
      question: 'How do you handle project communication?',
      answer: 'We believe in transparent, regular communication. You\'ll have a dedicated project manager who provides weekly updates, hosts regular video calls, and is available for questions. We use project management tools to keep you informed of progress in real-time.'
    },
    {
      category: 'Process',
      question: 'Can I make changes during development?',
      answer: 'Yes! We encourage feedback and include revision rounds in all our packages. While major scope changes may affect timeline and budget, we\'re flexible and will work with you to incorporate reasonable modifications throughout the development process.'
    },
    {
      category: 'Process',
      question: 'What happens after my project is completed?',
      answer: 'After launch, we provide comprehensive training, documentation, and support based on your chosen package. We also offer ongoing maintenance services including updates, security monitoring, backups, and technical support to keep your site running smoothly.'
    },
    {
      category: 'Technical',
      question: 'What technologies do you use?',
      answer: 'We use modern, industry-standard technologies including React, Node.js, Python, Django, PostgreSQL, MongoDB, AWS, and many others. Our technology choices are always based on your specific needs, scalability requirements, and long-term goals.'
    },
    {
      category: 'Technical',
      question: 'Do you provide hosting services?',
      answer: 'While we don\'t provide hosting directly, we can recommend and set up reliable hosting solutions that fit your needs and budget. We work with top providers like AWS, Vercel, and Netlify, and can handle the entire deployment process for you.'
    },
    {
      category: 'Technical',
      question: 'Will my website be mobile-friendly?',
      answer: 'Absolutely! All our websites are built with responsive design as a standard feature. Your site will look and function perfectly on all devices - smartphones, tablets, laptops, and desktops. We test extensively across different screen sizes and browsers.'
    },
    {
      category: 'Technical',
      question: 'How do you ensure my website is secure?',
      answer: 'Security is a top priority in everything we build. We implement SSL certificates, secure authentication, data encryption, regular security updates, and follow OWASP security guidelines. For complex applications, we also conduct security audits and penetration testing.'
    },
    {
      category: 'Technical',
      question: 'Can you integrate with our existing systems?',
      answer: 'Yes! We have extensive experience integrating with various third-party systems including CRMs, payment processors, inventory management systems, APIs, and more. We\'ll assess your existing infrastructure and recommend the best integration approach.'
    },
    {
      category: 'Pricing',
      question: 'How much does a typical project cost?',
      answer: 'Project costs vary widely based on complexity, features, and timeline. Simple websites start around $3,000, while complex applications can range from $10,000 to $50,000+. We provide detailed, transparent quotes after understanding your specific requirements.'
    },
    {
      category: 'Pricing',
      question: 'Do you offer payment plans?',
      answer: 'Yes, we offer flexible payment plans to make our services accessible. Typically, we structure payments in milestones: 50% to start, 25% at midpoint, and 25% upon completion. For larger projects, we can arrange monthly payment schedules.'
    },
    {
      category: 'Pricing',
      question: 'Are there any hidden fees?',
      answer: 'No hidden fees, ever! Our quotes include all development costs, testing, and deployment. The only additional costs might be third-party services you choose (like premium plugins or external APIs), which we\'ll always discuss upfront and get your approval for.'
    },
    {
      category: 'Pricing',
      question: 'Do you offer maintenance packages?',
      answer: 'Yes, we offer various maintenance packages ranging from basic monthly check-ups to comprehensive support including regular updates, security monitoring, performance optimization, and priority technical support. We\'ll recommend the best package for your needs.'
    },
    {
      category: 'Support',
      question: 'What kind of support do you provide after launch?',
      answer: 'All projects include initial support ranging from 30 days to 1 year depending on your package. This includes bug fixes, minor updates, and technical assistance. We also offer extended support packages for ongoing maintenance and improvements.'
    },
    {
      category: 'Support',
      question: 'How quickly do you respond to support requests?',
      answer: 'We pride ourselves on responsive support. For critical issues, we aim to respond within 2-4 hours during business hours. For general inquiries and non-urgent requests, we typically respond within 24 hours. Emergency support is available for critical systems.'
    },
    {
      category: 'Support',
      question: 'Can you provide training for our team?',
      answer: 'Absolutely! We provide comprehensive training sessions for your team, including how to manage content, make updates, use admin panels, and perform basic maintenance. We can conduct training via video calls, in-person sessions, or provide detailed documentation and video tutorials.'
    }
  ];

  const filteredFAQs = faqs.filter(faq => {
    const matchesCategory = activeCategory === 'All' || faq.category === activeCategory;
    const matchesSearch = faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         faq.answer.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const toggleFAQ = (index: number) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-gray-900 via-blue-900/20 to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white to-blue-400 bg-clip-text text-transparent">
            Frequently Asked Questions
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Find answers to common questions about our services, process, pricing, and more. 
            Can't find what you're looking for? We're here to help!
          </p>
        </div>
      </section>

      {/* Search and Categories */}
      <section className="py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Search Bar */}
          <div className="relative max-w-2xl mx-auto mb-12">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-6 h-6 text-gray-400" />
            <input
              type="text"
              placeholder="Search frequently asked questions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors text-lg"
            />
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <button
                  key={category.name}
                  onClick={() => setActiveCategory(category.name)}
                  className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                    activeCategory === category.name
                      ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/25'
                      : 'bg-gray-800/50 text-gray-300 hover:bg-gray-700 hover:text-white'
                  }`}
                >
                  {Icon && <Icon className="w-5 h-5" />}
                  <span>{category.name}</span>
                  <span className={`text-sm px-2 py-1 rounded-full ${
                    activeCategory === category.name ? 'bg-white/20' : 'bg-gray-600'
                  }`}>
                    {category.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredFAQs.length > 0 ? (
            <div className="space-y-6">
              {filteredFAQs.map((faq, index) => (
                <div
                  key={index}
                  className="bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700 hover:border-blue-500/50 transition-all duration-300"
                >
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full px-8 py-6 text-left focus:outline-none"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-start space-x-4">
                        <span className="bg-blue-500/20 text-blue-400 px-3 py-1 rounded-full text-sm font-semibold mt-1">
                          {faq.category}
                        </span>
                        <h3 className="text-lg font-semibold text-white pr-8 leading-relaxed">
                          {faq.question}
                        </h3>
                      </div>
                      <div className="flex-shrink-0">
                        {openFAQ === index ? (
                          <Minus className="w-6 h-6 text-blue-400 transition-transform duration-300" />
                        ) : (
                          <Plus className="w-6 h-6 text-gray-400 transition-transform duration-300" />
                        )}
                      </div>
                    </div>
                  </button>

                  {openFAQ === index && (
                    <div className="px-8 pb-6">
                      <div className="pl-20">
                        <p className="text-gray-300 leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="text-gray-400 mb-4">
                No FAQs found matching your search criteria.
              </div>
              <button
                onClick={() => {
                  setSearchTerm('');
                  setActiveCategory('All');
                }}
                className="text-blue-400 hover:text-blue-300 transition-colors"
              >
                Clear search and show all FAQs
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Still Have Questions */}
      <section className="py-20 bg-gray-800/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-gradient-to-r from-primary-500 via-slate-800 to-slate-900 rounded-2xl p-12">
            <MessageCircle className="w-16 h-16 text-white mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Still Have Questions?
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Our team is here to help! Get in touch and we'll provide personalized answers 
              to any questions about your specific project or requirements.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact"
                className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-300 flex items-center justify-center space-x-2"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Contact Our Team</span>
              </a>
              <a
                href="mailto:hello@mmbytesolutions.com"
                className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors duration-300"
              >
                Send Email
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-blue-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">24 Hour</h3>
              <p className="text-gray-400">Average Response Time</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-green-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-green-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">50+</h3>
              <p className="text-gray-400">Happy Clients Served</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-purple-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">100%</h3>
              <p className="text-gray-400">Client Satisfaction Goal</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FAQ;