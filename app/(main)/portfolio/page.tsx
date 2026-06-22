'use client';

import { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import Link from 'next/link';
import { ArrowRight, ExternalLink } from 'lucide-react';

const portfolioItems = [
  {
    id: '1',
    title_en: 'Hotel Lobby Feature Wall',
    title_ar: 'جدار مميز لبهو الفندق',
    client: 'Atlantis The Palm',
    category_en: 'Hotels',
    category_ar: 'فنادق',
    material_en: 'Stainless Steel',
    material_ar: 'فولاذ مقاوم للصدأ',
    desc_en: 'Raised UV printing on stainless steel panels creating a breathtaking 15m feature wall in the hotel lobby',
    desc_ar: 'طباعة UV بارزة على ألواح الفولاذ لإنشاء جدار مميز بطول 15 متر في بهو الفندق',
    image: 'https://images.pexels.com/photos/1183992/pexels-photo-1183992.jpeg',
    before: null,
    after: null,
  },
  {
    id: '2',
    title_en: 'Restaurant Interior Design',
    title_ar: 'تصميم داخلي لمطعم',
    client: 'Nobu Dubai',
    category_en: 'Restaurants',
    category_ar: 'مطاعم',
    material_en: 'Cladding Panels',
    material_ar: 'ألواح الكلادينج',
    desc_en: 'Custom UV printed cladding panels featuring traditional Japanese art motifs for a luxury restaurant',
    desc_ar: 'ألواح كلادينج مطبوعة UV مخصصة تتميز بنقوش فنية يابانية تقليدية لمطعم فاخر',
    image: 'https://images.pexels.com/photos/931177/pexels-photo-931177.jpeg',
    before: null,
    after: null,
  },
  {
    id: '3',
    title_en: 'Office Reception Art Installation',
    title_ar: 'تركيب فني لاستقبال المكتب',
    client: 'DIFC Corporate Hub',
    category_en: 'Corporate',
    category_ar: 'مؤسسي',
    material_en: 'Glass',
    material_ar: 'زجاج',
    desc_en: 'UV printed tempered glass panels for a modern corporate reception area',
    desc_ar: 'ألواح زجاج مقسى مطبوعة UV لمنطقة استقبال مؤسسية حديثة',
    image: 'https://images.pexels.com/photos/1032650/pexels-photo-1032650.jpeg',
    before: null,
    after: null,
  },
  {
    id: '4',
    title_en: 'Healthcare Facility Murals',
    title_ar: 'جداريات منشأة رعاية صحية',
    client: 'Cleveland Clinic Abu Dhabi',
    category_en: 'Healthcare',
    category_ar: 'رعاية صحية',
    material_en: 'MDF Wood',
    material_ar: 'خشب MDF',
    desc_en: 'Calming nature-themed murals printed on MDF wood panels throughout patient corridors',
    desc_ar: 'جداريات بأثمة الطبيعة الهادئة مطبوعة على ألواح خشب MDF في ممرات المرضى',
    image: 'https://images.pexels.com/photos/1072179/pexels-photo-1072179.jpeg',
    before: null,
    after: null,
  },
  {
    id: '5',
    title_en: 'Luxury Villa Feature Wall',
    title_ar: 'جدار مميز لفيلا فاخرة',
    client: 'Emirates Hills Villa',
    category_en: 'Luxury',
    category_ar: 'فاخر',
    material_en: 'Ceramic',
    material_ar: 'سيراميك',
    desc_en: 'Custom artisanal ceramic tile installation with UV-printed floral motifs in a luxury villa',
    desc_ar: 'تركيب بلاط خزفي حرفي مخصص بنقوش زهرية مطبوعة UV في فيلا فاخرة',
    image: 'https://images.pexels.com/photos/33044/sunflower-sun-summer-yellow.jpg',
    before: null,
    after: null,
  },
  {
    id: '6',
    title_en: 'Shopping Mall Facade',
    title_ar: 'واجهة مركز تسوق',
    client: 'Mall of the Emirates',
    category_en: 'Commercial',
    category_ar: 'تجاري',
    material_en: 'Aluminum',
    material_ar: 'ألومنيوم',
    desc_en: 'Large-scale UV printed aluminum panels for a shopping mall exterior facade renovation',
    desc_ar: 'ألواح ألومنيوم مطبوعة UV بحجم كبير لتجديد واجهة مركز التسوق الخارجية',
    image: 'https://images.pexels.com/photos/236698/pexels-photo-236698.jpeg',
    before: null,
    after: null,
  },
];

export default function PortfolioPage() {
  const { lang } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const categories = ['Hotels', 'Restaurants', 'Corporate', 'Healthcare', 'Luxury', 'Commercial'];

  const filtered = selectedCategory
    ? portfolioItems.filter((p) => p.category_en === selectedCategory)
    : portfolioItems;

  return (
    <div className="min-h-screen bg-[#F8FAFC] pt-20" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      {/* Header */}
      <div className="bg-[#111827] text-white py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <span className="text-[#06B6D4] text-sm font-semibold uppercase tracking-widest">
            {lang === 'ar' ? 'أعمالنا' : 'Our Portfolio'}
          </span>
          <h1 className="text-4xl md:text-5xl font-bold mt-2 mb-3">
            {lang === 'ar' ? 'مشاريعنا المميزة' : 'Featured Projects'}
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl">
            {lang === 'ar'
              ? 'استعرض مجموعة مختارة من مشاريعنا المنجزة في الفنادق والمطاعم والمكاتب والمنازل'
              : 'Browse our selection of completed projects across hotels, restaurants, offices, and homes'}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Filter */}
        <div className="flex flex-wrap gap-2 mb-10">
          <button
            onClick={() => setSelectedCategory(null)}
            className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${!selectedCategory ? 'bg-[#111827] text-white' : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'}`}
          >
            {lang === 'ar' ? 'الكل' : 'All'}
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(selectedCategory === cat ? null : cat)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${selectedCategory === cat ? 'bg-[#1E40AF] text-white' : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((item) => (
            <div key={item.id} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="relative overflow-hidden aspect-video">
                <img
                  src={item.image}
                  alt={lang === 'ar' ? item.title_ar : item.title_en}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute top-3 left-3">
                  <span className="bg-white/90 backdrop-blur-sm text-[#111827] text-xs font-bold px-3 py-1.5 rounded-full">
                    {lang === 'ar' ? item.category_ar : item.category_en}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-lg font-bold text-[#111827] mb-1">
                  {lang === 'ar' ? item.title_ar : item.title_en}
                </h3>
                <p className="text-sm text-[#1E40AF] font-semibold mb-3">{item.client}</p>
                <p className="text-sm text-gray-500 mb-4 leading-relaxed">
                  {lang === 'ar' ? item.desc_ar : item.desc_en}
                </p>

                <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                  <div>
                    <span className="text-xs text-gray-400 block">{lang === 'ar' ? 'المادة' : 'Material'}</span>
                    <span className="text-sm font-semibold text-gray-700">
                      {lang === 'ar' ? item.material_ar : item.material_en}
                    </span>
                  </div>
                  <Link href="/quote">
                    <button className="flex items-center gap-1.5 text-[#06B6D4] font-semibold text-sm hover:gap-3 transition-all">
                      {lang === 'ar' ? 'طلب مماثل' : 'Similar Project'}
                      <ArrowRight className={`w-4 h-4 ${lang === 'ar' ? 'rotate-180' : ''}`} />
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <p className="text-gray-500 mb-6">
            {lang === 'ar'
              ? 'هل تريد أن يبدو مشروعك كهذا؟ تحدث معنا'
              : 'Want your project to look like this? Let\'s talk'}
          </p>
          <Link href="/quote">
            <button className="inline-flex items-center gap-3 bg-[#1E40AF] hover:bg-[#1d4ed8] text-white font-bold px-10 py-4 rounded-xl transition-all duration-300 hover:shadow-xl group">
              {lang === 'ar' ? 'ابدأ مشروعك' : 'Start Your Project'}
              <ArrowRight className={`w-5 h-5 group-hover:translate-x-1 transition-transform ${lang === 'ar' ? 'rotate-180' : ''}`} />
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
