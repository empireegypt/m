'use client';

import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { ArrowRight, Upload, FileText, MessageCircle } from 'lucide-react';

export default function CTASection() {
  const { lang } = useLanguage();

  const actions = [
    {
      icon: Upload,
      title: lang === 'ar' ? 'ارفع تصميمك' : 'Upload Your Design',
      desc: lang === 'ar' ? 'ارفع أعمالك الفنية واحصل على سعر فوري' : 'Upload your artwork and get an instant price',
      href: '/upload',
      color: 'from-blue-600 to-blue-700',
    },
    {
      icon: FileText,
      title: lang === 'ar' ? 'احصل على عرض سعر' : 'Get a Quote',
      desc: lang === 'ar' ? 'أرسل تفاصيل مشروعك للحصول على عرض أسعار مخصص' : 'Send your project details for a custom quote',
      href: '/quote',
      color: 'from-cyan-600 to-cyan-700',
    },
    {
      icon: MessageCircle,
      title: lang === 'ar' ? 'تواصل عبر واتساب' : 'Chat on WhatsApp',
      desc: lang === 'ar' ? 'تحدث مع خبرائنا مباشرة عبر واتساب' : 'Talk to our experts directly on WhatsApp',
      href: 'https://wa.me/971501234567',
      color: 'from-green-600 to-green-700',
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-[#111827] to-[#1E3A5F]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-12 ${lang === 'ar' ? 'text-right' : ''}`}>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            {lang === 'ar' ? 'ابدأ مشروعك اليوم' : 'Start Your Project Today'}
          </h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            {lang === 'ar'
              ? 'سواء كان لديك تصميم جاهز أو تحتاج مساعدة في البدء، نحن هنا لمساعدتك'
              : "Whether you have a design ready or need help getting started, we're here for you"}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {actions.map(({ icon: Icon, title, desc, href, color }) => (
            <Link key={href} href={href} target={href.startsWith('http') ? '_blank' : '_self'}>
              <div className={`bg-gradient-to-br ${color} rounded-2xl p-8 hover:scale-105 transition-all duration-300 cursor-pointer shadow-xl group`}>
                <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center mb-6">
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
                <p className="text-white/80 text-sm mb-6">{desc}</p>
                <div className="flex items-center gap-2 text-white font-semibold text-sm group-hover:gap-4 transition-all">
                  {lang === 'ar' ? 'ابدأ الآن' : 'Get Started'}
                  <ArrowRight className={`w-4 h-4 ${lang === 'ar' ? 'rotate-180' : ''}`} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
