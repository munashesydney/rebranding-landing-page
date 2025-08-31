import React from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { LogoTransition } from './components/LogoTransition';
import { ReasonSection } from './components/ReasonSection';
import { TimelineSection } from './components/TimelineSection';
import { Footer } from './components/Footer';
import { ThemeProvider } from './context/ThemeContext';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-purple-50">
      <Header />
      <main>
        <HeroSection />
        <LogoTransition />
        <ReasonSection />
        <TimelineSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;