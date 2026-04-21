"use client";
import React from 'react';
import { useLanguage } from '@/context/LanguageContext';

export default function HowItWorks() {
  const { t } = useLanguage();

  const steps = [
    { num: "01", text: t.howItWorks.step1 },
    { num: "02", text: t.howItWorks.step2 },
    { num: "03", text: t.howItWorks.step3 },
    { num: "04", text: t.howItWorks.step4 },
  ];

  return (
    <section className="py-20 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">{t.howItWorks.title}</h2>
          <div className="w-24 h-1.5 bg-accent mx-auto rounded-full"></div>
        </div>

        <div className="relative">
          {/* Connector line for desktop */}
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-gray-200 -translate-y-1/2 z-0"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 relative z-10">
            {steps.map((step, index) => (
              <div key={index} className="flex flex-col items-center text-center group cursor-default">
                <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-lg border-4 border-[#F8FAFC] group-hover:border-accent transition-colors duration-300 mb-6 relative">
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-white font-bold text-xl group-hover:bg-accent transition-colors duration-300">
                    {step.num}
                  </div>
                  {/* Decorative dot */}
                  <div className="absolute -bottom-2 w-4 h-4 bg-accent rounded-full border-2 border-white scale-0 group-hover:scale-100 transition-transform duration-300"></div>
                </div>
                <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                  {step.text}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
