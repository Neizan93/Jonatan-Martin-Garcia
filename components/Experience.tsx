
import React from 'react';
import { Download } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { SectionHeader } from './ui/SectionHeader';
import { ExperienceCard } from './ui/ExperienceCard';
import { EXPERIENCE } from '../data/constants';
import { CV_ES_BASE64 } from '../data/assets/cv-es';
import { CV_CA_BASE64 } from '../data/assets/cv-ca';
import { CV_EN_BASE64 } from '../data/assets/cv-en';

export const Experience = () => {
  const { lang, t } = useLanguage();

  // Map of language code to specific PDF base64 file
  const cvFile = {
    es: CV_ES_BASE64,
    ca: CV_CA_BASE64,
    en: CV_EN_BASE64
  }[lang] || CV_ES_BASE64;

  return (
    <section id="experience" className="py-20 bg-slate-900 relative">
      <div className="container mx-auto px-4 sm:px-6 relative z-10 max-w-7xl">
        <SectionHeader title={t.experience.title} subtitle />
        
        <div className="mx-auto">
          <div className="border-l-0 sm:border-l-2 border-slate-800/50 ml-0 sm:ml-4 md:ml-0 md:border-0 pl-0 sm:pl-4 md:pl-0">
             {EXPERIENCE.map((exp, index) => (
              <ExperienceCard key={exp.id} item={exp} index={index} />
            ))}
          </div>
        </div>
        
        <div className="mt-16 text-center">
           <a 
            href={cvFile}
            download={`CV_Jonatan_${lang.toUpperCase()}.pdf`}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-primary-600 text-white hover:bg-primary-700 transition-all text-sm font-bold shadow-lg shadow-primary-500/20 hover:shadow-primary-500/40 transform hover:-translate-y-1"
          >
            <Download size={20} /> 
            {t.experience.download} ({lang.toUpperCase()})
          </a>
        </div>
      </div>
    </section>
  );
};
