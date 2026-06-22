'use client';

import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { ArrowRight, Play, Star, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export default function HeroSection() {
  const { lang, t } = useLanguage();

  const stats = [
    { value: t('hero.stats.designs'), label: t('hero.stats.designs_label') },
    { value: t('hero.stats.clients'), label: t('hero.stats.clients_label') },
    { value: t('hero.stats.materials'), label: t('hero.stats.materials_label') },
    { value: t('hero.stats.years'), label: t('hero.stats.years_label') },
  ];

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.pexels.com/photos/1103970/pexels-photo-1103970.jpeg"
          alt="Premium UV Printing"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F172A]/95 via-[#111827]/80 to-[#0F172A]/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-transparent to-transparent" />
      </div>

      {/* Decorative elements */}
      <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-[#1E40AF]/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/3 w-48 h-48 bg-[#06B6D4]/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className={`max-w-3xl ${lang === 'ar' ? 'text-right' : ''}`}>
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-6 animate-fade-in-up">
            <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
            <span className="text-white/90 text-sm font-medium">{t('hero.badge')}</span>
          </div>

          {/* Headline */}
          <h1
            className="text-4xl md:text-5xl lg:text-7xl font-bold text-white leading-tight mb-6 animate-fade-in-up"
            style={{ animationDelay: '0.1s' }}
          >
            {t('hero.title')}
            <br />
            <span className="bg-gradient-to-r from-[#06B6D4] to-[#3B82F6] bg-clip-text text-transparent">
              {t('hero.titleAccent')}
            </span>
          </h1>

          {/* Subtitle */}
          <p
            className="text-lg md:text-xl text-white/75 mb-10 max-w-2xl leading-relaxed animate-fade-in-up"
            style={{ animationDelay: '0.2s' }}
          >
            {t('hero.subtitle')}
          </p>

          {/* CTAs */}
          <div
            className={`flex flex-wrap gap-4 mb-16 animate-fade-in-up ${lang === 'ar' ? 'justify-end' : ''}`}
            style={{ animationDelay: '0.3s' }}
          >
            <Link href="/gallery">
              <Button
                size="lg"
                className="bg-[#1E40AF] hover:bg-[#1d4ed8] text-white font-semibold px-8 py-4 text-base shadow-xl shadow-blue-900/40 group transition-all duration-300"
              >
                {t('hero.cta_primary')}
                <ArrowRight className={`w-5 h-5 ${lang === 'ar' ? 'mr-2 rotate-180' : 'ml-2'} group-hover:translate-x-1 transition-transform`} />
              </Button>
            </Link>
            <Link href="/quote">
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-white/40 text-white hover:bg-white hover:text-[#111827] font-semibold px-8 py-4 text-base backdrop-blur-sm transition-all duration-300"
              >
                {t('hero.cta_secondary')}
              </Button>
            </Link>
            <Link href="/portfolio">
              <Button
                size="lg"
                variant="ghost"
                className="text-white/80 hover:text-white hover:bg-white/10 gap-2 font-semibold"
              >
                <div className="w-9 h-9 rounded-full border-2 border-white/40 flex items-center justify-center">
                  <Play className="w-4 h-4 fill-white" />
                </div>
                {lang === 'ar' ? 'عرض أعمالنا' : 'View Our Work'}
              </Button>
            </Link>
          </div>

          {/* Stats */}
          <div
            className="grid grid-cols-2 md:grid-cols-4 gap-6 animate-fade-in-up"
            style={{ animationDelay: '0.4s' }}
          >
            {stats.map((stat, i) => (
              <div key={i} className="text-center md:text-left">
                <div className="text-2xl md:text-3xl font-bold text-white mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-white/60 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <ChevronDown className="w-6 h-6 text-white/40" />
      </div>

      {/* Featured designs preview */}
      <div className="absolute bottom-0 right-0 hidden xl:flex gap-3 p-8 z-10">
        {[
          'https://images.pexels.com/photos/931177/pexels-photo-931177.jpeg',
          'https://images.pexels.com/photos/1183992/pexels-photo-1183992.jpeg',
          'https://images.pexels.com/photos/33044/sunflower-sun-summer-yellow.jpg',
        ].map((url, i) => (
          <div
            key={i}
            className="w-20 h-20 rounded-xl overflow-hidden border-2 border-white/20 shadow-2xl hover:scale-110 transition-transform duration-300 cursor-pointer"
            style={{ animationDelay: `${i * 0.1}s` }}
          >
            <img src={url} alt="Design preview" className="w-full h-full object-cover" />
          </div>
        ))}
        <Link href="/gallery">
          <div className="w-20 h-20 rounded-xl border-2 border-white/20 flex items-center justify-center bg-white/10 hover:bg-white/20 transition-colors cursor-pointer backdrop-blur-sm">
            <span className="text-white text-xs font-semibold text-center">
              +10K<br />More
            </span>
          </div>
        </Link>
      </div>
    </section>
  );
}
