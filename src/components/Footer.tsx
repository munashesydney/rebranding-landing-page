import React from 'react';
import { ExternalLink, Mail, Globe } from 'lucide-react';

export function Footer() {
  return (
    <footer className="py-16 px-6 bg-slate-800">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-12">
          <img 
            src="https://evidah.com/images/logoaikd.png" 
            alt="Evidah" 
            className="h-12 w-auto mx-auto mb-6 rounded-lg"
          />
          <h3 className="text-2xl font-bold text-white mb-4">
            Ready to Experience Evidah?
          </h3>
          <p className="text-slate-300 text-lg mb-8 max-w-2xl mx-auto">
            Join thousands of users who trust Evidah for their AI-powered knowledge needs. 
            Same great service, enhanced experience.
          </p>
          
          <a 
            href="https://evidah.com" 
            className="inline-flex items-center px-8 py-4 bg-yellow-500 hover:bg-yellow-600 text-white rounded-lg font-semibold transition-all duration-300 hover:scale-105 hover:shadow-xl"
          >
            <Globe className="w-5 h-5 mr-2" />
            Visit Evidah.com
            <ExternalLink className="w-4 h-4 ml-2" />
          </a>
        </div>
        
        <div className="border-t border-slate-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-400 text-sm">
              © 2024 Evidah. All rights reserved.
            </p>
            
            <div className="flex items-center gap-6">
              <a 
                href="mailto:contact@evidah.com" 
                className="inline-flex items-center text-slate-400 hover:text-white transition-colors duration-200"
              >
                <Mail className="w-4 h-4 mr-2" />
                Contact Us
              </a>
              <a 
                href="https://evidah.com" 
                className="inline-flex items-center text-slate-400 hover:text-white transition-colors duration-200"
              >
                <Globe className="w-4 h-4 mr-2" />
                Main Site
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}