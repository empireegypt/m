'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { supabase } from '@/lib/supabase';
import { Design, Category } from '@/lib/types';
import {
  Search,
  SlidersHorizontal,
  Grid3X3,
  LayoutGrid,
  X,
  Heart,
  ChevronDown,
  Expand,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const PAGE_SIZE = 20;

export default function GalleryPage() {
  const { lang, t } = useLanguage();
  const [designs, setDesigns] = useState<Design[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [page, setPage] = useState(0);
  const [search, setSearch] = useState('');
  const [searchInput, setSearchInput] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<'newest' | 'popular' | 'az'>('newest');
  const [gridSize, setGridSize] = useState<'sm' | 'md'>('md');
  const [showFilters, setShowFilters] = useState(false);
  const loaderRef = useRef<HTMLDivElement>(null);
  const searchTimeout = useRef<ReturnType<typeof setTimeout>>();

  // Load categories
  useEffect(() => {
    supabase
      .from('categories')
      .select('*')
      .eq('is_active', true)
      .order('sort_order')
      .then(({ data }) => { if (data) setCategories(data); });
  }, []);

  // Load designs
  const loadDesigns = useCallback(
    async (reset = false) => {
      const currentPage = reset ? 0 : page;
      if (!reset) setLoadingMore(true);
      else setLoading(true);

      let query = supabase
        .from('designs')
        .select('*, categories(name_en, name_ar)', { count: 'exact' })
        .eq('is_active', true)
        .range(currentPage * PAGE_SIZE, currentPage * PAGE_SIZE + PAGE_SIZE - 1);

      if (selectedCategory) query = query.eq('category_id', selectedCategory);

      if (search) {
        query = query.or(
          `title_en.ilike.%${search}%,title_ar.ilike.%${search}%,description_en.ilike.%${search}%`
        );
      }

      if (sortBy === 'newest') query = query.order('created_at', { ascending: false });
      else if (sortBy === 'popular') query = query.order('view_count', { ascending: false });
      else query = query.order('title_en', { ascending: true });

      const { data, count } = await query;

      if (data) {
        if (reset) {
          setDesigns(data as Design[]);
          setPage(1);
        } else {
          setDesigns((prev) => [...prev, ...(data as Design[])]);
          setPage((prev) => prev + 1);
        }
        setHasMore((count ?? 0) > (currentPage + 1) * PAGE_SIZE);
      }

      setLoading(false);
      setLoadingMore(false);
    },
    [page, selectedCategory, search, sortBy]
  );

  // Reset and reload on filter change
  useEffect(() => {
    loadDesigns(true);
  }, [selectedCategory, search, sortBy]);

  // Search debounce
  const handleSearchChange = (val: string) => {
    setSearchInput(val);
    if (searchTimeout.current) clearTimeout(searchTimeout.current);
    searchTimeout.current = setTimeout(() => setSearch(val), 500);
  };

  // Infinite scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !loadingMore && !loading) {
          loadDesigns(false);
        }
      },
      { threshold: 0.1 }
    );
    if (loaderRef.current) observer.observe(loaderRef.current);
    return () => observer.disconnect();
  }, [hasMore, loadingMore, loading, loadDesigns]);

  const gridClass =
    gridSize === 'sm'
      ? 'grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6'
      : 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4';

  return (
    <div className="min-h-screen bg-[#F8FAFC] pt-20" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      {/* Header */}
      <div className="bg-[#111827] text-white py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className={lang === 'ar' ? 'text-right' : ''}>
            <span className="text-[#06B6D4] text-sm font-semibold uppercase tracking-widest">
              {lang === 'ar' ? 'معرض التصاميم' : 'Design Gallery'}
            </span>
            <h1 className="text-3xl md:text-5xl font-bold mt-2 mb-4">{t('gallery.title')}</h1>
            <p className="text-gray-300 text-lg max-w-2xl">{t('gallery.subtitle')}</p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search & Filters Bar */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                value={searchInput}
                onChange={(e) => handleSearchChange(e.target.value)}
                placeholder={t('gallery.search_placeholder')}
                className="pl-10 pr-4 h-11 border-gray-200"
              />
              {searchInput && (
                <button
                  onClick={() => { setSearchInput(''); setSearch(''); }}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Sort */}
            <div className="flex items-center gap-2">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                className="h-11 px-3 rounded-lg border border-gray-200 text-sm bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
              >
                <option value="newest">{t('gallery.sort_newest')}</option>
                <option value="popular">{t('gallery.sort_popular')}</option>
                <option value="az">{t('gallery.sort_az')}</option>
              </select>

              {/* Grid Size */}
              <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                <button
                  onClick={() => setGridSize('sm')}
                  className={`p-2.5 transition-colors ${gridSize === 'sm' ? 'bg-[#1E40AF] text-white' : 'bg-white text-gray-500 hover:bg-gray-50'}`}
                >
                  <LayoutGrid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setGridSize('md')}
                  className={`p-2.5 transition-colors ${gridSize === 'md' ? 'bg-[#1E40AF] text-white' : 'bg-white text-gray-500 hover:bg-gray-50'}`}
                >
                  <Grid3X3 className="w-4 h-4" />
                </button>
              </div>

              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowFilters(!showFilters)}
                className={`gap-2 h-11 ${showFilters ? 'bg-blue-50 border-[#1E40AF] text-[#1E40AF]' : ''}`}
              >
                <SlidersHorizontal className="w-4 h-4" />
                {lang === 'ar' ? 'فلاتر' : 'Filters'}
                {selectedCategory && <Badge className="bg-[#1E40AF] text-white text-xs border-0">1</Badge>}
              </Button>
            </div>
          </div>

          {/* Category Filters */}
          {showFilters && (
            <div className="mt-4 pt-4 border-t border-gray-100">
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setSelectedCategory(null)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    !selectedCategory
                      ? 'bg-[#111827] text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {t('gallery.filter_all')}
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(selectedCategory === cat.id ? null : cat.id)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                      selectedCategory === cat.id
                        ? 'bg-[#1E40AF] text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {lang === 'ar' ? cat.name_ar : cat.name_en}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Results count */}
        {!loading && (
          <p className="text-sm text-gray-500 mb-5">
            {designs.length} {lang === 'ar' ? 'تصميم' : 'designs'}
            {search && ` ${lang === 'ar' ? 'لـ' : 'for'} "${search}"`}
          </p>
        )}

        {/* Grid */}
        {loading ? (
          <div className={`grid ${gridClass} gap-4`}>
            {Array.from({ length: 20 }).map((_, i) => (
              <div key={i} className="aspect-square rounded-xl skeleton" />
            ))}
          </div>
        ) : designs.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🎨</div>
            <h3 className="text-xl font-bold text-gray-700 mb-2">{t('gallery.no_results')}</h3>
            <p className="text-gray-500 mb-6">{t('gallery.no_results_sub')}</p>
            <Button onClick={() => { setSearch(''); setSearchInput(''); setSelectedCategory(null); }}>
              {lang === 'ar' ? 'مسح الفلاتر' : 'Clear Filters'}
            </Button>
          </div>
        ) : (
          <>
            <div className={`grid ${gridClass} gap-4`}>
              {designs.map((design) => (
                <DesignCard key={design.id} design={design} lang={lang} />
              ))}
            </div>

            {/* Load more / Infinite scroll loader */}
            <div ref={loaderRef} className="h-20 flex items-center justify-center mt-8">
              {loadingMore && (
                <div className="flex gap-2">
                  <div className="w-2 h-2 bg-[#1E40AF] rounded-full animate-bounce" />
                  <div className="w-2 h-2 bg-[#1E40AF] rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                  <div className="w-2 h-2 bg-[#1E40AF] rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                </div>
              )}
              {!hasMore && designs.length > 0 && (
                <p className="text-sm text-gray-400">
                  {lang === 'ar' ? 'لا توجد تصاميم أخرى' : 'No more designs'}
                </p>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function DesignCard({ design, lang }: { design: Design; lang: string }) {
  const [hovered, setHovered] = useState(false);
  const title = lang === 'ar' ? design.title_ar : design.title_en;
  const catName = design.categories
    ? lang === 'ar'
      ? (design.categories as any).name_ar
      : (design.categories as any).name_en
    : null;

  return (
    <Link href={`/designs/${design.slug}`}>
      <div
        className="group relative rounded-xl overflow-hidden bg-white shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <div className="aspect-square overflow-hidden">
          <img
            src={design.thumbnail_url || design.image_url}
            alt={title}
            className={`w-full h-full object-cover transition-transform duration-500 ${hovered ? 'scale-110' : 'scale-100'}`}
            loading="lazy"
          />
        </div>

        <div className={`absolute inset-0 bg-gradient-to-t from-[#0F172A]/80 via-transparent to-transparent transition-opacity duration-300 ${hovered ? 'opacity-100' : 'opacity-0'}`} />

        {design.is_featured && (
          <div className="absolute top-2 left-2">
            <Badge className="bg-yellow-400 text-yellow-900 text-xs font-bold border-0">
              ★ {lang === 'ar' ? 'مميز' : 'Featured'}
            </Badge>
          </div>
        )}

        <button
          onClick={(e) => { e.preventDefault(); }}
          className="absolute top-2 right-2 w-7 h-7 bg-white/90 rounded-full flex items-center justify-center shadow opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <Heart className="w-3.5 h-3.5 text-gray-600" />
        </button>

        <div className={`absolute bottom-0 left-0 right-0 p-3 transition-all duration-300 ${hovered ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'}`}>
          <p className="text-white font-semibold text-sm truncate mb-1">{title}</p>
          {catName && <span className="text-xs text-white/70">{catName}</span>}
          <div className="flex items-center gap-2 mt-2">
            <span className="flex-1 bg-[#1E40AF] text-white text-xs font-semibold py-1.5 px-2 rounded-lg text-center flex items-center justify-center gap-1">
              <Expand className="w-3 h-3" />
              {lang === 'ar' ? 'تخصيص' : 'Customize'}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
