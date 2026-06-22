'use client';

import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { ArrowRight, Award, Zap, Shield, Users } from 'lucide-react';

export default function AboutSection() {
  const { lang, t } = useLanguage();

  const highlights = [
    {
      icon: Award,
      title: lang === 'ar' ? '10+ سنوات خبرة' : '10+ Years Experience',
      desc: lang === 'ar' ? 'نخبرة عقد كامل في الطباعة UV' : 'A decade of UV printing expertise',
    },
    {
      icon: Zap,
      title: lang === 'ar' ? 'تقنية UV متقدمة' : 'Advanced UV Technology',
      desc: lang === 'ar' ? 'معدات طباعة UV من الجيل الأحدث' : 'Latest generation UV printing equipment',
    },
    {
      icon: Shield,
      title: lang === 'ar' ? 'جودة مضمونة' : 'Quality Guaranteed',
      desc: lang === 'ar' ? 'ضمان على جميع طباعتنا لمدة 5 سنوات' : '5-year warranty on all prints',
    },
    {
      icon: Users,
      title: lang === 'ar' ? '5000+ عميل سعيد' : '5,000+ Happy Clients',
      desc: lang === 'ar' ? 'نخدم الشركات والأفراد في الإمارات' : 'Serving businesses and individuals across UAE',
    },
  ];

  return (
    <section className="section-padding bg-white" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Images collage */}
          <div className={`relative ${lang === 'ar' ? 'order-last' : ''}`}>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="rounded-2xl overflow-hidden aspect-[3/4] shadow-xl">
                  <img
                    src="https://images.pexels.com/photos/1183992/pexels-photo-1183992.jpeg"
                    alt="Ink Fusion printing"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden aspect-video shadow-xl">
                  <img
                    src="https://images.pexels.com/photos/56866/garden-rose-red-pink-56866.jpeg"
                    alt="Premium prints"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="rounded-2xl overflow-hidden aspect-video shadow-xl">
                  <img
                    src="https://images.pexels.com/photos/931177/pexels-photo-931177.jpeg"
                    alt="UV printing"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden aspect-[3/4] shadow-xl">
                  <img
                    src="https://images.pexels.com/photos/33044/sunflower-sun-summer-yellow.jpg"
                    alt="Design gallery"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
            {/* Floating badge */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-[#111827] text-white rounded-2xl px-6 py-4 shadow-2xl text-center">
              <div className="text-2xl font-bold text-[#06B6D4]">10+</div>
              <div className="text-xs text-gray-300">
                {lang === 'ar' ? 'سنوات من التميز' : 'Years of Excellence'}
              </div>
            </div>
          </div>

          {/* Content */}
          <div className={lang === 'ar' ? 'text-right' : ''}>
            <span className="inline-block text-[#06B6D4] font-semibold text-sm uppercase tracking-widest mb-3">
              {lang === 'ar' ? 'من نحن' : 'About Us'}
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#111827] mb-6">
              {t('about.title')}
            </h2>
            <p className="text-gray-500 text-lg leading-relaxed mb-6">
              {t('about.description')}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {highlights.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="flex gap-3 p-4 bg-gray-50 rounded-xl hover:bg-blue-50 transition-colors">
                  <div className="w-10 h-10 bg-[#1E40AF] rounded-lg flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="font-semibold text-[#111827] text-sm">{title}</div>
                    <div className="text-xs text-gray-500 mt-0.5">{desc}</div>
                  </div>
                </div>
              ))}
            </div>

            <Link href="/about">
              <button className="inline-flex items-center gap-3 bg-[#1E40AF] hover:bg-[#1d4ed8] text-white font-semibold px-8 py-4 rounded-xl transition-all duration-300 hover:shadow-xl group">
                {lang === 'ar' ? 'تعرف علينا أكثر' : 'Learn More About Us'}
                <ArrowRight className={`w-5 h-5 group-hover:translate-x-1 transition-transform ${lang === 'ar' ? 'rotate-180' : ''}`} />
              </button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
