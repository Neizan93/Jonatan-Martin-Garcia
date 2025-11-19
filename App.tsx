
import React from 'react';
import { LanguageProvider } from './hooks/useLanguage';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Experience } from './components/Experience';
import { Skills } from './components/Skills';
import { Certifications } from './components/ui/Certifications';
import { Testimonials } from './components/Testimonials';
import { Contact } from './components/Contact';

const AppContent = () => {
  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 selection:bg-primary-500 selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Certifications />
        <Testimonials />
      </main>
      <Contact />
    </div>
  );
};

function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}

export default App;
