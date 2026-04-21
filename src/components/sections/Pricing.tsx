"use client";
import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { Check } from 'lucide-react';

export default function Pricing() {
  const { t } = useLanguage();

  return (
    <section id="tarifs" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">{t.pricing.title}</h2>
          <div className="w-24 h-1.5 bg-accent mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 items-center">
          {t.pricing.plans.map((plan, index) => (
            <div 
              key={index} 
              className={`relative rounded-3xl p-8 lg:p-10 transition-all duration-300 ${
                plan.popular 
                  ? 'bg-primary text-white shadow-2xl scale-105 border-2 border-primary z-10' 
                  : 'bg-white text-foreground shadow-lg border border-gray-100 hover:shadow-xl'
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <span className="bg-accent text-white px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-wider shadow-md">
                    {t.pricing.popularBadge}
                  </span>
                </div>
              )}
              
              <div className="text-center mb-8 border-b border-gray-200 pb-8">
                <h3 className={`text-xl font-semibold mb-4 ${plan.popular ? 'text-white' : 'text-primary'}`}>
                  {plan.name}
                </h3>
                <div className="flex items-end justify-center gap-1">
                  <span className="text-4xl font-bold">{plan.price.split(' ')[0]}</span>
                  <span className={`text-xl font-bold ${plan.popular ? 'text-gray-300' : 'text-gray-600'}`}>
                    {plan.price.split(' ')[1]}
                  </span>
                  <span className={`text-sm mb-1 ${plan.popular ? 'text-gray-400' : 'text-gray-500'}`}>
                    {plan.unit}
                  </span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <Check className={`flex-shrink-0 mt-0.5 ${plan.popular ? 'text-accent' : 'text-primary'}`} size={20} />
                    <span className={plan.popular ? 'text-gray-200' : 'text-gray-600'}>{feature}</span>
                  </li>
                ))}
              </ul>

              <a 
                href="#contact" 
                className={`block w-full py-4 rounded-xl font-bold text-center transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5 ${
                  plan.popular 
                    ? 'bg-accent text-white hover:bg-[#E07A15]' 
                    : index === 2 
                      ? 'bg-primary text-white hover:bg-[#112444]' 
                      : 'bg-accent text-white hover:bg-[#E07A15]'
                }`}
              >
                {t.pricing.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
