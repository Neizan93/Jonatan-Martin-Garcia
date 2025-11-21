
import React, { useState, useEffect } from 'react';
import { MapPin, GraduationCap, ZoomIn, X, Award, ChevronDown, ChevronUp } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { PROFILE, EDUCATION } from '../data/constants';
import { PROFILE_IMAGE_BASE64 } from '../data/assets/profile-image';
import { ScrollReveal } from './ui/ScrollReveal';

const GlobeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary-500"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
);

export const About = () => {
  const { lang, t } = useLanguage();
  const [isZoomed, setIsZoomed] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [showAllEducation, setShowAllEducation] = useState(false);
  const profileImage = PROFILE_IMAGE_BASE64;

  useEffect(() => {
    if (isZoomed) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsZoomed(false);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isZoomed]);

  const summaryText = PROFILE.summary[lang];
  // Reduced threshold since we are clamping tighter now
  const isLongText = summaryText.length > 250;
  const visibleEducation = showAllEducation ? EDUCATION : EDUCATION.slice(0, 2);

  return (
    <section id="about" className="py-20 bg-slate-900/50">
      {/* Zoom Overlay */}
      {isZoomed && (
        <div
          className="fixed inset-0 z-[60] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 cursor-zoom-out animate-in fade-in duration-300"
          onClick={() => setIsZoomed(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Profile Photo Zoom"
        >
          <img
            src={profileImage}
            alt={PROFILE.name}
            className="max-w-full max-h-[90vh] rounded-lg shadow-2xl"
          />
          <button
            className="absolute top-4 right-4 text-white p-2 hover:bg-white/20 rounded-full transition-colors"
            aria-label="Close zoom"
          >
            <X size={32} />
          </button>
        </div>
      )}

      <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
        <div className="flex flex-col md:flex-row gap-12 md:gap-16 items-center">
          {/* Image Area - Centered vertically now via items-center on parent */}
          <div className="w-full md:w-1/3 flex-shrink-0">
            <ScrollReveal variant="fade-in" delay={0.2}>
              <div
                className="relative group cursor-zoom-in max-w-sm md:max-w-full mx-auto"
                onClick={() => setIsZoomed(true)}
                role="button"
                aria-label="Zoom profile photo"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && setIsZoomed(true)}
              >
                <div className="absolute -inset-1 bg-gradient-to-br from-primary-500 to-purple-600 rounded-2xl blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
                <div className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden bg-slate-800 border border-slate-700 shadow-2xl">
                  <img
                    src={profileImage}
                    alt={PROFILE.name}
                    className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-all duration-500 group-hover:scale-105 transform"
                  />
                  <div className="absolute top-4 right-4 bg-black/50 p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                    <ZoomIn size={20} className="text-white" />
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-slate-900 via-slate-900/80 to-transparent p-6">
                    <div className="text-white font-bold text-xl">{PROFILE.name}</div>
                    <div className="text-primary-400 text-sm flex items-center gap-1">
                      <MapPin size={14} /> {PROFILE.location}
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Content Area */}
          <div className="w-full md:w-2/3 flex flex-col">
            <div className="mb-10">
              <ScrollReveal variant="fade-up" delay={0.3}>
                <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
                  <span className="w-12 h-1 bg-primary-500 rounded-full" />
                  {t.about.title}
                </h2>
              </ScrollReveal>
              <ScrollReveal variant="fade-up" delay={0.4}>
                <div className="relative">
                  {/* Changed from line-clamp-6 to line-clamp-3 for a shorter initial view */}
                  <p className={`text-slate-300 text-base sm:text-lg leading-relaxed transition-all duration-500 ${isExpanded ? '' : 'line-clamp-3'}`}>
                    {summaryText}
                  </p>
                  {isLongText && (
                    <button
                      onClick={() => setIsExpanded(!isExpanded)}
                      className="mt-4 text-primary-400 font-medium hover:text-primary-300 flex items-center gap-1 focus:outline-none focus:ring-2 focus:ring-primary-500 rounded px-2 py-1 -ml-2"
                    >
                      {isExpanded ? t.about.readLess : t.about.readMore}
                    </button>
                  )}
                </div>
              </ScrollReveal>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-auto">
              {/* Education: Takes 2 cols */}
              <div className="md:col-span-2">
                <ScrollReveal variant="fade-up" delay={0.5} width="100%" className="h-full">
                  <div className="p-4 sm:p-6 bg-slate-800/50 rounded-2xl border border-slate-700 hover:border-primary-500/30 transition-colors h-full">
                    <h3 className="text-white font-semibold mb-4 flex items-center gap-2 text-lg">
                      <GraduationCap size={20} className="text-primary-500" /> {t.about.education}
                    </h3>
                    <div className="space-y-6">
                      {visibleEducation.map(edu => (
                        <div key={edu.id} className="relative pl-4 border-l border-slate-700">
                          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
                            <div className="mb-1 sm:mb-0 pr-2">
                              <div className="text-slate-200 font-medium leading-tight mb-1 text-sm sm:text-base">{edu.degree[lang]}</div>
                              <div className="text-xs text-slate-500 uppercase tracking-wider">{edu.institution}</div>
                            </div>
                            {edu.grade && (
                              <div className="text-xs font-mono text-primary-400 bg-primary-900/20 rounded-md border border-primary-500/20 flex flex-row sm:flex-col items-baseline sm:items-center justify-center gap-2 sm:gap-0 px-3 sm:px-0 py-1 sm:py-0 self-start sm:self-center mt-2 sm:mt-0 sm:w-14 sm:h-14 shrink-0">
                                <span className="text-[10px] text-slate-500 uppercase tracking-wider">{t.about.grade}:</span>
                                <span className="font-bold">{edu.grade}</span>
                              </div>
                            )}
                          </div>
                          <div className="text-xs text-slate-500 mt-1">{edu.period}</div>
                          {edu.awards && (
                            <div className="mt-2 flex items-center gap-1.5 text-xs text-amber-400 font-medium">
                              <Award size={12} className="flex-shrink-0" /> {edu.awards[lang]}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                    {EDUCATION.length > 2 && (
                      <button
                        onClick={() => setShowAllEducation(!showAllEducation)}
                        className="mt-4 text-xs text-primary-400 font-medium hover:text-primary-300 flex items-center gap-1 focus:outline-none focus:underline"
                      >
                        {showAllEducation ? t.about.showLess : t.about.showMore}
                        {showAllEducation ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                      </button>
                    )}
                  </div>
                </ScrollReveal>
              </div>

              {/* Languages: Takes 1 col - Adjusted grid for responsiveness */}
              <div className="md:col-span-1">
                <ScrollReveal variant="fade-up" delay={0.6} width="100%" className="h-full">
                  <div className="p-4 sm:p-6 bg-slate-800/50 rounded-2xl border border-slate-700 hover:border-primary-500/30 transition-colors h-full">
                    <h3 className="text-white font-semibold mb-4 flex items-center gap-2 text-lg">
                      <GlobeIcon /> {t.about.languages}
                    </h3>
                    {/* Switch to single column on md to prevent overflow in the sidebar layout, 2 cols on small screens where it's full width */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-y-4 gap-x-4">
                      {PROFILE.languages.map((langItem, idx) => (
                        <div key={idx} className="w-full">
                          <div className="flex justify-between items-end mb-1">
                            <span className="text-slate-200 font-medium text-sm flex-shrink-0 pr-2" title={langItem.name[lang]}>
                              {langItem.name[lang]}
                            </span>
                            <span className="text-xs text-primary-400 whitespace-normal text-right" title={langItem.level[lang]}>
                              {langItem.level[lang]}
                            </span>
                          </div>
                          <div className="w-full bg-slate-900 rounded-full h-1.5 overflow-hidden border border-slate-800/50">
                            <div
                              className="bg-gradient-to-r from-primary-600 to-primary-400 h-1.5 rounded-full transition-all duration-1000 ease-out"
                              style={{ width: `${langItem.proficiency || 100}%` }}
                              role="progressbar"
                              aria-valuenow={langItem.proficiency || 100}
                              aria-valuemin={0}
                              aria-valuemax={100}
                              aria-label={`Proficiency in ${langItem.name[lang]}`}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </ScrollReveal>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
