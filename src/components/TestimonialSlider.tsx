import { useState, useEffect } from 'react';
import { Star, Quote } from 'lucide-react';

const TestimonialSlider = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: 'Sarah Johnson',
      title: 'CEO, TechStart Inc.',
      company: 'TechStart Inc.',
      image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=200',
      quote: 'MMByte Solutions transformed our digital presence completely. Their attention to detail and innovative approach resulted in a 300% increase in our online conversions.',
      rating: 5,
      project: 'E-commerce Platform',
      result: '+300% Conversions'
    },
    {
      id: 2,
      name: 'Michael Chen',
      title: 'CTO, DataFlow Systems',
      company: 'DataFlow Systems',
      image: 'https://images.pexels.com/photos/697509/pexels-photo-697509.jpeg?auto=compress&cs=tinysrgb&w=200',
      quote: 'The API solution they built for us handles millions of requests daily with incredible reliability. Their technical expertise is unmatched in the industry.',
      rating: 5,
      project: 'API Infrastructure',
      result: '99.9% Uptime'
    },
    {
      id: 3,
      name: 'Emily Rodriguez',
      title: 'Marketing Director, GrowthCorp',
      company: 'GrowthCorp',
      image: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=200',
      quote: 'Working with MMByte was a game-changer. They delivered a stunning website that not only looks amazing but also drives real business results.',
      rating: 5,
      project: 'Corporate Website',
      result: '+250% Lead Generation'
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 6000);

    return () => clearInterval(interval);
  }, [testimonials.length]);

  return (
    <div className="relative max-w-4xl mx-auto">
      <div className="overflow-hidden">
        <div 
          className="flex transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${currentTestimonial * 100}%)` }}
        >
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="w-full flex-shrink-0 px-4">
              <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700 relative">
                <Quote className="absolute top-6 right-6 w-8 h-8 text-blue-500/30" />
                
                <div className="flex flex-col md:flex-row items-center md:items-start space-y-6 md:space-y-0 md:space-x-8">
                  {/* Testimonial Content */}
                  <div className="flex-1 text-center md:text-left">
                    {/* Rating */}
                    <div className="flex justify-center md:justify-start space-x-1 mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                      ))}
                    </div>

                    {/* Quote */}
                    <blockquote className="text-gray-300 text-lg leading-relaxed mb-6 italic">
                      "{testimonial.quote}"
                    </blockquote>

                    {/* Client Details */}
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                      <div>
                        <div className="font-semibold text-white text-lg">{testimonial.name}</div>
                        <div className="text-blue-400">{testimonial.title}</div>
                        <div className="text-gray-400">{testimonial.company}</div>
                      </div>

                      <div className="mt-4 md:mt-0 md:text-right">
                        <div className="text-sm text-gray-400 mb-1">Project: {testimonial.project}</div>
                        <div className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-sm font-semibold inline-block">
                          {testimonial.result}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Dots */}
      <div className="flex justify-center space-x-3 mt-8">
        {testimonials.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentTestimonial(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentTestimonial 
                ? 'bg-blue-500 scale-125' 
                : 'bg-gray-600 hover:bg-gray-500'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default TestimonialSlider;