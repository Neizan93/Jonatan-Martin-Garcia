
import React from 'react';
import { LanguageProvider } from './hooks/useLanguage';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
const About = React.lazy(() => import('./components/About').then(module => ({ default: module.About })));
const Experience = React.lazy(() => import('./components/Experience').then(module => ({ default: module.Experience })));
const Skills = React.lazy(() => import('./components/Skills').then(module => ({ default: module.Skills })));
const Certifications = React.lazy(() => import('./components/ui/Certifications').then(module => ({ default: module.Certifications })));
const Testimonials = React.lazy(() => import('./components/Testimonials').then(module => ({ default: module.Testimonials })));
const Contact = React.lazy(() => import('./components/Contact').then(module => ({ default: module.Contact })));

const LoadingFallback = () => (
  <div className="py-20 flex justify-center items-center">
    <div className="w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
  </div>
);

const AppContent = () => {
  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 selection:bg-primary-500 selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <React.Suspense fallback={<LoadingFallback />}>
          <About />
          <Experience />
          <Skills />
          <Certifications />
          <Testimonials />
        </React.Suspense>
      </main>
      <React.Suspense fallback={<LoadingFallback />}>
        <Contact />
      </React.Suspense>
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
