
import React, { useState, useMemo } from 'react';
import { Award, Calendar, BookOpen, ChevronDown, ChevronUp, Layers, Code2, Database, Globe, Layout } from 'lucide-react';
import { CERTIFICATIONS } from '../../data/constants';
import { useLanguage } from '../../hooks/useLanguage';
import { SectionHeader } from './SectionHeader';
import { CertificationCategory, Certification } from '../../data/types';

// Extract and memoize individual card for performance
const CertificationCard = React.memo(({ cert, issuedLabel }: { cert: Certification, issuedLabel: string }) => (
    <div className="bg-slate-800/40 p-6 rounded-xl border border-slate-700/50 hover:border-primary-500/30 hover:bg-slate-800/60 transition-all duration-300 group flex flex-col h-full animate-fade-in-up">
        <div className="flex justify-between items-start mb-4">
        <div className="p-3 bg-slate-900 rounded-lg text-primary-400 group-hover:text-primary-300 transition-colors">
            {(cert.issuer.includes("Udemy") || cert.issuer.includes("Sololearn")) ? <BookOpen size={24} /> : <Award size={24} />}
        </div>
        <span className="text-xs font-mono text-slate-500 bg-slate-900/50 px-2 py-1 rounded border border-slate-800 truncate max-w-[50%]" title={cert.issuer}>
            {cert.issuer}
        </span>
        </div>
        
        <h3 className="text-white font-semibold text-sm md:text-base mb-3 leading-tight flex-grow group-hover:text-primary-400 transition-colors line-clamp-3" title={cert.name}>
        {cert.name}
        </h3>
        
        <div className="mt-auto pt-4 border-t border-slate-700/50">
        <div className="flex items-center text-xs text-slate-400 mb-2">
            <Calendar size={12} className="mr-1.5" />
            {issuedLabel}: {cert.date}
        </div>
        {cert.skills && (
            <div className="flex flex-wrap gap-1.5 mt-3">
            {cert.skills.slice(0, 3).map(skill => (
                <span key={skill} className="text-[10px] px-2 py-0.5 rounded-full bg-primary-900/20 text-primary-300 border border-primary-500/20 whitespace-normal text-center h-auto">
                {skill}
                </span>
            ))}
            {cert.skills.length > 3 && (
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-800 text-slate-500 border border-slate-700">
                +{cert.skills.length - 3}
            </span>
            )}
            </div>
        )}
        </div>
    </div>
));

export const Certifications = () => {
  const { t } = useLanguage();
  const [visibleCount, setVisibleCount] = useState(8);
  const [filter, setFilter] = useState<CertificationCategory | 'all'>('all');

  const filteredCertifications = useMemo(() => {
    if (filter === 'all') return CERTIFICATIONS;
    return CERTIFICATIONS.filter(cert => cert.category === filter);
  }, [filter]);

  const handleFilterChange = (newFilter: CertificationCategory | 'all') => {
    setFilter(newFilter);
    setVisibleCount(8);
  };

  const isExpanded = visibleCount >= filteredCertifications.length;

  const toggleVisibility = () => {
    if (isExpanded) {
      setVisibleCount(8);
      const el = document.getElementById('certifications');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else {
      setVisibleCount(prev => Math.min(prev + 8, filteredCertifications.length));
    }
  };

  const filters = [
    { id: 'all', label: t.certifications.filters.all, icon: Layers },
    { id: 'angular', label: t.certifications.filters.angular, icon: Code2 },
    { id: 'react', label: t.certifications.filters.react, icon: Code2 },
    { id: 'web', label: t.certifications.filters.web, icon: Layout },
    { id: 'backend', label: t.certifications.filters.backend, icon: Database },
    { id: 'language', label: t.certifications.filters.language, icon: Globe },
  ] as const;

  return (
    <section id="certifications" className="py-20 bg-slate-900/50 border-t border-slate-800">
      <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
        <SectionHeader title={t.certifications.title} subtitle />
        
        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12" role="tablist">
          {filters.map(f => {
            const Icon = f.icon;
            const isActive = filter === f.id;
            return (
              <button
                key={f.id}
                onClick={() => handleFilterChange(f.id as CertificationCategory | 'all')}
                role="tab"
                aria-selected={isActive}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                  isActive 
                    ? 'bg-primary-600 text-white shadow-lg shadow-primary-500/25' 
                    : 'bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white'
                }`}
              >
                <Icon size={14} />
                {f.label}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {filteredCertifications.slice(0, visibleCount).map((cert) => (
            <CertificationCard key={cert.id} cert={cert} issuedLabel={t.certifications.issued} />
          ))}
        </div>

        {filteredCertifications.length === 0 && (
          <div className="text-center text-slate-500 py-10">
            {t.certifications.empty}
          </div>
        )}

        {filteredCertifications.length > 8 && (
          <div className="text-center">
            <button 
              onClick={toggleVisibility}
              className="px-6 py-3 h-auto bg-slate-800 text-white rounded-full font-medium hover:bg-primary-600 transition-all flex items-center gap-2 mx-auto border border-slate-700 shadow-lg focus:outline-none focus:ring-2 focus:ring-primary-500 whitespace-normal text-center"
            >
              {isExpanded ? (
                <>
                  {t.certifications.showLess} <ChevronUp size={16} />
                </>
              ) : (
                <>
                  {t.certifications.showMore} <ChevronDown size={16} />
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
