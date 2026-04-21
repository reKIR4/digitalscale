"use client";
import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { BookOpen, MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-[#112444] text-white pt-16 pb-8 border-t-4 border-accent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-accent text-white rounded-lg flex items-center justify-center">
                <BookOpen size={24} />
              </div>
              <span className="font-bold text-2xl text-white">Soutien<span className="text-accent">Maroc</span></span>
            </div>
            <p className="text-gray-300 text-sm mb-6 leading-relaxed">
              {t.hero.subtitle}
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent transition-colors">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent transition-colors">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6 border-b-2 border-accent/50 pb-2 inline-block">Navigation</h3>
            <ul className="space-y-3">
              <li><a href="#niveaux" className="text-gray-300 hover:text-accent transition-colors block py-1">{t.nav.niveaux}</a></li>
              <li><a href="#professeurs" className="text-gray-300 hover:text-accent transition-colors block py-1">{t.nav.professeurs}</a></li>
              <li><a href="#tarifs" className="text-gray-300 hover:text-accent transition-colors block py-1">{t.nav.tarifs}</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-lg font-semibold mb-6 border-b-2 border-accent/50 pb-2 inline-block">{t.nav.contact}</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="text-accent flex-shrink-0 mt-1" size={20} />
                <span className="text-gray-300">{t.contact.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-accent flex-shrink-0" size={20} />
                <span className="text-gray-300" dir="ltr">{t.contact.phone}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-accent flex-shrink-0" size={20} />
                <span className="text-gray-300">{"contact@centresoutien.ma"}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 text-center text-sm text-gray-400">
          {t.footer.rights}
        </div>
      </div>
    </footer>
  );
}
