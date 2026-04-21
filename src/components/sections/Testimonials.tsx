"use client";
import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { Star, Quote } from 'lucide-react';

export default function Testimonials() {
  const { t } = useLanguage();

  return (
    <section className="py-20 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">{t.testimonials.title}</h2>
          <div className="w-24 h-1.5 bg-accent mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {t.testimonials.list.map((testimonial, index) => (
            <div key={index} className="bg-white p-8 rounded-2xl shadow-md relative border border-gray-100 pb-10">
              <Quote className="absolute top-6 right-6 text-gray-100 scale-150 -z-0" size={48} />
              
              <div className="flex gap-1 mb-6 relative z-10">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="text-yellow-400 fill-current" size={18} />
                ))}
              </div>
              
              <p className="text-gray-700 italic mb-8 relative z-10 h-32 overflow-y-auto">
                "{testimonial.review}"
              </p>
              
              <div className="flex items-center gap-4 relative z-10 bottom-0">
                <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center font-bold text-lg">
                  {testimonial.name[0]}
                </div>
                <div>
                  <h4 className="font-bold text-foreground text-sm">{testimonial.name}</h4>
                  <span className="text-accent text-xs font-semibold">{testimonial.status}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
