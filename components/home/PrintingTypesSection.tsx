'use client';

import { useLanguage } from '@/context/LanguageContext';
import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { PrintingType } from '@/lib/types';
import { Layers, Sparkles, Brush, Check } from 'lucide-react';

const icons = [Layers, Sparkles, Brush];
const colors = [
  { bg: 'from-blue-50 to-blue-100', border: 'border-blue-200', text: 'text-blue-700', badge: 'bg-blue-600' },
  { bg: 'from-cyan-50 to-cyan-100', border: 'border-cyan-200', text: 'text-cyan-700', badge: 'bg-cyan-600' },
  { bg: 'from-indigo-50 to-indigo-100', border: 'border-indigo-200', text: 'text-indigo-700', badge: 'bg-indigo-600' },
];

const features = {
  'flat-uv': ['Photorealistic color accuracy', 'UV-resistant inks', 'Indoor & outdoor use', 'Fastest production time'],
  'raised-uv': ['Tactile 3D effect', 'Premium luxury finish', 'Scratch resistant', 'Custom thickness control'],
  'textured': ['Rich surface texture', 'Artistic depth effect', 'Multiple texture patterns', 'Premium décor look'],
};

export default function PrintingTypesSection() {
  const { lang, t } = useLanguage();
  const [types, setTypes] = useState<PrintingType[]>([]);

  useEffect(() => {
    supabase
      .from('printing_types')
      .select('*')
      .eq('is_active', true)
      .order('sort_order')
      .then(({ data }) => { if (data) setTypes(data); });
  }, []);

  return (
    <section className="section-padding bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`mb-12 ${lang === 'ar' ? 'text-right' : 'text-center'}`}>
          <span className="inline-block text-[#06B6D4] font-semibold text-sm uppercase tracking-widest mb-3">
            {lang === 'ar' ? 'تقنيات الطباعة' : 'Printing Technologies'}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#111827] mb-4">
            {t('printing_types.title')}
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            {t('printing_types.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {types.map((type, i) => {
            const Icon = icons[i % icons.length];
            const color = colors[i % colors.length];
            const featureList = features[type.slug as keyof typeof features] || [];

            return (
              <div
                key={type.id}
                className={`rounded-2xl bg-gradient-to-br ${color.bg} border ${color.border} p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-1`}
              >
                <div className={`w-14 h-14 rounded-2xl ${color.badge} flex items-center justify-center mb-6 shadow-lg`}>
                  <Icon className="w-7 h-7 text-white" />
                </div>

                <h3 className={`text-xl font-bold ${color.text} mb-2`}>
                  {lang === 'ar' ? type.name_ar : type.name_en}
                </h3>
                <p className="text-gray-600 text-sm mb-5">
                  {lang === 'ar' ? type.description_ar : type.description_en}
                </p>

                <div className="flex items-center gap-2 mb-5">
                  <span className="text-xs text-gray-500 font-medium">Price multiplier:</span>
                  <span className={`text-sm font-bold ${color.text}`}>
                    {type.price_multiplier}×
                  </span>
                </div>

                <ul className="space-y-2.5">
                  {featureList.map((feature) => (
                    <li key={feature} className="flex items-center gap-2.5 text-sm text-gray-600">
                      <div className={`w-4 h-4 rounded-full ${color.badge} flex items-center justify-center shrink-0`}>
                        <Check className="w-2.5 h-2.5 text-white" />
                      </div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
