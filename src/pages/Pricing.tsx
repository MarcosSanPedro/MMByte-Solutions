import React, { useState } from 'react';
import { Check, ArrowRight, Calculator, Zap, Star, Crown } from 'lucide-react';

const Pricing = () => {
  const [billingCycle, setBillingCycle] = useState('monthly');
  const [calculatorInputs, setCalculatorInputs] = useState({
    pages: 5,
    features: 'basic',
    timeline: 'standard',
    support: 'basic'
  });

  const packages = [
    {
      name: 'Starter',
      description: 'Perfect for small businesses and startups',
      icon: Zap,
      color: 'from-blue-500 to-cyan-500',
      monthlyPrice: 2999,
      yearlyPrice: 28990,
      features: [
        'Up to 5 pages',
        'Responsive design',
        'Basic SEO optimization',
        'Contact form integration',
        'Social media integration',
        '30 days support',
        'SSL certificate',
        'Basic analytics setup'
      ],
      bestFor: 'Small businesses, portfolios, landing pages',
      deliveryTime: '2-3 weeks',
      revisions: '3 rounds'
    },
    {
      name: 'Professional',
      description: 'Ideal for growing businesses',
      icon: Star,
      color: 'from-purple-500 to-pink-500',
      monthlyPrice: 4999,
      yearlyPrice: 47990,
      popular: true,
      features: [
        'Up to 15 pages',
        'Custom design',
        'Advanced SEO optimization',
        'CMS integration',
        'E-commerce functionality',
        '90 days support',
        'Performance optimization',
        'Analytics & tracking',
        'Email integration',
        'Blog functionality'
      ],
      bestFor: 'Growing businesses, e-commerce, content sites',
      deliveryTime: '4-6 weeks',
      revisions: '5 rounds'
    },
    {
      name: 'Enterprise',
      description: 'Comprehensive solution for large organizations',
      icon: Crown,
      color: 'from-orange-500 to-red-500',
      monthlyPrice: 9999,
      yearlyPrice: 95990,
      features: [
        'Unlimited pages',
        'Custom development',
        'Advanced integrations',
        'Multi-language support',
        'Advanced security',
        '1 year support',
        'Dedicated project manager',
        'Priority support',
        'Custom API development',
        'Performance monitoring',
        'Regular updates',
        'Training sessions'
      ],
      bestFor: 'Large enterprises, complex applications',
      deliveryTime: '8-12 weeks',
      revisions: 'Unlimited'
    }
  ];

  const calculatorOptions = {
    pages: [
      { value: 5, label: '1-5 pages', multiplier: 1 },
      { value: 10, label: '6-10 pages', multiplier: 1.5 },
      { value: 20, label: '11-20 pages', multiplier: 2.2 },
      { value: 50, label: '20+ pages', multiplier: 3.5 }
    ],
    features: [
      { value: 'basic', label: 'Basic (Contact forms, SEO)', multiplier: 1 },
      { value: 'advanced', label: 'Advanced (CMS, E-commerce)', multiplier: 1.8 },
      { value: 'custom', label: 'Custom (API, Integrations)', multiplier: 2.5 }
    ],
    timeline: [
      { value: 'standard', label: 'Standard (6-8 weeks)', multiplier: 1 },
      { value: 'fast', label: 'Fast Track (3-4 weeks)', multiplier: 1.3 },
      { value: 'rush', label: 'Rush (1-2 weeks)', multiplier: 1.6 }
    ],
    support: [
      { value: 'basic', label: 'Basic (30 days)', multiplier: 1 },
      { value: 'extended', label: 'Extended (90 days)', multiplier: 1.2 },
      { value: 'premium', label: 'Premium (1 year)', multiplier: 1.5 }
    ]
  };

  const calculatePrice = () => {
    const basePrice = 3000;
    const pageMultiplier = calculatorOptions.pages.find(p => p.value === calculatorInputs.pages)?.multiplier || 1;
    const featureMultiplier = calculatorOptions.features.find(f => f.value === calculatorInputs.features)?.multiplier || 1;
    const timelineMultiplier = calculatorOptions.timeline.find(t => t.value === calculatorInputs.timeline)?.multiplier || 1;
    const supportMultiplier = calculatorOptions.support.find(s => s.value === calculatorInputs.support)?.multiplier || 1;
    
    return Math.round(basePrice * pageMultiplier * featureMultiplier * timelineMultiplier * supportMultiplier);
  };

  const faqs = [
    {
      question: 'What\'s included in the project cost?',
      answer: 'All our packages include design, development, testing, deployment, and initial support. No hidden fees or surprise costs.'
    },
    {
      question: 'How long does a typical project take?',
      answer: 'Project timelines vary based on complexity. Simple websites take 2-4 weeks, while complex applications can take 8-16 weeks.'
    },
    {
      question: 'Do you offer ongoing maintenance?',
      answer: 'Yes, we offer various maintenance packages including regular updates, security monitoring, and technical support.'
    },
    {
      question: 'Can I make changes during development?',
      answer: 'Absolutely! We encourage feedback and include revision rounds in all packages. Additional changes can be accommodated.'
    },
    {
      question: 'What if I need custom features?',
      answer: 'We specialize in custom development. We\'ll provide a detailed quote for any additional features you need.'
    },
    {
      question: 'Do you provide hosting services?',
      answer: 'We can recommend and set up hosting solutions, or work with your existing hosting provider. Hosting costs are separate.'
    }
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-gray-900 via-blue-900/20 to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white to-blue-400 bg-clip-text text-transparent">
            Transparent Pricing
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Clear, competitive pricing with no hidden fees. Choose the package that fits your needs 
            and budget, or get a custom quote for your specific requirements.
          </p>
        </div>
      </section>

      {/* Billing Toggle */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center">
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-lg p-1 border border-gray-700">
              <button
                onClick={() => setBillingCycle('monthly')}
                className={`px-6 py-2 rounded-md font-medium transition-colors ${
                  billingCycle === 'monthly'
                    ? 'bg-blue-500 text-white'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setBillingCycle('yearly')}
                className={`px-6 py-2 rounded-md font-medium transition-colors ${
                  billingCycle === 'yearly'
                    ? 'bg-blue-500 text-white'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                Yearly (Save 20%)
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Packages */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {packages.map((pkg, index) => {
              const Icon = pkg.icon;
              const price = billingCycle === 'monthly' ? pkg.monthlyPrice : pkg.yearlyPrice;
              const monthlyPrice = billingCycle === 'yearly' ? Math.round(pkg.yearlyPrice / 12) : pkg.monthlyPrice;

              return (
                <div
                  key={pkg.name}
                  className={`relative bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 ${
                    pkg.popular
                      ? 'border-blue-500 shadow-2xl shadow-blue-500/10 scale-105'
                      : 'border-gray-700 hover:border-blue-500/50 hover:shadow-blue-500/10'
                  }`}
                >
                  {pkg.popular && (
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                      <div className="bg-gradient-to-r from-blue-500 to-green-400 text-white px-4 py-2 rounded-full text-sm font-semibold">
                        Most Popular
                      </div>
                    </div>
                  )}

                  <div className={`w-16 h-16 bg-gradient-to-r ${pkg.color} rounded-2xl flex items-center justify-center mb-6`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-2">{pkg.name}</h3>
                  <p className="text-gray-400 mb-6">{pkg.description}</p>

                  <div className="mb-6">
                    <div className="flex items-baseline space-x-2">
                      <span className="text-4xl font-bold text-white">${monthlyPrice.toLocaleString()}</span>
                      <span className="text-gray-400">/ project</span>
                    </div>
                    {billingCycle === 'yearly' && (
                      <div className="text-green-400 text-sm">
                        Save ${(pkg.monthlyPrice * 12 - pkg.yearlyPrice).toLocaleString()} per year
                      </div>
                    )}
                  </div>

                  <div className="space-y-4 mb-8">
                    {pkg.features.map((feature) => (
                      <div key={feature} className="flex items-start space-x-3">
                        <Check className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-300">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-3 mb-8 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Best for:</span>
                      <span className="text-gray-300">{pkg.bestFor}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Delivery:</span>
                      <span className="text-gray-300">{pkg.deliveryTime}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Revisions:</span>
                      <span className="text-gray-300">{pkg.revisions}</span>
                    </div>
                  </div>

                  <button className={`w-full py-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 ${
                    pkg.popular
                      ? 'bg-gradient-to-r from-blue-500 to-green-400 text-white hover:shadow-lg hover:shadow-blue-500/25'
                      : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                  }`}>
                    <span>Get Started</span>
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Value Calculator */}
      <section className="py-20 bg-gray-800/30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Project <span className="bg-gradient-to-r from-blue-500 to-green-400 bg-clip-text text-transparent">Calculator</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Get an instant estimate for your project based on your specific requirements
            </p>
          </div>

          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Calculator Inputs */}
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-3">
                    Number of Pages
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {calculatorOptions.pages.map((option) => (
                      <button
                        key={option.value}
                        onClick={() => setCalculatorInputs({...calculatorInputs, pages: option.value})}
                        className={`p-3 rounded-lg text-sm font-medium transition-colors ${
                          calculatorInputs.pages === option.value
                            ? 'bg-blue-500 text-white'
                            : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                        }`}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-3">
                    Feature Complexity
                  </label>
                  <div className="space-y-2">
                    {calculatorOptions.features.map((option) => (
                      <button
                        key={option.value}
                        onClick={() => setCalculatorInputs({...calculatorInputs, features: option.value})}
                        className={`w-full p-3 rounded-lg text-sm font-medium text-left transition-colors ${
                          calculatorInputs.features === option.value
                            ? 'bg-blue-500 text-white'
                            : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                        }`}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-3">
                    Timeline
                  </label>
                  <div className="space-y-2">
                    {calculatorOptions.timeline.map((option) => (
                      <button
                        key={option.value}
                        onClick={() => setCalculatorInputs({...calculatorInputs, timeline: option.value})}
                        className={`w-full p-3 rounded-lg text-sm font-medium text-left transition-colors ${
                          calculatorInputs.timeline === option.value
                            ? 'bg-blue-500 text-white'
                            : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                        }`}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-3">
                    Support Level
                  </label>
                  <div className="space-y-2">
                    {calculatorOptions.support.map((option) => (
                      <button
                        key={option.value}
                        onClick={() => setCalculatorInputs({...calculatorInputs, support: option.value})}
                        className={`w-full p-3 rounded-lg text-sm font-medium text-left transition-colors ${
                          calculatorInputs.support === option.value
                            ? 'bg-blue-500 text-white'
                            : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                        }`}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Calculator Result */}
              <div className="flex flex-col justify-center">
                <div className="bg-gradient-to-r from-primary-500 via-slate-800 to-slate-900 rounded-2xl p-8 text-center">
                  <Calculator className="w-12 h-12 text-white mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-white mb-2">Estimated Project Cost</h3>
                  <div className="text-5xl font-bold text-white mb-4">
                    ${calculatePrice().toLocaleString()}
                  </div>
                  <p className="text-blue-100 mb-6">
                    This is an estimate based on your selections. Final pricing may vary based on specific requirements.
                  </p>
                  <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-300 flex items-center justify-center space-x-2 mx-auto">
                    <span>Get Detailed Quote</span>
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>

                <div className="mt-8 text-center">
                  <p className="text-gray-400 text-sm mb-4">
                    Compare with competitors and see your savings:
                  </p>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="bg-red-500/20 rounded-lg p-3">
                      <div className="text-red-400 font-semibold">Competitor Average</div>
                      <div className="text-white">${Math.round(calculatePrice() * 1.4).toLocaleString()}</div>
                    </div>
                    <div className="bg-green-500/20 rounded-lg p-3">
                      <div className="text-green-400 font-semibold">You Save</div>
                      <div className="text-white">${Math.round(calculatePrice() * 0.4).toLocaleString()}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-gray-400">
              Everything you need to know about our pricing and services
            </p>
          </div>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
                <h3 className="text-lg font-semibold text-white mb-3">{faq.question}</h3>
                <p className="text-gray-400 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary-500 via-slate-800 to-slate-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Get a personalized quote tailored to your specific needs and requirements. 
            No commitment required.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-300 flex items-center justify-center space-x-2"
            >
              <span>Get Your Quote</span>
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

export default Pricing;