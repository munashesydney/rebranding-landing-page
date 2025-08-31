import React from 'react';
import { Target, Zap, Users, Globe } from 'lucide-react';

const reasons = [
  {
    icon: Target,
    title: 'Clearer Focus',
    description: 'Evidah represents our commitment to evidence-based AI solutions and clearer market positioning.'
  },
  {
    icon: Zap,
    title: 'Enhanced Performance',
    description: 'Our new identity reflects the streamlined, powerful platform we\'ve built for modern knowledge work.'
  },
  {
    icon: Users,
    title: 'Better User Experience',
    description: 'The rebrand coincides with significant UX improvements and feature enhancements across our platform.'
  },
  {
    icon: Globe,
    title: 'Global Reach',
    description: 'Evidah better represents our international ambitions and growing global user base.'
  }
];

export function ReasonSection() {
  return (
    <section className="py-20 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
            Why We Rebranded
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Our transformation to Evidah reflects our evolution and commitment to delivering 
            exceptional AI-powered knowledge solutions
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((reason, index) => (
            <div 
              key={index}
              className="group p-6 bg-white/70 backdrop-blur-sm rounded-xl border border-slate-200 hover:shadow-xl hover:scale-105 transition-all duration-300"
            >
              <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <reason.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-slate-800 mb-3">
                {reason.title}
              </h3>
              <p className="text-slate-600 leading-relaxed">
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}