'use client';

import { useEffect, useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { supabase } from '@/lib/supabase';
import { FAQ } from '@/lib/types';
import { Plus, Minus } from 'lucide-react';

export default function FAQSection() {
  const { lang, t } = useLanguage();
  const [faqs, setFaqs] = useState<FAQ[]>([]);
  const [open, setOpen] = useState<string | null>(null);

  useEffect(() => {
    supabase
      .from('faqs')
      .select('*')
      .eq('is_active', true)
      .order('sort_order')
      .then(({ data }) => { if (data) setFaqs(data); });
  }, []);

  return (
    <section className="section-padding bg-white" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`mb-12 ${lang === 'ar' ? 'text-right' : 'text-center'}`}>
          <span className="inline-block text-[#06B6D4] font-semibold text-sm uppercase tracking-widest mb-3">
            FAQ
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#111827] mb-4">
            {t('faq.title')}
          </h2>
          <p className="text-gray-500 text-lg">{t('faq.subtitle')}</p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq) => (
            <div
              key={faq.id}
              className="border border-gray-200 rounded-2xl overflow-hidden hover:border-[#1E40AF]/30 transition-colors"
            >
              <button
                onClick={() => setOpen(open === faq.id ? null : faq.id)}
                className={`w-full flex items-center justify-between px-6 py-5 text-left transition-colors ${
                  open === faq.id ? 'bg-blue-50 text-[#1E40AF]' : 'bg-white text-[#111827] hover:bg-gray-50'
                }`}
              >
                <span className="font-semibold text-base pr-4">
                  {lang === 'ar' ? faq.question_ar : faq.question_en}
                </span>
                <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors ${open === faq.id ? 'bg-[#1E40AF] text-white' : 'bg-gray-100 text-gray-500'}`}>
                  {open === faq.id ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                </div>
              </button>

              {open === faq.id && (
                <div className="px-6 pb-5 bg-blue-50/50">
                  <p className="text-gray-600 leading-relaxed text-sm">
                    {lang === 'ar' ? faq.answer_ar : faq.answer_en}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
