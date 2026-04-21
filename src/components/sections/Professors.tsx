"use client";
import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { GraduationCap } from 'lucide-react';

export default function Professors() {
  const { t } = useLanguage();

  return (
    <section id="professeurs" className="py-20 bg-gray-50 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">{t.professors.title}</h2>
          <div className="w-24 h-1.5 bg-accent mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {t.professors.list.map((prof, index) => (
            <div key={index} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
              {/* Header Profile Area */}
              <div className="bg-primary pt-10 pb-12 px-6 flex flex-col items-center relative text-center">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-bl-full"></div>
                <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-md mb-4 border-4 border-primary z-10 -bottom-12 absolute">
                  <span className="text-3xl font-bold text-primary">
                    {prof.name.split(' ')[1]?.[0] || 'P'}
                    {prof.name.split(' ')[2]?.[0] || ''}
                  </span>
                </div>
              </div>
              
              <div className="pt-16 pb-8 px-6 text-center">
                <h3 className="text-xl font-bold text-foreground mb-1">{prof.name}</h3>
                <div className="flex items-center justify-center gap-2 text-accent font-semibold mb-4">
                  <GraduationCap size={18} />
                  <span>{prof.subject}</span>
                </div>
                <div className="inline-block bg-gray-100 text-gray-600 text-sm font-medium px-3 py-1 rounded-full mb-4">
                  {prof.exp}
                </div>
                <p className="text-gray-600 italic leading-relaxed">
                  "{prof.bio}"
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
