import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Play, Users, Award, Zap, Globe } from 'lucide-react';
import AnimatedCounter from '../components/AnimatedCounter';
import ServiceCard from '../components/ServiceCard';
import PortfolioCarousel from '../components/PortfolioCarousel';
import TestimonialSlider from '../components/TestimonialSlider';

const Homepage = () => {
  type VisibleMap = Record<string, boolean>;
  const [isVisible, setIsVisible] = useState<VisibleMap>({});
  const heroRef = useRef<HTMLDivElement>(null);

  // Create animated code symbols background using CSS
  useEffect(() => {
    const createCodeSymbol = () => {
      const symbols = [
        '<', '>', '{', '}', '(', ')', '/', ';', 
        '</', '/>', '{}', '()', '[]', '!=', '==', 
        '&&', '||', '->', '=>', '++', '--', '+=', 
        '/*', '*/', '//', '<?', '?>', '<>', '::',
        '$$', '##', '@@', '%%', '^^', '~~', '``',
        'if', 'for', 'var', 'let', 'const', 'function'
      ];
      const colors = ['#D4A017', '#D9E4EC', '#0A1D37'];
      const colors2 = ['#3B82F6', '#10B981', '#1E40AF', '#059669', '#6366F1'];
      
      const symbol = document.createElement('div');
      symbol.textContent = symbols[Math.floor(Math.random() * symbols.length)];
      symbol.style.position = 'absolute';
      
      // Random positioning all over the screen
      const startFromSide = Math.random() < 0.3;
      if (startFromSide) {
        // Start from sides
        symbol.style.left = Math.random() < 0.5 ? '-50px' : '100vw';
        symbol.style.top = Math.random() * 100 + '%';
      } else {
        // Start from top
        symbol.style.left = Math.random() * 100 + '%';
        symbol.style.top = '-50px';
      }
      
      symbol.style.color = colors2[Math.floor(Math.random() * colors2.length)];
      symbol.style.fontSize = (Math.random() * 16 + 12) + 'px';
      symbol.style.fontFamily = 'Space Mono, monospace';
      symbol.style.opacity = (Math.random() * 0.4 + 0.2).toString();
      symbol.style.pointerEvents = 'none';
      symbol.style.zIndex = '1';
      symbol.style.userSelect = 'none';
      symbol.style.fontWeight = Math.random() < 0.3 ? 'bold' : 'normal';
      
      // Much slower movement
      const duration = Math.random() * 15000 + 10000; // 10-25 seconds
      const rotation = Math.random() * 720; // More rotation
      
      // Different movement patterns
      const movementType = Math.random();
      let endX, endY;
      
      if (movementType < 0.4) {
        // Diagonal movement
        endX = Math.random() * window.innerWidth;
        endY = window.innerHeight + 100;
      } else if (movementType < 0.7) {
        // Horizontal drift
        endX = Math.random() < 0.5 ? -100 : window.innerWidth + 100;
        endY = Math.random() * window.innerHeight;
      } else {
        // Vertical fall
        endX = parseInt(symbol.style.left) + (Math.random() - 0.5) * 200;
        endY = window.innerHeight + 100;
      }
      
      symbol.animate([
        { 
          transform: `translate(0px, 0px) rotate(0deg)`,
          opacity: symbol.style.opacity 
        },
        { 
          transform: `translate(${(endX - parseInt(symbol.style.left)) * 0.5}px, ${(endY - parseInt(symbol.style.top)) * 0.5}px) rotate(${rotation * 0.5}deg)`,
          opacity: symbol.style.opacity,
          offset: 0.5
        },
        { 
          transform: `translate(${endX - parseInt(symbol.style.left)}px, ${endY - parseInt(symbol.style.top)}px) rotate(${rotation}deg)`,
          opacity: '0' 
        }
      ], {
        duration: duration,
        easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)' // Smooth easing
      }).onfinish = () => {
        symbol.remove();
      };
      
      return symbol;
    };

    const heroElement = heroRef.current;
    if (!heroElement) return;

    // Create initial burst of symbols
    for (let i = 0; i < 50; i++) {
      setTimeout(() => {
        const symbol = createCodeSymbol();
        heroElement.appendChild(symbol);
      }, i * 100);
    }

    // Continue creating symbols at regular intervals
    const interval = setInterval(() => {
      const symbol = createCodeSymbol();
      heroElement.appendChild(symbol);
    }, 300); // Slower creation rate

    return () => {
      clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(prev => ({ ...prev, [entry.target.id]: true }));
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll('[data-animate]');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const services = [
    {
      title: 'Website Development',
      description: 'Custom, responsive websites with CMS integration and modern frameworks.',
      icon: Globe,
      color: 'from-slate-800 to-slate-600',
      features: ['Responsive Design', 'CMS Integration', 'SEO Optimized']
    },
    {
      title: 'Web Applications',
      description: 'Scalable web applications for business automation and user engagement.',
      icon: Zap,
      color: 'from-slate-700 to-slate-500',
      features: ['React/Vue.js', 'Real-time Features', 'Progressive Web Apps']
    },
    {
      title: 'Mobile Applications',
      description: 'Custom iOS and Android applications designed to engage users and streamline operations.',
      icon: Users,
      color: 'from-slate-600 to-slate-400',
      features: ['iOS & Android', 'Flutter/React Native', 'Enterprise Solutions']
    },
    {
      title: 'API Development',
      description: 'Secure, scalable APIs for system integration and mobile backends.',
      icon: Award,
      color: 'from-slate-500 to-slate-300',
      features: ['REST & GraphQL', 'Cloud Integration', 'Documentation']
    },
    {
      title: 'Software Solutions',
      description: 'Bespoke software for ERP, SaaS, or automation needs.',
      icon: Award,
      color: 'from-slate-400 to-slate-200',
      features: ['Custom Development', 'System Integration', '24/7 Support']
    }
  ];

  const stats = [
    { number: 100, suffix: '+', label: 'Projects Delivered' },
    { number: 95, suffix: '%', label: 'Client Satisfaction' },
    { number: 50, suffix: '+', label: 'Happy Clients' },
    { number: 24, suffix: '/7', label: 'Support Available' }
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section 
        ref={heroRef}
        className="relative min-h-screen flex items-center justify-center bg-gradient-to-br bg-gradient-to-r from-primary-500 via-slate-800 to-slate-900 overflow-hidden"
      >
        {/* Soft rotating gradient backdrop */}
        <div className="pointer-events-none absolute -left-1/2 top-1/2 h-[60rem] w-[60rem] -translate-y-1/2 animate-[spin_120s_linear_infinite] rounded-full bg-gradient-to-tr from-blue-500/15 via-green-400/10 to-purple-500/15 blur-[200px]" />

        {/* Additional ambient lighting */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 via-transparent to-gray-900/40"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="animate-fade-in-up">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-blue-200 to-green-400 bg-clip-text text-transparent pb-5">
              Revolutionize Your
              <span className="block bg-gradient-to-r from-blue-500 to-green-400 bg-clip-text text-transparent">
                Digital Presence
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-300 mb-8 max-w-3xl mx-auto">
              Crafting bespoke websites, webapps, mobile apps, and APIs that redefine business success. 
              Experience innovation from the first glance.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                to="/contact"
                className="group bg-gradient-to-r from-primary-500 to-accent-400 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:shadow-2xl hover:shadow-accent-400/25 transition-all duration-300 transform hover:scale-105 flex items-center space-x-2"
              >
                <span>Launch Your Project</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
              <button className="group flex items-center space-x-2 text-slate-300 hover:text-white transition-colors duration-300">
                <div className="relative">
                  <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center group-hover:bg-white/20 transition-colors duration-300">
                    <Play className="w-5 h-5 text-accent-400" />
                  </div>
                  <div className="absolute inset-0 w-12 h-12 bg-accent-400/20 rounded-full animate-ping"></div>
                </div>
                <span className="font-medium">Watch Our Story</span>
              </button>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-slate-400 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-accent-400 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Services Snapshot */}
      <section id="services" data-animate className="py-20 bg-gray-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Our <span className="bg-gradient-to-r from-primary-500 to-accent-400 bg-clip-text text-transparent">Expertise</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              From pixel-perfect websites to robust APIs, we deliver innovation that drives results
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {services.map((service, index) => (
              <ServiceCard key={service.title} service={service} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Carousel */}
      <section id="portfolio" data-animate className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Featured <span className="bg-gradient-to-r from-primary-500 to-accent-400 bg-clip-text text-transparent">Projects</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Discover how we've transformed businesses through innovative digital solutions
            </p>
          </div>
          <PortfolioCarousel />
        </div>
      </section>

      {/* Stats Counter */}
      <section id="stats" data-animate className="py-20 bg-gradient-to-r from-blue-900/20 to-green-900/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary-500 to-accent-400 bg-clip-text text-transparent mb-2">
                  <AnimatedCounter 
                    end={stat.number} 
                    suffix={stat.suffix}
                    isVisible={isVisible['stats']} 
                  />
                </div>
                <div className="text-gray-400 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" data-animate className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Client <span className="bg-gradient-to-r from-primary-500 to-accent-400 bg-clip-text text-transparent">Success Stories</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              See how we've helped businesses achieve their digital transformation goals
            </p>
          </div>
          <TestimonialSlider />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary-500 to-accent-400">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Transform Your Business?
          </h2>
          <p className="text-xl text-secondary-500 mb-8 max-w-2xl mx-auto">
            Join hundreds of satisfied clients who've elevated their digital presence with MMByte Solutions. 
            Let's build something extraordinary together.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-white text-primary-500 px-8 py-4 rounded-lg font-semibold hover:bg-secondary-500 hover:text-primary-500 transition-colors duration-300 flex items-center justify-center space-x-2"
            >
              <span>Get Free Consultation</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              to="/portfolio"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-primary-500 transition-colors duration-300"
            >
              View Our Work
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Homepage;