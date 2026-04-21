"use client";
import React from 'react';
import { useLanguage } from '@/context/LanguageContext';

export default function LevelsAndSubjects() {
  const { t } = useLanguage();

  return (
    <section id="niveaux" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">{t.levels.title}</h2>
          <div className="w-24 h-1.5 bg-accent mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* 1ere Bac */}
          <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100 hover:shadow-xl transition-shadow duration-300 relative group">
            <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-bl-full rounded-tr-2xl -z-0 group-hover:bg-primary/10 transition-colors"></div>
            <h3 className="text-2xl font-bold text-foreground mb-6 pb-4 border-b border-gray-200 relative z-10">
              {t.levels.bac1}
            </h3>
            <div className="flex flex-wrap gap-2 relative z-10">
              {['math', 'pc', 'svt', 'fr', 'philo', 'eng'].map((key) => (
                <span key={key} className="px-4 py-2 bg-white text-primary border border-primary/20 rounded-full text-sm font-medium shadow-sm">
                  {t.levels.subjects[key as keyof typeof t.levels.subjects]}
                </span>
              ))}
            </div>
          </div>

          {/* 2eme Bac */}
          <div className="bg-primary rounded-2xl p-8 shadow-lg relative group overflow-hidden transform md:-translate-y-2">
            <div className="absolute top-4 rtl:left-4 ltr:right-4 rtl:right-auto bg-accent text-white text-xs font-bold px-3 py-1 rounded-full shadow-md z-10">
              {t.levels.bac2Badge}
            </div>
            <h3 className="text-2xl font-bold text-white mb-6 pb-4 border-b border-white/20 relative z-10">
              {t.levels.bac2}
            </h3>
            <div className="flex flex-wrap gap-2 relative z-10">
              {['math', 'pc', 'svt', 'fr', 'philo', 'eng'].map((key) => (
                <span key={key} className="px-4 py-2 bg-white/10 text-white backdrop-blur-sm border border-white/20 rounded-full text-sm font-medium">
                  {t.levels.subjects[key as keyof typeof t.levels.subjects]}
                </span>
              ))}
            </div>
            <div className="absolute bottom-0 right-0 w-32 h-32 bg-white/5 rounded-tl-full rounded-br-2xl -z-0"></div>
          </div>

          {/* Superieur */}
          <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100 hover:shadow-xl transition-shadow duration-300 relative group">
             <div className="absolute top-0 left-0 w-24 h-24 bg-accent/5 rounded-br-full rounded-tl-2xl -z-0 group-hover:bg-accent/10 transition-colors"></div>
            <div className="inline-block bg-primary/10 text-primary text-xs font-bold px-3 py-1 rounded-full mb-4 relative z-10">
              {t.levels.supBadge}
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-6 pb-4 border-b border-gray-200 relative z-10">
              {t.levels.sup}
            </h3>
            <div className="flex flex-wrap gap-2 relative z-10">
              {['analyse', 'algebre', 'pc', 'eco', 'droit'].map((key) => (
                <span key={key} className="px-4 py-2 bg-white text-accent border border-accent/20 rounded-full text-sm font-medium shadow-sm">
                  {t.levels.subjects[key as keyof typeof t.levels.subjects]}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
