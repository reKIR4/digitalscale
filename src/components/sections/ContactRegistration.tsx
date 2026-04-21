"use client";
import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { Send, Phone } from 'lucide-react';

export default function ContactRegistration() {
  const { t, dir } = useLanguage();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate submission
    alert('Formulaire envoyé avec succès ! / تم إرسال النموذج بنجاح!');
  };

  return (
    <section id="contact" className="py-20 bg-primary text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/3 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Information Section */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
              {t.contact.title}
            </h2>
            <div className="w-24 h-1.5 bg-accent rounded-full mb-10"></div>
            
            <p className="text-gray-300 text-lg mb-10">
              {t.faq.questions[4].a}
            </p>

            <a 
              href="https://wa.me/212600000000" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-green-500 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-green-600 transition-colors shadow-lg mb-12"
            >
              <Phone size={24} />
              {t.contact.whatsapp}
            </a>
          </div>

          {/* Form Section */}
          <div className="bg-white rounded-3xl p-8 md:p-10 shadow-2xl relative">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">{t.contact.form.name}</label>
                <input 
                  type="text" 
                  required
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all text-gray-900" 
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">{t.contact.form.level}</label>
                  <select 
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all text-gray-900 appearance-none"
                    dir={dir}
                  >
                    <option>{t.levels.bac1}</option>
                    <option>{t.levels.bac2}</option>
                    <option>{t.levels.sup}</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">{t.contact.form.subject}</label>
                  <select 
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all text-gray-900 appearance-none"
                    dir={dir}
                  >
                    <option>{t.levels.subjects.math}</option>
                    <option>{t.levels.subjects.pc}</option>
                    <option>{t.levels.subjects.svt}</option>
                    <option>{t.levels.subjects.fr}</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">{t.contact.form.whatsapp}</label>
                <input 
                  type="tel" 
                  required
                  dir="ltr"
                  placeholder="+212 6 XX XX XX XX"
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all text-gray-900 text-left" 
                />
              </div>

              <button 
                type="submit" 
                className="w-full flex items-center justify-center gap-2 bg-accent text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-[#E07A15] shadow-md transition-all mt-4 transform hover:-translate-y-0.5"
              >
                <Send size={20} />
                {t.contact.form.submit}
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
