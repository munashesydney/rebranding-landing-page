import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';

export function LogoTransition() {
  const [showNew, setShowNew] = useState(false);

  return (
    <section className="py-20 px-6 bg-white/50 backdrop-blur-sm">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
            Our Visual Evolution
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            See how our brand has evolved to better represent our mission and values
          </p>
        </div>
        
        <div className="flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-20">
          {/* Old Logo */}
          <div className={`flex flex-col items-center space-y-6 transition-all duration-700 ${showNew ? 'opacity-50 scale-95' : 'opacity-100 scale-100'}`}>
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-200">
              <img 
                src="https://evidah.com/images/logoaikd1.png" 
                alt="AI Knowledge Desk - Former Logo" 
                className="h-24 w-auto grayscale"
              />
            </div>
            <div className="text-center">
              <h3 className="text-xl font-semibold text-slate-500 mb-2">
                AI Knowledge Desk
              </h3>
              <p className="text-slate-400">Our previous identity</p>
            </div>
          </div>
          
          {/* Arrow */}
          <div className="flex items-center justify-center">
            <button
              onClick={() => setShowNew(!showNew)}
              className="p-4 bg-purple-600 hover:bg-purple-700 rounded-full text-white transition-all duration-300 hover:scale-110 hover:shadow-xl"
              aria-label="Toggle logo transition"
            >
              <ArrowRight className={`w-6 h-6 transition-transform duration-300 ${showNew ? 'rotate-180' : ''}`} />
            </button>
          </div>
          
          {/* New Logo */}
          <div className={`flex flex-col items-center space-y-6 transition-all duration-700 ${showNew ? 'opacity-100 scale-100' : 'opacity-50 scale-95'}`}>
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-200">
              <img 
                src="https://evidah.com/images/logoaikd.png" 
                alt="Evidah - New Logo" 
                className="h-24 w-auto"
              />
            </div>
            <div className="text-center">
              <h3 className="text-xl font-semibold text-slate-700 mb-2">
                Evidah
              </h3>
              <p className="text-slate-500">Our new identity</p>
            </div>
          </div>
        </div>
        
        <div className="text-center mt-12">
          <p className="text-slate-600 text-lg">
            Click the arrow to see the transformation
          </p>
        </div>
      </div>
    </section>
  );
}