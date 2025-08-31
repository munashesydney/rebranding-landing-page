import React from 'react';
import { Calendar, CheckCircle, Star } from 'lucide-react';

const timelineEvents = [
  {
    date: 'Q4 2023',
    title: 'Strategic Review',
    description: 'We conducted a comprehensive review of our brand identity and market position.',
    icon: Calendar
  },
  {
    date: 'Q1 2024',
    title: 'Brand Development',
    description: 'Developed the Evidah brand identity, focusing on clarity and evidence-based solutions.',
    icon: Star
  },
  {
    date: 'Q2 2024',
    title: 'Platform Enhancement',
    description: 'Rebuilt our platform with improved performance, UX, and expanded AI capabilities.',
    icon: CheckCircle
  },
  {
    date: 'Today',
    title: 'Official Launch',
    description: 'Proudly introducing Evidah - your trusted partner for AI-powered knowledge solutions.',
    icon: CheckCircle
  }
];

export function TimelineSection() {
  return (
    <section className="py-20 px-6 bg-slate-50/50">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
            Our Journey to Evidah
          </h2>
          <p className="text-lg text-slate-600">
            The timeline of our transformation
          </p>
        </div>
        
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-purple-600"></div>
          
          <div className="space-y-12">
            {timelineEvents.map((event, index) => (
              <div key={index} className="relative flex items-start group">
                {/* Timeline dot */}
                <div className="relative z-10 w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <event.icon className="w-7 h-7 text-white" />
                </div>
                
                {/* Content */}
                <div className="ml-8 flex-1 bg-white p-6 rounded-xl shadow-md border border-slate-200 group-hover:shadow-lg transition-all duration-300">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3">
                    <h3 className="text-xl font-semibold text-slate-800">
                      {event.title}
                    </h3>
                    <span className="text-sm font-medium text-purple-700 bg-purple-100 px-3 py-1 rounded-full">
                      {event.date}
                    </span>
                  </div>
                  <p className="text-slate-600 leading-relaxed">
                    {event.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}