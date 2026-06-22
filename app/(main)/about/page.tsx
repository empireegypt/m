'use client';

import { useLanguage } from '@/context/LanguageContext';
import Link from 'next/link';
import {
  Award,
  Zap,
  Shield,
  Users,
  Target,
  Eye,
  Heart,
  Printer,
  Globe,
  Package,
  ArrowRight,
} from 'lucide-react';

export default function AboutPage() {
  const { lang } = useLanguage();
  const dir = lang === 'ar' ? 'rtl' : 'ltr';

  const timeline = [
    { year: '2014', title: lang === 'ar' ? 'التأسيس' : 'Founded', desc: lang === 'ar' ? 'تأسست Ink Fusion في دبي بطابعة UV واحدة' : 'Ink Fusion founded in Dubai with a single UV printer' },
    { year: '2016', title: lang === 'ar' ? 'التوسع' : 'Expansion', desc: lang === 'ar' ? 'توسعنا لمساحة إنتاج 2000 متر مربع' : 'Expanded to a 2,000 sqm production facility' },
    { year: '2018', title: lang === 'ar' ? 'الابتكار' : 'Innovation', desc: lang === 'ar' ? 'أطلقنا تقنية الطباعة UV البارزة' : 'Launched raised UV printing technology' },
    { year: '2021', title: lang === 'ar' ? 'الرقمنة' : 'Digital', desc: lang === 'ar' ? 'إطلاق منصتنا الرقمية للطلب عبر الإنترنت' : 'Launched online ordering platform' },
    { year: '2024', title: lang === 'ar' ? 'اليوم' : 'Today', desc: lang === 'ar' ? '+5000 عميل راضٍ و+10000 تصميم جاهز' : '5,000+ happy clients and 10,000+ ready designs' },
  ];

  const equipment = [
    { name: 'EFI VUTEk h5', spec: lang === 'ar' ? '3.2 متر، 8 ألوان UV' : '3.2m, 8-color UV' },
    { name: 'Durst P5 350 HS', spec: lang === 'ar' ? 'طابعة UV عالية السرعة' : 'High-speed UV roll-to-roll' },
    { name: 'Mimaki UJF-7151plus', spec: lang === 'ar' ? 'طابعة UV مسطحة' : 'Flat UV printer' },
    { name: 'Roland VG3-640', spec: lang === 'ar' ? 'طباعة وقطع متكاملة' : 'Print & cut integrated' },
    { name: 'Swiss Q Nyala 4', spec: lang === 'ar' ? 'طباعة فوتوغرافية عالية الدقة' : 'High-resolution photo printing' },
    { name: 'Océ Arizona 6170', spec: lang === 'ar' ? 'طابعة UV فلات بيد 3.4m' : '3.4m flat UV table printer' },
  ];

  const values = [
    { icon: Award, title: lang === 'ar' ? 'الجودة أولاً' : 'Quality First', desc: lang === 'ar' ? 'نلتزم بأعلى معايير الجودة في كل مشروع' : 'We commit to the highest quality standards in every project' },
    { icon: Heart, title: lang === 'ar' ? 'رضا العملاء' : 'Client Satisfaction', desc: lang === 'ar' ? 'نضع رضا العملاء في قلب كل ما نفعله' : 'We place client satisfaction at the heart of everything we do' },
    { icon: Zap, title: lang === 'ar' ? 'الابتكار المستمر' : 'Continuous Innovation', desc: lang === 'ar' ? 'نستثمر في أحدث التقنيات لتقديم نتائج مذهلة' : 'We invest in the latest technologies to deliver outstanding results' },
    { icon: Globe, title: lang === 'ar' ? 'الاستدامة' : 'Sustainability', desc: lang === 'ar' ? 'نستخدم أحبار صديقة للبيئة وممارسات مستدامة' : 'We use eco-friendly inks and sustainable practices' },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] pt-20" dir={dir}>
      {/* Hero */}
      <div className="relative bg-[#111827] text-white py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.pexels.com/photos/1103970/pexels-photo-1103970.jpeg"
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-[#06B6D4] text-sm font-semibold uppercase tracking-widest">
            {lang === 'ar' ? 'من نحن' : 'About Us'}
          </span>
          <h1 className="text-4xl md:text-6xl font-bold mt-3 mb-6">
            {lang === 'ar' ? 'نصنع الجمال على كل سطح' : 'We Craft Beauty on Every Surface'}
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl leading-relaxed">
            {lang === 'ar'
              ? 'منذ عام 2014، نحول الأفكار والإبداعات إلى طباعة مذهلة تزين الفضاءات في الإمارات والشرق الأوسط.'
              : 'Since 2014, we transform ideas and creativity into stunning prints that grace spaces across the UAE and Middle East.'}
          </p>
        </div>
      </div>

      {/* Mission & Vision */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          <div className="bg-[#1E40AF] text-white rounded-3xl p-10">
            <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center mb-6">
              <Target className="w-7 h-7 text-white" />
            </div>
            <h2 className="text-2xl font-bold mb-4">{lang === 'ar' ? 'مهمتنا' : 'Our Mission'}</h2>
            <p className="text-white/85 text-lg leading-relaxed">
              {lang === 'ar'
                ? 'تقديم أعلى جودة حلول الطباعة UV التي تساعد عملاءنا على تحويل مساحاتهم، رفع مستوى علاماتهم التجارية، وتجسيد رؤاهم الإبداعية على أي سطح.'
                : 'To deliver the highest quality UV printing solutions that help our clients transform their spaces, elevate their brands, and bring their creative visions to life on any surface.'}
            </p>
          </div>
          <div className="bg-gradient-to-br from-[#0F172A] to-[#1E3A5F] text-white rounded-3xl p-10">
            <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center mb-6">
              <Eye className="w-7 h-7 text-white" />
            </div>
            <h2 className="text-2xl font-bold mb-4">{lang === 'ar' ? 'رؤيتنا' : 'Our Vision'}</h2>
            <p className="text-white/85 text-lg leading-relaxed">
              {lang === 'ar'
                ? 'أن نكون شريك الطباعة الأكثر ثقة في الشرق الأوسط، معترفاً بنا للابتكار والجودة والخدمة الاستثنائية لعملائنا.'
                : "To be the most trusted printing partner in the Middle East, recognized for innovation, quality, and exceptional service that exceeds our clients' expectations."}
            </p>
          </div>
        </div>

        {/* Timeline */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-[#111827] mb-12 text-center">
            {lang === 'ar' ? 'رحلتنا' : 'Our Journey'}
          </h2>
          <div className="relative">
            <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gray-200 hidden md:block" />
            <div className="space-y-8">
              {timeline.map((item, i) => (
                <div
                  key={item.year}
                  className={`flex flex-col md:flex-row items-center gap-6 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                >
                  <div className={`flex-1 ${i % 2 === 0 ? 'md:text-right' : ''}`}>
                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 inline-block">
                      <h3 className="font-bold text-[#1E40AF] text-lg">{item.title}</h3>
                      <p className="text-gray-600 text-sm mt-1">{item.desc}</p>
                    </div>
                  </div>
                  <div className="w-14 h-14 bg-[#1E40AF] rounded-full flex items-center justify-center text-white font-bold text-sm shadow-lg z-10 shrink-0">
                    {item.year}
                  </div>
                  <div className="flex-1 hidden md:block" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Equipment */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <span className="text-[#06B6D4] font-semibold text-sm uppercase tracking-widest">
              {lang === 'ar' ? 'معداتنا' : 'Our Equipment'}
            </span>
            <h2 className="text-3xl font-bold text-[#111827] mt-2">
              {lang === 'ar' ? 'أحدث تقنيات الطباعة' : 'State-of-the-Art Printing Technology'}
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {equipment.map((eq) => (
              <div key={eq.name} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow group">
                <div className="w-10 h-10 bg-[#1E40AF]/10 rounded-xl flex items-center justify-center mb-4">
                  <Printer className="w-5 h-5 text-[#1E40AF]" />
                </div>
                <h3 className="font-bold text-[#111827] mb-1">{eq.name}</h3>
                <p className="text-sm text-gray-500">{eq.spec}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Values */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#111827]">
              {lang === 'ar' ? 'قيمنا' : 'Our Values'}
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="text-center p-8 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all hover:-translate-y-1">
                <div className="w-14 h-14 bg-[#06B6D4]/10 rounded-2xl flex items-center justify-center mx-auto mb-5">
                  <Icon className="w-7 h-7 text-[#06B6D4]" />
                </div>
                <h3 className="font-bold text-[#111827] mb-2">{title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="bg-gradient-to-r from-[#1E40AF] to-[#06B6D4] rounded-3xl p-12 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">
            {lang === 'ar' ? 'هل أنت مستعد للبدء؟' : 'Ready to Get Started?'}
          </h2>
          <p className="text-white/85 text-lg mb-8 max-w-xl mx-auto">
            {lang === 'ar'
              ? 'تواصل معنا اليوم وسنساعدك في تحويل رؤيتك إلى واقع مذهل'
              : 'Contact us today and let us help you transform your vision into stunning reality'}
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/quote">
              <button className="bg-white text-[#1E40AF] font-bold px-8 py-4 rounded-xl hover:bg-white/90 transition-colors flex items-center gap-2">
                {lang === 'ar' ? 'احصل على عرض سعر' : 'Get a Quote'}
                <ArrowRight className={`w-5 h-5 ${lang === 'ar' ? 'rotate-180' : ''}`} />
              </button>
            </Link>
            <Link href="/contact">
              <button className="border-2 border-white/50 text-white font-bold px-8 py-4 rounded-xl hover:bg-white/10 transition-colors">
                {lang === 'ar' ? 'اتصل بنا' : 'Contact Us'}
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
