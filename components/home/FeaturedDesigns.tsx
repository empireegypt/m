'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { supabase } from '@/lib/supabase';
import { Design } from '@/lib/types';
import { ArrowRight, Heart, Eye, Expand } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export default function FeaturedDesigns() {
  const { lang, t } = useLanguage();
  const [designs, setDesigns] = useState<Design[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase
      .from('designs')
      .select('*, categories(name_en, name_ar)')
      .eq('is_featured', true)
      .eq('is_active', true)
      .limit(6)
      .then(({ data }) => {
        if (data) setDesigns(data as Design[]);
        setLoading(false);
      });
  }, []);

  return (
    <section className="section-padding bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className={`flex flex-col md:flex-row md:items-end md:justify-between mb-12 gap-4 ${lang === 'ar' ? 'md:flex-row-reverse text-right' : ''}`}>
          <div>
            <span className="inline-block text-[#06B6D4] font-semibold text-sm uppercase tracking-widest mb-3">
              {lang === 'ar' ? 'التصاميم المميزة' : 'Featured Designs'}
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#111827]">
              {lang === 'ar' ? 'تصاميم مميزة' : 'Design Highlights'}
            </h2>
          </div>
          <Link
            href="/gallery"
            className="inline-flex items-center gap-2 text-[#1E40AF] font-semibold hover:gap-4 transition-all duration-200 text-sm"
          >
            {lang === 'ar' ? 'عرض الكل' : 'View All Designs'}
            <ArrowRight className={`w-4 h-4 ${lang === 'ar' ? 'rotate-180' : ''}`} />
          </Link>
        </div>

        {/* Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="aspect-square rounded-2xl skeleton" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {designs.map((design) => (
              <DesignCard key={design.id} design={design} lang={lang} t={t} />
            ))}
          </div>
        )}

        <div className="mt-10 text-center">
          <Link href="/gallery">
            <button className="inline-flex items-center gap-3 bg-[#111827] hover:bg-[#1E40AF] text-white font-semibold px-8 py-4 rounded-xl transition-all duration-300 hover:shadow-xl group">
              {lang === 'ar' ? 'استعرض جميع التصاميم' : 'Explore All Designs'}
              <ArrowRight className={`w-5 h-5 group-hover:translate-x-1 transition-transform ${lang === 'ar' ? 'rotate-180' : ''}`} />
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}

function DesignCard({ design, lang, t }: { design: Design; lang: string; t: (k: string) => string }) {
  const [hovered, setHovered] = useState(false);

  const categoryName = design.categories
    ? lang === 'ar'
      ? (design.categories as any).name_ar
      : (design.categories as any).name_en
    : null;

  return (
    <Link href={`/designs/${design.slug}`}>
      <div
        className="group relative rounded-2xl overflow-hidden bg-white shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 cursor-pointer"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {/* Image */}
        <div className="aspect-square overflow-hidden">
          <img
            src={design.image_url}
            alt={lang === 'ar' ? design.title_ar : design.title_en}
            className={`w-full h-full object-cover transition-transform duration-700 ${hovered ? 'scale-110' : 'scale-100'}`}
            loading="lazy"
          />
        </div>

        {/* Overlay */}
        <div
          className={`absolute inset-0 bg-gradient-to-t from-[#0F172A] via-transparent to-transparent transition-opacity duration-300 ${hovered ? 'opacity-100' : 'opacity-0'}`}
        />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
          {categoryName && (
            <Badge className="bg-white/90 text-[#111827] hover:bg-white text-xs font-semibold border-0 shadow">
              {categoryName}
            </Badge>
          )}
          <button
            onClick={(e) => { e.preventDefault(); }}
            className="w-8 h-8 bg-white/90 rounded-full flex items-center justify-center shadow hover:bg-white hover:scale-110 transition-all"
          >
            <Heart className="w-4 h-4 text-gray-600" />
          </button>
        </div>

        {/* Bottom Info */}
        <div
          className={`absolute bottom-0 left-0 right-0 p-4 transition-transform duration-300 ${hovered ? 'translate-y-0' : 'translate-y-full'}`}
        >
          <h3 className="text-white font-bold text-base mb-3 truncate">
            {lang === 'ar' ? design.title_ar : design.title_en}
          </h3>
          <div className="flex items-center gap-2">
            <button className="flex-1 bg-[#1E40AF] hover:bg-[#1d4ed8] text-white text-sm font-semibold py-2 px-3 rounded-lg transition-colors flex items-center justify-center gap-2">
              <Expand className="w-4 h-4" />
              {t('gallery.customize')}
            </button>
            <button className="w-9 h-9 bg-white/20 backdrop-blur-sm text-white rounded-lg flex items-center justify-center hover:bg-white/30 transition-colors">
              <Eye className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}
