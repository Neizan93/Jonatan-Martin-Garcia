
import React, { useState, useEffect } from 'react';
import { Briefcase, Linkedin, ChevronDown } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { useScrollTo } from '../hooks/useScrollTo';
import { PROFILE, SOCIALS } from '../data/constants';
import { RecruiterFilterModal } from './ui/RecruiterFilterModal';
import { motion } from 'framer-motion';

export const Hero = () => {
  const { lang, t } = useLanguage();
  const scrollTo = useScrollTo();
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isVerified, setIsVerified] = useState(false);

  useEffect(() => {
    const checkVerification = () => {
      const verified = localStorage.getItem('job_opportunity_verified') === 'true';
      setIsVerified(verified);
    };

    // Check on mount
    checkVerification();

    // Listen for custom event
    window.addEventListener('job-verified', checkVerification);
    return () => window.removeEventListener('job-verified', checkVerification);
  }, []);

  const handleLinkedInClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (isVerified) {
      window.open(SOCIALS[0].url, '_blank');
    } else {
      setIsFilterOpen(true);
    }
  };

  const handleSuccess = () => {
    window.open(SOCIALS[0].url, '_blank');
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      <RecruiterFilterModal
        isOpen={isFilterOpen}
        onClose={() => setIsFilterOpen(false)}
        onSuccess={handleSuccess}
      />

      {/* Background Effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary-600/20 rounded-full blur-[128px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[128px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
          {isVerified && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800/50 border border-slate-700 text-primary-400 text-xs font-medium mb-8"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-500"></span>
              </span>
              {t.hero.badge}
            </motion.div>
          )}

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold text-white tracking-tight mb-6 leading-tight break-words"
          >
            Jonatan Martín
            <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary-400 via-purple-400 to-primary-400 bg-300% animate-gradient text-3xl sm:text-4xl md:text-6xl lg:text-7xl">
              {PROFILE.title[lang]}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-base sm:text-lg md:text-xl text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            {PROFILE.headline[lang]}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <button onClick={() => scrollTo('experience')} className="w-full sm:w-auto px-8 py-4 bg-white text-slate-900 rounded-full font-bold hover:bg-slate-200 transition-colors flex items-center justify-center gap-2">
              {t.hero.viewWork} <Briefcase size={18} />
            </button>
            <a
              href={SOCIALS[0].url}
              onClick={handleLinkedInClick}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 bg-slate-800 text-white rounded-full font-bold hover:bg-slate-700 border border-slate-700 transition-colors flex items-center justify-center gap-2"
            >
              <Linkedin size={18} /> LinkedIn
            </a>
          </motion.div>
        </div>
      </div>

      {/* Wrapper needed to avoid transform conflict between centering and bounce animation */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20">
        <button
          onClick={() => scrollTo('about')}
          className="animate-bounce-slow text-slate-500 hover:text-primary-400 transition-colors cursor-pointer p-2 focus:outline-none"
          aria-label="Scroll to About section"
        >
          <ChevronDown size={32} />
        </button>
      </div>
    </section>
  );
};
