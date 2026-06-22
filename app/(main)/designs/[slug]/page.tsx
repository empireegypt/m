'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { supabase } from '@/lib/supabase';
import { Design } from '@/lib/types';
import PriceConfigurator from '@/components/designs/PriceConfigurator';
import {
  ArrowLeft,
  ArrowRight,
  Heart,
  Share2,
  Eye,
  ImageIcon,
  Info,
  ZoomIn,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

export default function DesignDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { lang } = useLanguage();
  const [design, setDesign] = useState<Design | null>(null);
  const [loading, setLoading] = useState(true);
  const [lightbox, setLightbox] = useState(false);
  const [related, setRelated] = useState<Design[]>([]);

  useEffect(() => {
    supabase
      .from('designs')
      .select('*, categories(id, name_en, name_ar, slug)')
      .eq('slug', slug)
      .single()
      .then(({ data }) => {
        if (data) {
          setDesign(data as Design);
          // Increment view count
          supabase
            .from('designs')
            .update({ view_count: (data.view_count || 0) + 1 })
            .eq('id', data.id);

          // Load related
          if (data.category_id) {
            supabase
              .from('designs')
              .select('id, title_en, title_ar, slug, thumbnail_url, image_url')
              .eq('category_id', data.category_id)
              .neq('id', data.id)
              .eq('is_active', true)
              .limit(6)
              .then(({ data: related }) => {
                if (related) setRelated(related as Design[]);
              });
          }
        }
        setLoading(false);
      });
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] pt-20">
        <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="aspect-square rounded-2xl skeleton" />
          <div className="space-y-4">
            <div className="h-8 rounded-lg skeleton w-2/3" />
            <div className="h-4 rounded skeleton" />
            <div className="h-4 rounded skeleton w-3/4" />
            <div className="h-64 rounded-2xl skeleton mt-6" />
          </div>
        </div>
      </div>
    );
  }

  if (!design) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] pt-20 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-700 mb-2">Design not found</h2>
          <Link href="/gallery">
            <Button>Back to Gallery</Button>
          </Link>
        </div>
      </div>
    );
  }

  const title = lang === 'ar' ? design.title_ar : design.title_en;
  const description = lang === 'ar' ? design.description_ar : design.description_en;
  const categoryName = design.categories
    ? lang === 'ar'
      ? (design.categories as any).name_ar
      : (design.categories as any).name_en
    : null;

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      toast.success(lang === 'ar' ? 'تم نسخ الرابط!' : 'Link copied!');
    } catch {
      toast.error('Could not copy link');
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] pt-20" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <Link href="/" className="hover:text-[#1E40AF]">{lang === 'ar' ? 'الرئيسية' : 'Home'}</Link>
          <ArrowRight className="w-3 h-3" />
          <Link href="/gallery" className="hover:text-[#1E40AF]">{lang === 'ar' ? 'المعرض' : 'Gallery'}</Link>
          <ArrowRight className="w-3 h-3" />
          <span className="text-gray-700 font-medium truncate max-w-xs">{title}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Image panel */}
          <div className="sticky top-24 space-y-4">
            <div
              className="relative bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden cursor-zoom-in group"
              onClick={() => setLightbox(true)}
            >
              <img
                src={design.image_url}
                alt={title}
                className="w-full h-auto"
                style={{ objectFit: 'contain', maxHeight: '70vh' }}
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity bg-white/90 rounded-full p-3 shadow-lg">
                  <ZoomIn className="w-6 h-6 text-gray-700" />
                </div>
              </div>
            </div>

            {/* Image info */}
            {(design.width_px || design.dpi) && (
              <div className="bg-white rounded-xl p-4 border border-gray-100 grid grid-cols-3 gap-3">
                {design.width_px && design.height_px && (
                  <div className="text-center">
                    <div className="text-xs text-gray-400 mb-1">
                      <ImageIcon className="w-3 h-3 inline mr-1" />
                      {lang === 'ar' ? 'الأبعاد' : 'Dimensions'}
                    </div>
                    <div className="text-sm font-semibold text-gray-700">
                      {design.width_px}×{design.height_px}px
                    </div>
                  </div>
                )}
                {design.dpi && (
                  <div className="text-center border-x border-gray-100">
                    <div className="text-xs text-gray-400 mb-1">{lang === 'ar' ? 'الدقة' : 'Resolution'}</div>
                    <div className="text-sm font-semibold text-gray-700">{design.dpi} DPI</div>
                  </div>
                )}
                {design.aspect_ratio && (
                  <div className="text-center">
                    <div className="text-xs text-gray-400 mb-1">{lang === 'ar' ? 'النسبة' : 'Ratio'}</div>
                    <div className="text-sm font-semibold text-gray-700">
                      {design.aspect_ratio >= 1
                        ? `${design.aspect_ratio.toFixed(2)}:1`
                        : `1:${(1 / design.aspect_ratio).toFixed(2)}`}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Config panel */}
          <div className="space-y-6">
            {/* Title & meta */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                {categoryName && (
                  <Badge className="bg-blue-100 text-blue-800 border-0">{categoryName}</Badge>
                )}
                {design.is_featured && (
                  <Badge className="bg-yellow-100 text-yellow-800 border-0">
                    ★ {lang === 'ar' ? 'مميز' : 'Featured'}
                  </Badge>
                )}
              </div>

              <h1 className="text-2xl md:text-3xl font-bold text-[#111827] mb-3">{title}</h1>

              {description && (
                <p className="text-gray-500 leading-relaxed">{description}</p>
              )}

              <div className="flex items-center gap-4 mt-4">
                <div className="flex items-center gap-1.5 text-sm text-gray-400">
                  <Eye className="w-4 h-4" />
                  {design.view_count} {lang === 'ar' ? 'مشاهدة' : 'views'}
                </div>
                <button
                  onClick={handleShare}
                  className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-[#1E40AF] transition-colors"
                >
                  <Share2 className="w-4 h-4" />
                  {lang === 'ar' ? 'مشاركة' : 'Share'}
                </button>
                <button className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-red-500 transition-colors">
                  <Heart className="w-4 h-4" />
                  {lang === 'ar' ? 'حفظ' : 'Save'}
                </button>
              </div>
            </div>

            {/* Price Configurator */}
            <PriceConfigurator design={design} />
          </div>
        </div>

        {/* Related designs */}
        {related.length > 0 && (
          <div className="mt-20">
            <h2 className="text-2xl font-bold text-[#111827] mb-6">
              {lang === 'ar' ? 'تصاميم مشابهة' : 'Related Designs'}
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {related.map((d) => (
                <Link key={d.id} href={`/designs/${d.slug}`}>
                  <div className="group rounded-xl overflow-hidden bg-white shadow-sm hover:shadow-md transition-all">
                    <div className="aspect-square overflow-hidden">
                      <img
                        src={d.thumbnail_url || d.image_url}
                        alt={lang === 'ar' ? d.title_ar : d.title_en}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        loading="lazy"
                      />
                    </div>
                    <div className="p-2">
                      <p className="text-xs font-medium text-gray-700 truncate">
                        {lang === 'ar' ? d.title_ar : d.title_en}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4 cursor-zoom-out"
          onClick={() => setLightbox(false)}
        >
          <button className="absolute top-4 right-4 text-white/70 hover:text-white p-2 rounded-full bg-white/10">
            ✕
          </button>
          <img
            src={design.image_url}
            alt={title}
            className="max-w-full max-h-full object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}
