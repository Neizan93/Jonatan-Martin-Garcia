
import React, { useState, useMemo } from 'react';
import { Users, Star, Briefcase, School } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { SectionHeader } from './ui/SectionHeader';
import { TestimonialCard } from './ui/TestimonialCard';
import { ScrollReveal } from './ui/ScrollReveal';
import { TESTIMONIALS } from '../data/constants';
import { TestimonialCategory } from '../data/types';
import { ChevronDown } from 'lucide-react';

export const Testimonials = () => {
  const [visibleCount, setVisibleCount] = useState(6);
  const [filter, setFilter] = useState<TestimonialCategory | 'all' | 'academic'>('all');
  const { t } = useLanguage();

  const filteredTestimonials = useMemo(() => {
    if (filter === 'all') return TESTIMONIALS;
    if (filter === 'academic') {
      // Group teacher, classmate, and student under 'academic'
      return TESTIMONIALS.filter(item => item.category === 'teacher' || item.category === 'classmate' || item.category === 'student');
    }
    return TESTIMONIALS.filter(item => item.category === filter);
  }, [filter]);

  const handleFilterChange = (newFilter: TestimonialCategory | 'all' | 'academic') => {
    setFilter(newFilter);
    setVisibleCount(6);
  };

  const filters = [
    { id: 'all', label: t.testimonials.filters.all, icon: Users },
    { id: 'manager', label: t.testimonials.filters.manager, icon: Star },
    { id: 'colleague', label: t.testimonials.filters.colleague, icon: Briefcase },
    { id: 'academic', label: t.testimonials.filters.academic, icon: School },
  ] as const;

  return (
    <section id="testimonials" className="py-20 bg-slate-900">
      <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
        <ScrollReveal variant="fade-up" width="100%">
          <SectionHeader title={t.testimonials.title} subtitle />
        </ScrollReveal>

        {/* Filter Tabs */}
        <ScrollReveal variant="fade-up" delay={0.1} width="100%">
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {filters.map(f => {
              const Icon = f.icon;
              const isActive = filter === f.id;
              return (
                <button
                  key={f.id}
                  onClick={() => handleFilterChange(f.id as TestimonialCategory | 'all' | 'academic')}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${isActive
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
        </ScrollReveal>

        <div className="mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            {filteredTestimonials.slice(0, visibleCount).map((testimonial, index) => (
              <ScrollReveal key={testimonial.id} variant="fade-up" delay={index * 0.1} width="100%">
                <TestimonialCard item={testimonial} />
              </ScrollReveal>
            ))}
          </div>

          {filteredTestimonials.length === 0 && (
            <div className="text-center text-slate-500 py-10">
              {t.testimonials.empty}
            </div>
          )}

          {visibleCount < filteredTestimonials.length && (
            <div className="text-center">
              <ScrollReveal variant="fade-up" delay={0.2} className="inline-block">
                <button
                  onClick={() => setVisibleCount(prev => prev + 6)}
                  className="px-6 py-3 bg-slate-800 text-white rounded-full font-medium hover:bg-primary-600 transition-all flex items-center gap-2 mx-auto border border-slate-700"
                >
                  {t.testimonials.showMore} <ChevronDown size={16} />
                </button>
              </ScrollReveal>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
