'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { supabase } from '@/lib/supabase';
import { Material } from '@/lib/types';
import { ArrowRight, Maximize2 } from 'lucide-react';

const materialIcons: Record<string, string> = {
  cladding: '🏗️',
  glass: '🪟',
  aluminum: '⚙️',
  'stainless-steel': '✨',
  'foam-board': '📋',
  'mdf-wood': '🪵',
  paper: '📄',
  leather: '🎿',
  ceramic: '🏺',
};

export default function MaterialsSection() {
  const { lang, t } = useLanguage();
  const [materials, setMaterials] = useState<Material[]>([]);

  useEffect(() => {
    supabase
      .from('materials')
      .select('*')
      .eq('is_active', true)
      .order('sort_order')
      .then(({ data }) => {
        if (data) setMaterials(data);
      });
  }, []);

  const name = (m: Material) => lang === 'ar' ? m.name_ar : m.name_en;
  const desc = (m: Material) => lang === 'ar' ? m.description_ar : m.description_en;

  return (
    <section className="section-padding bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className={`mb-12 ${lang === 'ar' ? 'text-right' : ''}`}>
          <span className="inline-block text-[#06B6D4] font-semibold text-sm uppercase tracking-widest mb-3">
            {lang === 'ar' ? 'مواد الطباعة' : 'Print Materials'}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#111827] mb-4">
            {t('materials.title')}
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl">
            {t('materials.subtitle')}
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {materials.map((material, i) => (
            <Link key={material.id} href={`/materials/${material.slug}`}>
              <div className="group bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100 cursor-pointer">
                <div className="flex items-start justify-between mb-4">
                  <div className="text-4xl">{materialIcons[material.slug] || '🎨'}</div>
                  <div className="text-right">
                    <div className="text-xs text-gray-400 font-medium">
                      {t('materials.price_from')}
                    </div>
                    <div className="text-xl font-bold text-[#1E40AF]">
                      {material.price_per_sqm}
                    </div>
                    <div className="text-xs text-gray-400">
                      {t('materials.per_sqm')}
                    </div>
                  </div>
                </div>

                <h3 className="text-lg font-bold text-[#111827] mb-2 group-hover:text-[#1E40AF] transition-colors">
                  {name(material)}
                </h3>
                <p className="text-sm text-gray-500 mb-4 line-clamp-2">{desc(material)}</p>

                <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                  <div className="flex items-center gap-1.5 text-xs text-gray-400">
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>
                      {t('materials.max_size')}: {material.max_width_cm}×{material.max_height_cm}cm
                    </span>
                  </div>
                  <div className="flex items-center gap-1 text-[#06B6D4] text-sm font-semibold group-hover:gap-2 transition-all">
                    {lang === 'ar' ? 'عرض' : 'Explore'}
                    <ArrowRight className={`w-4 h-4 ${lang === 'ar' ? 'rotate-180' : ''}`} />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className={`mt-10 ${lang === 'ar' ? 'text-right' : 'text-center'}`}>
          <Link href="/materials">
            <button className="inline-flex items-center gap-2 text-[#1E40AF] font-semibold hover:gap-4 transition-all duration-200">
              {lang === 'ar' ? 'عرض جميع المواد' : 'View All Materials'}
              <ArrowRight className={`w-5 h-5 ${lang === 'ar' ? 'rotate-180' : ''}`} />
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}
