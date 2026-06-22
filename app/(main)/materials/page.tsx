'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { supabase } from '@/lib/supabase';
import { Material } from '@/lib/types';
import { Maximize2, ArrowRight, Check } from 'lucide-react';

const materialImages: Record<string, string> = {
  cladding: 'https://images.pexels.com/photos/1103970/pexels-photo-1103970.jpeg',
  glass: 'https://images.pexels.com/photos/1183992/pexels-photo-1183992.jpeg',
  aluminum: 'https://images.pexels.com/photos/931177/pexels-photo-931177.jpeg',
  'stainless-steel': 'https://images.pexels.com/photos/56866/garden-rose-red-pink-56866.jpeg',
  'foam-board': 'https://images.pexels.com/photos/33044/sunflower-sun-summer-yellow.jpg',
  'mdf-wood': 'https://images.pexels.com/photos/1072179/pexels-photo-1072179.jpeg',
  paper: 'https://images.pexels.com/photos/1032650/pexels-photo-1032650.jpeg',
  leather: 'https://images.pexels.com/photos/147411/italy-mountains-dawn-sky-147411.jpeg',
  ceramic: 'https://images.pexels.com/photos/2693212/pexels-photo-2693212.png',
};

const materialBenefits: Record<string, { en: string[]; ar: string[] }> = {
  cladding: {
    en: ['Weather resistant', 'Lightweight', 'Large format capable', 'Fire retardant options'],
    ar: ['مقاوم للطقس', 'خفيف الوزن', 'مناسب للأحجام الكبيرة', 'خيارات مقاومة للحريق'],
  },
  glass: {
    en: ['Crystal clarity', 'Easy to clean', 'Scratch resistant', 'UV stable colors'],
    ar: ['وضوح كريستالي', 'سهل التنظيف', 'مقاوم للخدش', 'ألوان مستقرة UV'],
  },
  aluminum: {
    en: ['Corrosion resistant', 'Lightweight & strong', 'Indoor/outdoor use', 'Long lasting'],
    ar: ['مقاوم للتآكل', 'خفيف وقوي', 'استخدام داخلي/خارجي', 'طويل الأمد'],
  },
  'stainless-steel': {
    en: ['Premium luxury finish', 'Extremely durable', 'Hygienic surface', 'High-end aesthetic'],
    ar: ['لمسة فاخرة', 'متين للغاية', 'سطح صحي', 'مظهر راقي'],
  },
  'foam-board': {
    en: ['Ultra lightweight', 'Cost effective', 'Easy installation', 'Exhibition perfect'],
    ar: ['خفيف الوزن للغاية', 'اقتصادي', 'تركيب سهل', 'مثالي للمعارض'],
  },
  'mdf-wood': {
    en: ['Natural warmth', 'Smooth surface', 'Easy to paint over', 'Eco-friendly'],
    ar: ['دفء طبيعي', 'سطح أملس', 'سهل الطلاء', 'صديق للبيئة'],
  },
  paper: {
    en: ['Highest color accuracy', 'Multiple finishes', 'Cost effective', 'Photo quality'],
    ar: ['أعلى دقة لوان', 'تشطيبات متعددة', 'اقتصادي', 'جودة صور فوتوغرافية'],
  },
  leather: {
    en: ['Luxurious texture', 'Unique tactile feel', 'Premium products', 'Personalized gifts'],
    ar: ['ملمس فاخر', 'إحساس لمسي فريد', 'منتجات فاخرة', 'هدايا مخصصة'],
  },
  ceramic: {
    en: ['Heat resistant', 'Waterproof', 'Food safe options', 'Permanent colors'],
    ar: ['مقاوم للحرارة', 'مقاوم للماء', 'خيارات آمنة للطعام', 'ألوان دائمة'],
  },
};

export default function MaterialsPage() {
  const { lang } = useLanguage();
  const [materials, setMaterials] = useState<Material[]>([]);

  useEffect(() => {
    supabase.from('materials').select('*').eq('is_active', true).order('sort_order')
      .then(({ data }) => { if (data) setMaterials(data); });
  }, []);

  return (
    <div className="min-h-screen bg-[#F8FAFC] pt-20" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <div className="bg-[#111827] text-white py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <span className="text-[#06B6D4] text-sm font-semibold uppercase tracking-widest">
            {lang === 'ar' ? 'مواد الطباعة' : 'Print Materials'}
          </span>
          <h1 className="text-4xl md:text-5xl font-bold mt-2 mb-3">
            {lang === 'ar' ? 'نطبع على أي سطح' : 'We Print on Any Surface'}
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl">
            {lang === 'ar'
              ? '9 مواد متميزة بتقنية UV للاستخدام الداخلي والخارجي'
              : '9 premium materials with UV technology for indoor and outdoor applications'}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
        {materials.map((mat, i) => {
          const benefits = materialBenefits[mat.slug];
          const isEven = i % 2 === 0;

          return (
            <div
              key={mat.id}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-10 items-center ${!isEven && lang !== 'ar' ? 'lg:flex-row-reverse' : ''}`}
            >
              <div className={!isEven ? 'lg:order-2' : ''}>
                <div className="rounded-2xl overflow-hidden shadow-xl aspect-video">
                  <img
                    src={materialImages[mat.slug] || 'https://images.pexels.com/photos/1103970/pexels-photo-1103970.jpeg'}
                    alt={lang === 'ar' ? mat.name_ar : mat.name_en}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>

              <div className={`${!isEven ? 'lg:order-1' : ''} ${lang === 'ar' ? 'text-right' : ''}`}>
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-8 h-8 bg-[#1E40AF] text-white rounded-lg flex items-center justify-center text-sm font-bold">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="text-[#06B6D4] text-sm font-semibold uppercase tracking-widest">
                    {lang === 'ar' ? 'مادة الطباعة' : 'Print Material'}
                  </span>
                </div>

                <h2 className="text-3xl font-bold text-[#111827] mb-3">
                  {lang === 'ar' ? mat.name_ar : mat.name_en}
                </h2>
                <p className="text-gray-500 mb-5 leading-relaxed">
                  {lang === 'ar' ? mat.description_ar : mat.description_en}
                </p>

                <div className="grid grid-cols-2 gap-3 mb-6">
                  <div className="bg-blue-50 rounded-xl p-4">
                    <div className="text-xs text-gray-400 mb-1">{lang === 'ar' ? 'السعر من' : 'Price From'}</div>
                    <div className="text-2xl font-bold text-[#1E40AF]">{mat.price_per_sqm}</div>
                    <div className="text-xs text-gray-500">{lang === 'ar' ? 'درهم/م²' : 'AED/m²'}</div>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-4">
                    <div className="text-xs text-gray-400 mb-1 flex items-center gap-1">
                      <Maximize2 className="w-3 h-3" />
                      {lang === 'ar' ? 'الحجم الأقصى' : 'Max Size'}
                    </div>
                    <div className="text-lg font-bold text-gray-700">{mat.max_width_cm}×{mat.max_height_cm}</div>
                    <div className="text-xs text-gray-500">cm</div>
                  </div>
                </div>

                {benefits && (
                  <ul className="space-y-2 mb-6">
                    {(lang === 'ar' ? benefits.ar : benefits.en).map((b) => (
                      <li key={b} className="flex items-center gap-2.5 text-sm text-gray-600">
                        <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center shrink-0">
                          <Check className="w-3 h-3 text-green-600" />
                        </div>
                        {b}
                      </li>
                    ))}
                  </ul>
                )}

                <Link href={`/gallery?material=${mat.slug}`}>
                  <button className="inline-flex items-center gap-2.5 bg-[#1E40AF] hover:bg-[#1d4ed8] text-white font-semibold px-7 py-3.5 rounded-xl transition-all group">
                    {lang === 'ar' ? 'استعرض التصاميم' : 'Browse Designs'}
                    <ArrowRight className={`w-4 h-4 group-hover:translate-x-1 transition-transform ${lang === 'ar' ? 'rotate-180' : ''}`} />
                  </button>
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
