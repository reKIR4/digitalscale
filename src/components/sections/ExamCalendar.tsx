"use client";
import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { CalendarDays } from 'lucide-react';

export default function ExamCalendar() {
  const { t } = useLanguage();

  const events = [
    { name: t.calendar.cc, dates: "Mars - Mai 2025", type: "primary" },
    { name: t.calendar.regional, dates: "Juin 2025", type: "accent" },
    { name: t.calendar.national, dates: "Juin 2025", type: "primary" },
  ];

  return (
    <section className="py-20 bg-blue-50/30">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4 mb-10 border-b border-gray-200 pb-6">
          <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center text-white">
            <CalendarDays size={28} />
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-primary">{t.calendar.title}</h2>
        </div>

        <div className="space-y-6">
          {events.map((event, idx) => (
            <div key={idx} className="flex flex-col md:flex-row items-center justify-between bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="flex items-center gap-4 mb-4 md:mb-0 w-full md:w-auto">
                <div className={`w-3 h-16 rounded-full ${event.type === 'primary' ? 'bg-primary' : 'bg-accent'}`}></div>
                <h3 className="text-lg font-bold text-foreground">{event.name}</h3>
              </div>
              <div className="flex items-center gap-3 w-full md:w-auto justify-start md:justify-end">
                <span className={`px-4 py-2 rounded-lg font-semibold ${event.type === 'primary' ? 'bg-primary/10 text-primary' : 'bg-accent/10 text-accent'}`}>
                  {event.dates}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
