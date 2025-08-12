import React from 'react';
import { Users, Award, Target, Heart, Lightbulb, Shield, Zap } from 'lucide-react';

const About = () => {
  const team = [
    {
      name: 'Alex Chen',
      role: 'Founder & CEO',
      image: 'https://images.pexels.com/photos/697509/pexels-photo-697509.jpeg?auto=compress&cs=tinysrgb&w=300',
      bio: 'Full-stack developer with 10+ years of experience building scalable web applications.',
      skills: ['React', 'Node.js', 'Python', 'AWS'],
      skillLevels: [95, 90, 85, 88]
    },
    {
      name: 'Sarah Johnson',
      role: 'Lead Designer',
      image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=300',
      bio: 'UX/UI designer passionate about creating intuitive and beautiful user experiences.',
      skills: ['UI/UX Design', 'Figma', 'Adobe Creative', 'User Research'],
      skillLevels: [98, 95, 90, 85]
    },
    {
      name: 'Michael Rodriguez',
      role: 'Senior Developer',
      image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=300',
      bio: 'Backend specialist focused on building robust APIs and scalable infrastructure.',
      skills: ['Python', 'Django', 'PostgreSQL', 'Docker'],
      skillLevels: [92, 88, 90, 85]
    },
    {
      name: 'Emily Davis',
      role: 'Frontend Developer',
      image: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=300',
      bio: 'Frontend developer who loves crafting pixel-perfect interfaces and smooth animations.',
      skills: ['React', 'TypeScript', 'CSS/Sass', 'Animation'],
      skillLevels: [93, 90, 95, 88]
    }
  ];

  const values = [
    {
      icon: Lightbulb,
      title: 'Innovation',
      description: 'We push boundaries with cutting-edge technologies and creative solutions that set new standards in the industry.',
      examples: ['WebGL visualizations', 'AI-powered features', 'Progressive Web Apps']
    },
    {
      icon: Award,
      title: 'Quality',
      description: 'Every line of code is crafted with precision. We deliver solutions that perform flawlessly and exceed expectations.',
      examples: ['99.9% uptime guarantee', 'Comprehensive testing', 'Performance optimization']
    },
    {
      icon: Shield,
      title: 'Transparency',
      description: 'Open communication throughout the project lifecycle. You\'ll always know where we stand and what comes next.',
      examples: ['Real-time project updates', 'Clear documentation', 'Honest timelines']
    },
    {
      icon: Heart,
      title: 'Collaboration',
      description: 'Your vision, our expertise. We work as an extension of your team to achieve shared goals and mutual success.',
      examples: ['Regular client meetings', 'Iterative feedback', 'Shared project ownership']
    }
  ];

  const milestones = [
    { year: '2019', event: 'MMByte Solutions Founded', description: 'Started with a vision to revolutionize web development' },
    { year: '2020', event: 'First Major Client', description: 'Delivered enterprise-level e-commerce platform' },
    { year: '2021', event: '50+ Projects Completed', description: 'Reached significant milestone in project delivery' },
    { year: '2022', event: 'Team Expansion', description: 'Grew to 10+ developers and designers' },
    { year: '2023', event: 'AWS Partnership', description: 'Became AWS Certified Partner' },
    { year: '2024', event: '100+ Happy Clients', description: 'Celebrated serving 100+ satisfied clients worldwide' }
  ];

  const stats = [
    { number: '100+', label: 'Projects Delivered' },
    { number: '50+', label: 'Happy Clients' },
    { number: '5+', label: 'Years Experience' },
    { number: '24/7', label: 'Support Available' }
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-gray-900 via-blue-900/20 to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white to-blue-400 bg-clip-text text-transparent">
            About MMByte Solutions
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Innovating the Future, One Solution at a Time. We're passionate technologists dedicated to 
            transforming businesses through exceptional digital experiences.
          </p>
        </div>
      </section>

      {/* Mission & Story */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                Our Mission
              </h2>
              <p className="text-lg text-gray-300 mb-6 leading-relaxed">
                Founded in Atlanta with a global vision, MMByte Solutions emerged from a simple belief: 
                every business deserves world-class digital solutions that drive real results.
              </p>
              <p className="text-lg text-gray-300 mb-8 leading-relaxed">
                We combine technical excellence with creative innovation to build websites, web applications, 
                APIs, and software solutions that don't just meet expectations—they exceed them. Our journey 
                began with a commitment to quality, transparency, and client success that continues to guide 
                every project we undertake.
              </p>
              
              {/* Stats */}
              <div className="grid grid-cols-2 gap-6">
                {stats.map((stat) => (
                  <div key={stat.label} className="text-center lg:text-left">
                    <div className="text-3xl font-bold bg-gradient-to-r from-blue-500 to-green-400 bg-clip-text text-transparent mb-2">
                      {stat.number}
                    </div>
                    <div className="text-gray-400">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700">
                <div className="absolute -top-6 -right-6 w-24 h-24 bg-blue-500/20 rounded-full blur-xl"></div>
                <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-green-500/20 rounded-full blur-xl"></div>
                <div className="relative z-10">
                  <Target className="w-12 h-12 text-blue-400 mb-4" />
                  <h3 className="text-xl font-bold text-white mb-4">Our Vision</h3>
                  <p className="text-gray-300 leading-relaxed">
                    To be the global leader in innovative web development, setting new standards for 
                    design excellence, technical prowess, and client satisfaction in the digital landscape.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gray-800/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Meet Our <span className="bg-gradient-to-r from-blue-500 to-green-400 bg-clip-text text-transparent">Team</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Talented individuals united by a passion for exceptional digital solutions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div
                key={member.name}
                className="group bg-gray-800/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-gray-700 hover:border-blue-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-500/10 hover:-translate-y-2"
              >
                <div className="relative">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent opacity-60"></div>
                </div>
                
                <div className="p-6 -mt-12 relative z-10">
                  <h3 className="text-xl font-bold text-white mb-2">{member.name}</h3>
                  <p className="text-blue-400 mb-4 font-medium">{member.role}</p>
                  <p className="text-gray-400 text-sm mb-6 leading-relaxed">{member.bio}</p>
                  
                  {/* Skills */}
                  <div className="space-y-3">
                    {member.skills.map((skill, idx) => (
                      <div key={skill}>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-gray-300">{skill}</span>
                          <span className="text-blue-400">{member.skillLevels[idx]}%</span>
                        </div>
                        <div className="w-full bg-gray-700 rounded-full h-2">
                          <div
                            className="bg-gradient-to-r from-blue-500 to-green-400 h-2 rounded-full transition-all duration-1000 delay-300"
                            style={{ width: `${member.skillLevels[idx]}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Our Core Values
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div
                  key={value.title}
                  className="group bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700 hover:border-blue-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-500/10"
                >
                  <div className="flex items-start space-x-6">
                    <div className="flex-shrink-0">
                      <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-green-400 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                    </div>
                    
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors duration-300">
                        {value.title}
                      </h3>
                      <p className="text-gray-400 mb-4 leading-relaxed">
                        {value.description}
                      </p>
                      
                      <div className="space-y-2">
                        {value.examples.map((example) => (
                          <div key={example} className="flex items-center space-x-2 text-sm">
                            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                            <span className="text-gray-300">{example}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-gray-800/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Our Journey
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Key milestones in our growth and evolution
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-px h-full w-0.5 bg-gradient-to-b from-blue-500 to-green-400"></div>
            
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div key={milestone.year} className={`relative flex items-center ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}>
                  <div className={`w-full max-w-md ${index % 2 === 0 ? 'pr-8' : 'pl-8'}`}>
                    <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
                      <div className="flex items-center space-x-4 mb-3">
                        <span className="text-2xl font-bold text-blue-400">{milestone.year}</span>
                      </div>
                      <h3 className="text-lg font-semibold text-white mb-2">{milestone.event}</h3>
                      <p className="text-gray-400">{milestone.description}</p>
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
            Ready to Work With Us?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join our growing family of satisfied clients and let's create something extraordinary together.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-300 flex items-center justify-center space-x-2"
            >
              <Users className="w-5 h-5" />
              <span>Join Our Team</span>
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

export default About;