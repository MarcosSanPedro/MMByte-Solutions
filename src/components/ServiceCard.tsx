import React from 'react';
import { DivideIcon as LucideIcon } from 'lucide-react';

interface Service {
  title: string;
  description: string;
  icon: LucideIcon;
  color: string;
  features: string[];
}

interface ServiceCardProps {
  service: Service;
  index: number;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service, index }) => {
  const Icon = service.icon;

  return (
    <div 
      className="group relative bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700 hover:border-amber-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-amber-500/10 hover:-translate-y-2"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-navy-900/20 to-silver-200/10 opacity-0 group-hover:opacity-20 transition-opacity duration-500 rounded-2xl">
      </div>
      
      <div className="relative z-10">
        <div className={`w-16 h-16 bg-gradient-to-r ${service.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
          <Icon className="w-8 h-8 text-white" />
        </div>
        
        <h3 className="text-xl font-bold text-white mb-4 group-hover:text-amber-400 transition-colors duration-300">
          {service.title}
        </h3>
        
        <p className="text-slate-400 mb-6 leading-relaxed">
          {service.description}
        </p>
        
        <ul className="space-y-2">
          {service.features.map((feature, idx) => (
            <li key={idx} className="flex items-center text-sm text-gray-300">
              <div className="w-2 h-2 bg-blue-500 rounded-full mr-3 group-hover:bg-green-400 transition-colors duration-300"></div>
              {feature}
            </li>
          ))}
        </ul>
        
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-primary-500 via-slate-800 to-slate-900 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-b-2xl">
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;