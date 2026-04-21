"use client";
import React, { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { BookOpen, Menu, X, Globe } from 'lucide-react';

export default function Navbar() {
  const { t, language, setLanguage, dir } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);

  const toggleLanguage = () => {
    setLanguage(language === 'fr' ? 'ar' : 'fr');
  };

  const navLinks = [
    { name: t.nav.niveaux, href: '#niveaux' },
    { name: t.nav.matieres, href: '#niveaux' },
    { name: t.nav.professeurs, href: '#professeurs' },
    { name: t.nav.tarifs, href: '#tarifs' },
    { name: t.nav.contact, href: '#contact' },
  ];

  return (
    <nav className="fixed w-full z-50 top-0 left-0 bg-white/95 backdrop-blur-md shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo(0,0)}>
            <div className="w-10 h-10 bg-primary text-white rounded-lg flex items-center justify-center">
              <BookOpen size={24} />
            </div>
            <span className="font-bold text-xl text-primary">Soutien<span className="text-accent">Maroc</span></span>
          </div>

          <div className="hidden lg:flex items-center space-x-8 rtl:space-x-reverse">
            {navLinks.map((link, index) => (
              <a key={index} href={link.href} className="text-foreground font-medium hover:text-accent transition-colors">
                {link.name}
              </a>
            ))}
            <div className="flex items-center gap-5 border-s-2 rtl:border-s-0 rtl:border-r-2 border-primary/10 ps-5 rtl:ps-0 rtl:pr-5">
              <button 
                onClick={toggleLanguage} 
                className="flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-md hover:bg-gray-100 text-primary font-medium transition-colors"
                aria-label="Toggle Language"
              >
                <Globe size={18} />
                <span className="uppercase text-sm">{language === 'fr' ? 'ar' : 'fr'}</span>
              </button>
              <a href="#contact" className="bg-accent text-white px-6 py-2.5 rounded-full font-semibold hover:bg-[#E07A15] transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5">
                {t.nav.cta}
              </a>
            </div>
          </div>

          <div className="lg:hidden flex items-center gap-4">
            <button 
              onClick={toggleLanguage} 
              className="flex items-center justify-center gap-1.5 px-2 py-1.5 rounded-md hover:bg-gray-100 text-primary font-medium"
            >
              <Globe size={20} />
              <span className="uppercase text-sm">{language === 'fr' ? 'ar' : 'fr'}</span>
            </button>
            <button onClick={() => setIsOpen(!isOpen)} className="text-foreground p-1">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 absolute w-full shadow-lg">
          <div className="px-4 pt-2 pb-6 space-y-1 sm:px-6">
            {navLinks.map((link, index) => (
              <a 
                key={index} 
                href={link.href} 
                className="block px-3 py-3 text-base font-medium text-foreground hover:text-accent hover:bg-orange-50 rounded-md transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <div className="mt-6">
              <a 
                href="#contact" 
                onClick={() => setIsOpen(false)}
                className="flex justify-center w-full bg-accent text-white px-6 py-3.5 rounded-lg font-semibold shadow-md"
              >
                {t.nav.cta}
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
