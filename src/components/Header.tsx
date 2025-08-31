import React from 'react';

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <img 
            src="https://evidah.com/images/logoaikd.png" 
            alt="Evidah" 
            className="h-8 w-auto"
          />
          <span className="text-xl font-bold text-slate-800">
            Evidah
          </span>
        </div>
        
        <div className="flex items-center space-x-4">
          <a 
            href="https://evidah.com" 
            className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-medium transition-all duration-200 hover:scale-105"
          >
            Visit Evidah
          </a>
        </div>
      </div>
    </header>
  );
}