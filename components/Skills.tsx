
import React from 'react';
import { useLanguage } from '../hooks/useLanguage';
import { SectionHeader } from './ui/SectionHeader';
import { SKILLS } from '../data/constants';

// Memoized Skill Block Component to prevent unnecessary re-renders
const SkillBlock = React.memo(({ title, category, className }: { title: string, category: string, className?: string }) => {
    return (
        <div className={`bg-slate-800/30 p-6 rounded-2xl border border-slate-700/50 hover:border-primary-500/30 transition-all ${className}`}>
          <h3 className="text-lg font-semibold text-white mb-4 border-b border-slate-700 pb-2">{title}</h3>
          <div className="flex flex-wrap gap-2">
            {SKILLS.filter(s => s.category === category).map(skill => (
              <span key={skill.name} className="px-3 py-1.5 bg-slate-900 text-slate-300 rounded-md text-sm border border-slate-700 font-medium hover:border-primary-500/50 hover:text-white transition-colors cursor-default whitespace-normal text-center h-auto">
                {skill.name}
              </span>
            ))}
          </div>
        </div>
    );
});

export const Skills = () => {
  const { t } = useLanguage();

  return (
    <section id="skills" className="py-20 bg-slate-800/30 border-y border-slate-800">
      <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
        <SectionHeader title={t.skills.title} subtitle />
        
        {/* Layout: Frontend spans full width at top, others span 1 col below */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mx-auto">
          {/* Frontend - Main Feature (Span Full Width) */}
          <SkillBlock 
            title={t.skills.categories.frontend} 
            category="frontend" 
            className="md:col-span-3 bg-slate-800/60 border-primary-500/20 shadow-lg"
          />
          
          {/* Backend */}
          <SkillBlock 
            title={t.skills.categories.backend} 
            category="backend" 
          />
          
           {/* Tools */}
          <SkillBlock 
            title={t.skills.categories.tools} 
            category="tools" 
          />

           {/* Soft Skills */}
           <SkillBlock 
            title={t.skills.categories.soft} 
            category="soft"
          />
        </div>
      </div>
    </section>
  );
};
