'use client';

import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { useState } from 'react';
import { supabase } from '@/lib/supabase';
import { toast } from 'sonner';
import {
  Mail,
  Phone,
  MapPin,
  Facebook,
  Instagram,
  Linkedin,
  MessageCircle,
  Layers,
  ArrowRight,
  Send,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function Footer() {
  const { lang, t } = useLanguage();
  const [email, setEmail] = useState('');
  const [subscribing, setSubscribing] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribing(true);
    const { error } = await supabase
      .from('newsletter_subscribers')
      .upsert({ email, language: lang }, { onConflict: 'email' });
    if (error) {
      toast.error('Subscription failed. Please try again.');
    } else {
      toast.success(t('newsletter.success'));
      setEmail('');
    }
    setSubscribing(false);
  };

  const dir = lang === 'ar' ? 'rtl' : 'ltr';

  return (
    <footer className="bg-[#0F172A] text-white" dir={dir}>
      {/* Newsletter Bar */}
      <div className="bg-gradient-to-r from-[#1E40AF] to-[#06B6D4] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl font-bold text-white mb-1">
                {t('newsletter.title')}
              </h3>
              <p className="text-white/80 text-sm">{t('newsletter.subtitle')}</p>
            </div>
            <form onSubmit={handleSubscribe} className="flex gap-3 w-full md:w-auto">
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t('newsletter.placeholder')}
                className="bg-white/20 border-white/30 text-white placeholder:text-white/60 focus:bg-white/30 md:w-80"
                required
              />
              <Button
                type="submit"
                disabled={subscribing}
                className="bg-white text-[#1E40AF] hover:bg-white/90 font-semibold px-6 shrink-0"
              >
                {subscribing ? '...' : t('newsletter.subscribe')}
                <Send className="w-4 h-4 ml-2" />
              </Button>
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="space-y-5">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 bg-gradient-to-br from-[#1E40AF] to-[#06B6D4] rounded-lg flex items-center justify-center">
                <Layers className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="font-bold text-lg text-white block">Ink Fusion</span>
                <span className="text-xs text-gray-400">Printing Services</span>
              </div>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              {lang === 'ar'
                ? 'متخصصو الطباعة UV الرائدون في الإمارات. نطبع على أي سطح بدقة لا مثيل لها.'
                : "UAE's leading UV printing specialists. We print on any surface with unmatched precision and vibrancy."}
            </p>
            <div className="flex gap-3">
              {[
                { icon: Facebook, href: 'https://facebook.com', label: 'Facebook' },
                { icon: Instagram, href: 'https://instagram.com', label: 'Instagram' },
                { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
                {
                  icon: MessageCircle,
                  href: 'https://wa.me/971501234567',
                  label: 'WhatsApp',
                },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 bg-white/10 hover:bg-[#06B6D4] rounded-lg flex items-center justify-center transition-all duration-200 hover:scale-105"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold text-white mb-5">
              {lang === 'ar' ? 'خدماتنا' : 'Our Services'}
            </h4>
            <ul className="space-y-3">
              {[
                { href: '/gallery', label: lang === 'ar' ? 'معرض التصاميم' : 'Design Gallery' },
                { href: '/materials', label: lang === 'ar' ? 'مواد الطباعة' : 'Print Materials' },
                { href: '/upload', label: lang === 'ar' ? 'رفع الأعمال الفنية' : 'Upload Artwork' },
                { href: '/quote', label: lang === 'ar' ? 'طلب عرض سعر' : 'Get a Quote' },
                { href: '/portfolio', label: lang === 'ar' ? 'أعمالنا' : 'Portfolio' },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-gray-400 hover:text-[#06B6D4] text-sm transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Materials */}
          <div>
            <h4 className="font-bold text-white mb-5">
              {lang === 'ar' ? 'المواد' : 'Materials'}
            </h4>
            <ul className="space-y-3">
              {[
                lang === 'ar' ? 'ألواح الكلادينج' : 'Cladding Panels',
                lang === 'ar' ? 'زجاج' : 'Glass',
                lang === 'ar' ? 'ألومنيوم' : 'Aluminum',
                lang === 'ar' ? 'فولاذ مقاوم للصدأ' : 'Stainless Steel',
                lang === 'ar' ? 'خشب MDF' : 'MDF Wood',
                lang === 'ar' ? 'سيراميك' : 'Ceramic',
              ].map((mat) => (
                <li key={mat}>
                  <Link
                    href="/materials"
                    className="text-gray-400 hover:text-[#06B6D4] text-sm transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {mat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-white mb-5">
              {lang === 'ar' ? 'تواصل معنا' : 'Contact Us'}
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#06B6D4] mt-0.5 shrink-0" />
                <span className="text-gray-400 text-sm">
                  {lang === 'ar'
                    ? 'مدينة دبي الصناعية، دبي، الإمارات'
                    : 'Dubai Industrial City, Dubai, UAE'}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#06B6D4] shrink-0" />
                <a
                  href="tel:+97141234567"
                  className="text-gray-400 hover:text-white text-sm transition-colors"
                >
                  +971 4 123 4567
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#06B6D4] shrink-0" />
                <a
                  href="mailto:info@inkfusion.ae"
                  className="text-gray-400 hover:text-white text-sm transition-colors"
                >
                  info@inkfusion.ae
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MessageCircle className="w-4 h-4 text-green-400 shrink-0" />
                <a
                  href="https://wa.me/971501234567"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-green-400 text-sm transition-colors"
                >
                  +971 50 123 4567
                </a>
              </li>
            </ul>
            <div className="mt-5">
              <a
                href="https://wa.me/971501234567"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  size="sm"
                  className="bg-green-600 hover:bg-green-700 text-white gap-2 w-full"
                >
                  <MessageCircle className="w-4 h-4" />
                  {lang === 'ar' ? 'تواصل عبر واتساب' : 'WhatsApp Us'}
                </Button>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Ink Fusion Printing Services. All rights reserved.
          </p>
          <div className="flex gap-5">
            {[
              { href: '/privacy', label: 'Privacy Policy' },
              { href: '/terms', label: 'Terms of Service' },
              { href: '/sitemap.xml', label: 'Sitemap' },
            ].map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="text-gray-500 hover:text-gray-300 text-xs transition-colors"
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
