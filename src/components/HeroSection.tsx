import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';

export function HeroSection() {
  return (
    <section className="pt-32 pb-20 px-6">
      <div className="container mx-auto max-w-4xl text-center">
        <div className="inline-flex items-center px-4 py-2 bg-purple-100 rounded-full text-purple-700 text-sm font-medium mb-8 animate-pulse">
          <Sparkles className="w-4 h-4 mr-2" />
          Exciting News
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold text-slate-800 mb-6 leading-tight">
          We've
          <span className="bg-gradient-to-r from-purple-600 to-yellow-500 bg-clip-text text-transparent"> Evolved</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-slate-600 mb-8 leading-relaxed max-w-3xl mx-auto">
          AI Knowledge Desk has transformed into <strong className="text-slate-800">Evidah</strong> — 
          a more focused, powerful, and intuitive platform for AI-driven knowledge solutions.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a 
            href="https://evidah.com" 
            className="inline-flex items-center px-8 py-4 bg-yellow-500 hover:bg-yellow-600 text-white rounded-lg font-semibold transition-all duration-200 hover:scale-105 hover:shadow-lg"
          >
            Visit Evidah
            <ArrowRight className="w-5 h-5 ml-2" />
          </a>
          
          <span className="text-slate-500">
            Same team, same mission, better experience
          </span>
        </div>
      </div>
    </section>
  );
}