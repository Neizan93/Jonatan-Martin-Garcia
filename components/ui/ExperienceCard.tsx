
import React from 'react';
import { Briefcase } from 'lucide-react';
import { EXPERIENCE } from '../../data/constants';
import { useLanguage } from '../../hooks/useLanguage';

export const ExperienceCard: React.FC<{ item: typeof EXPERIENCE[0]; index: number }> = React.memo(({ item, index }) => {
  const { lang } = useLanguage();
  
  return (
    <div className="relative pl-0 sm:pl-8 border-l-0 sm:border-l-2 border-slate-700 hover:border-primary-500 transition-colors duration-500 mb-12 last:mb-0 group/card">
      {/* Timeline Dot - Hidden on extra small screens */}
      <div className="hidden sm:block absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-slate-900 border-2 border-primary-500 z-10 group-hover/card:scale-125 transition-transform duration-300"></div>

      <div className="bg-slate-800/50 p-4 sm:p-6 rounded-2xl sm:rounded-r-2xl sm:rounded-bl-2xl border border-slate-700/50 hover:border-primary-500/50 transition-all duration-300 hover:shadow-[0_0_30px_-5px_rgba(14,165,233,0.15)] backdrop-blur-sm">
        
        {/* Main Company Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start mb-2 gap-2 border-b border-slate-700/50 pb-4">
          <div className="flex items-center gap-3 mb-2 sm:mb-0 w-full sm:w-auto">
            {/* Icon hidden on very small screens to save width */}
            <div className="hidden xs:flex w-12 h-12 rounded-lg bg-slate-800 items-center justify-center flex-shrink-0 border border-slate-700">
              <Briefcase size={24} className="text-primary-500" />
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="text-lg sm:text-xl font-bold text-white leading-tight break-words hyphens-auto">
                 {item.company}
              </h3>
              <div className="text-slate-300 font-medium text-sm mt-1 break-words">{item.role[lang]}</div>
            </div>
          </div>
          <span className="text-xs font-mono text-primary-400 bg-primary-900/20 px-2 py-1 rounded self-start whitespace-nowrap border border-primary-500/20 shrink-0">
            {item.period[lang]}
          </span>
        </div>
        
        <p className="text-slate-400 text-sm leading-relaxed my-4 break-words">
          {item.description[lang]}
        </p>

        {/* Nested Projects / Clients */}
        {item.projects && item.projects.length > 0 && (
          <div className="mt-6 grid gap-4">
            {item.projects.map((project) => (
              <div key={project.id} className="bg-slate-900/40 p-4 rounded-lg border border-slate-700/50 hover:border-primary-500/30 transition-colors">
                 <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-1 gap-1">
                    <h5 className="text-white font-bold text-sm flex items-center gap-2 break-words">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary-400 shrink-0"></span>
                      {project.name}
                    </h5>
                    <span className="text-xs text-slate-500 font-mono whitespace-nowrap">{project.period[lang]}</span>
                  </div>
                  <div className="text-primary-400 text-xs font-medium mb-2 break-words">{project.role[lang]}</div>
                  <p className="text-slate-400 text-xs leading-relaxed break-words">
                    {project.description[lang]}
                  </p>
              </div>
            ))}
          </div>
        )}

        {item.technologies && (
          <div className="flex flex-wrap gap-2 mt-6 pt-4 border-t border-slate-700/50">
            {item.technologies.map(tech => (
              <span key={tech} className="text-xs text-slate-400 px-2 py-1 bg-slate-900/50 rounded border border-slate-800 hover:border-primary-500 hover:text-primary-400 hover:bg-slate-800 transition-all cursor-default transform hover:-translate-y-0.5 whitespace-normal text-center h-auto">
                {tech}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
});
