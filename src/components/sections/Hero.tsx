"use client";
import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { Users, Trophy, Award, ArrowRight, ArrowLeft } from 'lucide-react';

export default function Hero() {
  const { t, dir } = useLanguage();

  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-gradient-to-b from-blue-50/50 to-white">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 w-96 h-96 bg-accent/10 rounded-full blur-3xl rounded-full" />
      <div className="absolute top-40 left-0 -translate-x-1/3 w-72 h-72 bg-primary/10 rounded-full blur-3xl rounded-full" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col items-center text-center">
        <span className="mb-6 inline-block py-1.5 px-4 rounded-full bg-primary/10 text-primary font-medium text-sm tracking-wide">
          #1 Centre de Soutien au Maroc
        </span>
        
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary max-w-4xl leading-tight mb-6">
          {t.hero.headline}
        </h1>
        
        <p className="text-lg md:text-xl text-gray-600 max-w-2xl mb-10 leading-relaxed">
          {t.hero.subtitle}
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 mb-16 w-full sm:w-auto">
          <a href="#contact" className="flex items-center justify-center gap-2 bg-accent text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-[#E07A15] transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1">
            {t.hero.ctaPrimary}
            {dir === 'rtl' ? <ArrowLeft size={20} /> : <ArrowRight size={20} />}
          </a>
          <a href="#niveaux" className="flex items-center justify-center gap-2 bg-transparent text-primary border-2 border-primary px-8 py-4 rounded-full font-semibold text-lg hover:bg-primary/5 transition-all">
            {t.hero.ctaSecondary}
          </a>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-12 pt-10 border-t border-gray-200 w-full max-w-4xl">
          <div className="flex flex-col items-center gap-2">
            <div className="w-12 h-12 rounded-full bg-accent/20 text-accent flex items-center justify-center mb-2">
              <Users size={24} />
            </div>
            <span className="font-bold text-xl text-foreground">500+</span>
            <span className="text-gray-500 font-medium">{t.hero.badges.students}</span>
          </div>
          
          <div className="flex flex-col items-center gap-2">
            <div className="w-12 h-12 rounded-full bg-primary/20 text-primary flex items-center justify-center mb-2">
              <Trophy size={24} />
            </div>
            <span className="font-bold text-xl text-foreground">94%</span>
            <span className="text-gray-500 font-medium">{t.hero.badges.success}</span>
          </div>
          
          <div className="flex flex-col items-center gap-2">
            <div className="w-12 h-12 rounded-full bg-accent/20 text-accent flex items-center justify-center mb-2">
              <Award size={24} />
            </div>
            <span className="font-bold text-xl text-foreground">15+</span>
            <span className="text-gray-500 font-medium">{t.hero.badges.teachers}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
