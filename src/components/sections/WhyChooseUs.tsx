"use client";
import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { CheckCircle2, Users2, Clock, Target, BookOpen, ShieldCheck } from 'lucide-react';

export default function WhyChooseUs() {
  const { t } = useLanguage();

  const icons = [
    <CheckCircle2 key="1" size={32} className="text-accent" />,
    <Users2 key="2" size={32} className="text-accent" />,
    <Clock key="3" size={32} className="text-accent" />,
    <Target key="4" size={32} className="text-accent" />,
    <BookOpen key="5" size={32} className="text-accent" />,
    <ShieldCheck key="6" size={32} className="text-accent" />
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">{t.whyUs.title}</h2>
          <div className="w-24 h-1.5 bg-accent mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {t.whyUs.cards.map((desc, index) => (
            <div 
              key={index} 
              className="group p-8 rounded-2xl bg-gray-50 hover:bg-primary border border-gray-100 hover:border-primary transition-all duration-300 shadow-sm hover:shadow-xl"
            >
              <div className="w-16 h-16 bg-white rounded-xl shadow-md flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                {icons[index]}
              </div>
              <p className="text-lg font-semibold text-foreground group-hover:text-white transition-colors duration-300">
                {desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
