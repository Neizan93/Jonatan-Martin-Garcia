
import React, { useState } from 'react';
import { Quote } from 'lucide-react';
import { TESTIMONIALS } from '../../data/constants';
import { useLanguage } from '../../hooks/useLanguage';

export const TestimonialCard: React.FC<{ item: typeof TESTIMONIALS[0] }> = React.memo(({ item }) => {
  const { lang, t } = useLanguage();
  const [isExpanded, setIsExpanded] = useState(false);
  const MAX_CHARS = 180;
  const text = item.text[lang];
  const isLong = text.length > MAX_CHARS;

  return (
    <div className="bg-slate-800/40 p-4 sm:p-6 rounded-2xl border border-slate-700/50 hover:border-primary-500/30 transition-all duration-300 hover:shadow-lg hover:shadow-primary-500/10 backdrop-blur-md hover:bg-slate-800/60 flex flex-col h-full hover:-translate-y-1">
      <div className="mb-4 text-primary-500 flex justify-between items-start">
        <Quote size={24} className="rotate-180 opacity-50" />
        <span className="text-xs text-slate-600 font-mono">{item.date}</span>
      </div>

      <div className="flex-grow mb-4 relative">
        <div
          className={`text-slate-300 text-sm leading-relaxed italic transition-all break-words ${isExpanded
              ? 'max-h-[300px] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-slate-600 scrollbar-track-transparent'
              : 'line-clamp-4'
            }`}
        >
          "{text}"
        </div>
        {isLong && (
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-primary-400 text-xs mt-2 hover:text-primary-300 font-medium focus:outline-none focus:underline flex items-center gap-1"
            aria-expanded={isExpanded}
          >
            {isExpanded ? t.testimonials.readLess : t.testimonials.readMore}
          </button>
        )}
      </div>

      <div className="flex items-center gap-3 mt-auto pt-4 border-t border-slate-800/50">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-slate-700 to-slate-600 flex items-center justify-center text-white font-bold text-lg shrink-0 select-none">
          {item.name.charAt(0)}
        </div>
        <div className="min-w-0">
          <div className="text-slate-100 font-semibold text-sm truncate" title={item.name}>{item.name}</div>
          <div className="text-primary-400 text-xs truncate" title={item.role}>{item.role}</div>
          <div className="text-slate-500 text-xs truncate" title={item.company}>{item.company}</div>
        </div>
      </div>
    </div>
  );
});
