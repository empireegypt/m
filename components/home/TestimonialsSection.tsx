'use client';

import { useEffect, useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { supabase } from '@/lib/supabase';
import { Testimonial } from '@/lib/types';
import { Star, Quote } from 'lucide-react';

export default function TestimonialsSection() {
  const { lang, t } = useLanguage();
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    supabase
      .from('testimonials')
      .select('*')
      .eq('is_active', true)
      .order('sort_order')
      .then(({ data }) => { if (data) setTestimonials(data); });
  }, []);

  if (!testimonials.length) return null;

  return (
    <section className="section-padding bg-[#0F172A] text-white" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`mb-12 ${lang === 'ar' ? 'text-right' : 'text-center'}`}>
          <span className="inline-block text-[#06B6D4] font-semibold text-sm uppercase tracking-widest mb-3">
            {lang === 'ar' ? 'آراء العملاء' : 'Client Reviews'}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            {t('testimonials.title')}
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            {t('testimonials.subtitle')}
          </p>
        </div>

        {/* Featured testimonial */}
        <div className="max-w-4xl mx-auto mb-12">
          <div className="relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 md:p-12">
            <Quote className="absolute top-6 left-8 w-10 h-10 text-[#06B6D4]/30" />

            <div className="flex mb-4 gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`w-5 h-5 ${i < testimonials[active].rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-600'}`}
                />
              ))}
            </div>

            <p className="text-white/90 text-lg md:text-xl leading-relaxed mb-8 italic">
              "{lang === 'ar' ? testimonials[active].content_ar : testimonials[active].content_en}"
            </p>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#1E40AF] to-[#06B6D4] flex items-center justify-center font-bold text-white text-lg">
                {testimonials[active].customer_name.charAt(0)}
              </div>
              <div>
                <div className="font-bold text-white">{testimonials[active].customer_name}</div>
                <div className="text-sm text-gray-400">
                  {testimonials[active].customer_title}
                  {testimonials[active].company_name && ` · ${testimonials[active].company_name}`}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Selector */}
        <div className="flex flex-wrap gap-4 justify-center">
          {testimonials.map((t, i) => (
            <button
              key={t.id}
              onClick={() => setActive(i)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl border transition-all duration-200 ${
                i === active
                  ? 'bg-white/10 border-[#06B6D4] text-white'
                  : 'bg-transparent border-white/10 text-gray-400 hover:border-white/30 hover:text-white'
              }`}
            >
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#1E40AF] to-[#06B6D4] flex items-center justify-center text-white font-bold text-sm">
                {t.customer_name.charAt(0)}
              </div>
              <div className={`text-left ${lang === 'ar' ? 'text-right' : ''}`}>
                <div className="text-sm font-semibold">{t.customer_name}</div>
                <div className="text-xs opacity-60">{t.company_name}</div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
