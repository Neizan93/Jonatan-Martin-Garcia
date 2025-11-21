
import React from 'react';

export const SectionHeader: React.FC<{ title: string; subtitle?: boolean }> = ({ title, subtitle }) => (
  <div className="mb-12 md:mb-20 text-center">
    <h2 className="text-3xl md:text-5xl font-bold text-slate-100 mb-4 tracking-tight">
      {title}
    </h2>
    {subtitle && (
      <div className="h-1 w-24 bg-primary-500 mx-auto rounded-full" />
    )}
  </div>
);
