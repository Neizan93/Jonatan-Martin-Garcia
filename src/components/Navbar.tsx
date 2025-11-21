
import React, { useState, useEffect, useRef } from 'react';
import { Code2, Menu, X, Globe } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { useScrollTo } from '../hooks/useScrollTo';
import { Language } from '../data/types';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const { lang, setLang, t } = useLanguage();
  const scrollTo = useScrollTo();
  
  const scrollTimeout = useRef<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 50;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [scrolled]);

  useEffect(() => {
    const handleScrollSpy = () => {
      if (scrollTimeout.current) return;

      scrollTimeout.current = window.requestAnimationFrame(() => {
        const sections = ['about', 'experience', 'skills', 'certifications', 'testimonials', 'contact'];
        const viewportHeight = window.innerHeight;
        
        let maxVisibleHeight = 0;
        let currentActive = '';

        sections.forEach(id => {
          const element = document.getElementById(id);
          if (element) {
            const rect = element.getBoundingClientRect();
            const visibleTop = Math.max(0, rect.top);
            const visibleBottom = Math.min(viewportHeight, rect.bottom);
            const visibleHeight = Math.max(0, visibleBottom - visibleTop);

            if (visibleHeight > 0) {
              if (visibleHeight > maxVisibleHeight) {
                maxVisibleHeight = visibleHeight;
                currentActive = id;
              }
            }
          }
        });

        if (currentActive && currentActive !== activeSection) {
          setActiveSection(currentActive);
        }
        
        scrollTimeout.current = null;
      });
    };

    window.addEventListener('scroll', handleScrollSpy);
    handleScrollSpy();

    return () => {
      window.removeEventListener('scroll', handleScrollSpy);
      if (scrollTimeout.current) cancelAnimationFrame(scrollTimeout.current);
    };
  }, [activeSection]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  const navLinks = [
    { name: t.nav.about, id: 'about' },
    { name: t.nav.experience, id: 'experience' },
    { name: t.nav.skills, id: 'skills' },
    { name: t.nav.certifications, id: 'certifications' },
    { name: t.nav.testimonials, id: 'testimonials' },
  ];

  const handleNavClick = (id: string) => {
    scrollTo(id);
    setIsOpen(false);
  };

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${scrolled ? 'bg-slate-900/95 backdrop-blur-md border-slate-800 py-3 sm:py-4' : 'bg-transparent border-transparent py-4 sm:py-6'}`} role="navigation">
        <div className="container mx-auto px-4 max-w-7xl flex justify-between items-center">
          {/* Logo - Adaptive Text Size */}
          <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="text-lg sm:text-2xl font-bold text-white tracking-tighter flex items-center gap-1.5 sm:gap-2 z-50 focus:outline-none focus:ring-2 focus:ring-primary-500 rounded p-1 relative">
            <Code2 className="w-5 h-5 sm:w-6 sm:h-6 text-primary-500" />
            <span>jonatan<span className="text-primary-500">.dev</span></span>
          </button>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-6 lg:gap-8">
            {navLinks.map(link => (
              <button 
                key={link.name} 
                onClick={() => handleNavClick(link.id)}
                className={`text-sm font-medium transition-colors focus:outline-none focus:underline ${
                  activeSection === link.id ? 'text-primary-500' : 'text-slate-400 hover:text-white'
                }`}
              >
                {link.name}
              </button>
            ))}
            
            {/* Language Switcher - Desktop */}
            <div className="flex items-center gap-2 border-l border-slate-700 pl-6" aria-label="Language switcher">
              <Globe size={16} className="text-slate-500" aria-hidden="true" />
              {(['es', 'ca', 'en'] as Language[]).map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  className={`text-xs font-bold uppercase transition-colors focus:outline-none focus:ring-1 focus:ring-primary-500 rounded px-1 ${lang === l ? 'text-primary-500' : 'text-slate-500 hover:text-slate-300'}`}
                  aria-label={`Change language to ${l}`}
                >
                  {l}
                </button>
              ))}
            </div>

            <button 
              onClick={() => handleNavClick('contact')}
              className="px-5 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-full text-sm font-semibold transition-all hover:shadow-[0_0_20px_-5px_rgba(14,165,233,0.5)] focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-slate-900"
            >
              {t.nav.contact}
            </button>
          </div>

          {/* Mobile Menu Controls */}
          <div className="flex lg:hidden items-center gap-3 z-50">
            {/* Language Switcher - Visible on mobile only if enough space (sm+), otherwise moves to menu */}
            <div className="hidden sm:flex items-center gap-1 mr-1">
              {(['es', 'ca', 'en'] as Language[]).map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  className={`text-[10px] font-bold uppercase px-1.5 py-1 ${lang === l ? 'text-primary-500' : 'text-slate-500'}`}
                  aria-label={`Switch to ${l}`}
                >
                  {l}
                </button>
              ))}
            </div>
            
            <button 
              className="text-white p-1 focus:outline-none focus:ring-2 focus:ring-primary-500 rounded relative"
              onClick={() => setIsOpen(!isOpen)}
              aria-expanded={isOpen}
              aria-label="Toggle navigation menu"
              aria-controls="mobile-menu"
            >
              {isOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div id="mobile-menu" className="fixed inset-0 bg-slate-900 z-[100] flex flex-col items-center justify-center lg:hidden animate-in fade-in duration-200">
          {/* Explicit Close Button */}
          <button
            onClick={() => setIsOpen(false)}
            className="absolute top-6 right-6 z-[101] p-2 text-white bg-white/10 rounded-full hover:bg-white/20 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500"
            aria-label="Close menu"
          >
            <X size={32} />
          </button>
          
          <div className="flex flex-col gap-6 text-center px-6 w-full overflow-y-auto max-h-screen py-20">
            {navLinks.map(link => (
              <button 
                key={link.name} 
                onClick={() => handleNavClick(link.id)}
                className={`text-xl sm:text-2xl font-bold focus:outline-none focus:text-primary-400 transition-colors ${
                  activeSection === link.id ? 'text-primary-500' : 'text-slate-300 hover:text-white'
                }`}
              >
                {link.name}
              </button>
            ))}

             {/* Language Switcher - Ultra Small Screens (<sm) */}
             <div className="flex sm:hidden justify-center gap-4 mt-4 border-t border-slate-800 pt-6">
              {(['es', 'ca', 'en'] as Language[]).map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  className={`text-sm font-bold uppercase px-3 py-2 rounded ${lang === l ? 'bg-primary-900/50 text-primary-400' : 'text-slate-500'}`}
                  aria-label={`Switch to ${l}`}
                >
                  {l}
                </button>
              ))}
            </div>

            <button 
              onClick={() => handleNavClick('contact')}
              className="px-8 py-4 bg-primary-600 text-center text-white rounded-xl font-bold mt-4 text-xl shadow-lg shadow-primary-500/30 mx-auto w-full max-w-xs active:scale-95 transition-transform focus:outline-none focus:ring-2 focus:ring-white"
            >
              {t.nav.contact}
            </button>
          </div>
        </div>
      )}
    </>
  );
};
