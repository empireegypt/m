'use client';

import { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { supabase } from '@/lib/supabase';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  Facebook,
  Instagram,
  Linkedin,
  Loader2,
  CheckCircle,
  Send,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';

export default function ContactPage() {
  const { lang } = useLanguage();
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    const { error } = await supabase.from('contact_messages').insert({
      name: form.name,
      email: form.email,
      phone: form.phone || null,
      subject: form.subject || null,
      message: form.message,
    });
    if (error) {
      toast.error(lang === 'ar' ? 'فشل الإرسال. حاول مجدداً.' : 'Failed to send. Please try again.');
    } else {
      setSubmitted(true);
    }
    setSubmitting(false);
  };

  const set = (field: string, value: string) => setForm((p) => ({ ...p, [field]: value }));

  return (
    <div className="min-h-screen bg-[#F8FAFC] pt-20" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      {/* Header */}
      <div className="bg-[#111827] text-white py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <span className="text-[#06B6D4] text-sm font-semibold uppercase tracking-widest">
            {lang === 'ar' ? 'تواصل معنا' : 'Contact'}
          </span>
          <h1 className="text-4xl md:text-5xl font-bold mt-2 mb-3">
            {lang === 'ar' ? 'نسعد بسماعك' : "We'd Love to Hear From You"}
          </h1>
          <p className="text-gray-300 text-lg max-w-xl">
            {lang === 'ar'
              ? 'هل لديك سؤال أو مشروع؟ فريقنا جاهز للمساعدة'
              : 'Have a question or project? Our team is ready to help'}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Info */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
              <h3 className="font-bold text-[#111827] mb-5">
                {lang === 'ar' ? 'معلومات التواصل' : 'Contact Information'}
              </h3>
              <div className="space-y-4">
                <InfoItem icon={<MapPin />} label={lang === 'ar' ? 'العنوان' : 'Address'}
                  value={lang === 'ar' ? 'مدينة دبي الصناعية، دبي، الإمارات العربية المتحدة' : 'Dubai Industrial City, Dubai, UAE'} />
                <InfoItem icon={<Phone />} label={lang === 'ar' ? 'هاتف' : 'Phone'} value="+971 4 123 4567" href="tel:+97141234567" />
                <InfoItem icon={<MessageCircle />} label="WhatsApp" value="+971 50 123 4567" href="https://wa.me/971501234567" />
                <InfoItem icon={<Mail />} label={lang === 'ar' ? 'بريد إلكتروني' : 'Email'} value="info@inkfusion.ae" href="mailto:info@inkfusion.ae" />
                <InfoItem icon={<Clock />} label={lang === 'ar' ? 'ساعات العمل' : 'Hours'}
                  value={lang === 'ar' ? 'الاثنين - السبت: 8:00 ص - 7:00 م' : 'Mon - Sat: 8:00 AM - 7:00 PM'} />
              </div>
            </div>

            {/* Social */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
              <h3 className="font-bold text-[#111827] mb-4">
                {lang === 'ar' ? 'تابعنا' : 'Follow Us'}
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { icon: Facebook, label: 'Facebook', href: 'https://facebook.com', color: 'bg-blue-600' },
                  { icon: Instagram, label: 'Instagram', href: 'https://instagram.com', color: 'bg-gradient-to-br from-purple-500 to-pink-500' },
                  { icon: Linkedin, label: 'LinkedIn', href: 'https://linkedin.com', color: 'bg-blue-700' },
                  { icon: MessageCircle, label: 'WhatsApp', href: 'https://wa.me/971501234567', color: 'bg-green-600' },
                ].map(({ icon: Icon, label, href, color }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center gap-2.5 p-3 rounded-xl text-white font-medium text-sm hover:opacity-90 transition-opacity ${color}`}
                  >
                    <Icon className="w-4 h-4" /> {label}
                  </a>
                ))}
              </div>
            </div>

            {/* WhatsApp CTA */}
            <a href="https://wa.me/971501234567" target="_blank" rel="noopener noreferrer">
              <div className="bg-green-600 rounded-2xl p-6 text-white hover:bg-green-700 transition-colors cursor-pointer">
                <MessageCircle className="w-8 h-8 mb-3" />
                <h3 className="font-bold text-lg mb-1">
                  {lang === 'ar' ? 'تواصل عبر واتساب' : 'Chat on WhatsApp'}
                </h3>
                <p className="text-green-100 text-sm">
                  {lang === 'ar' ? 'رد فوري من فريق الدعم' : 'Get an instant response from our support team'}
                </p>
              </div>
            </a>
          </div>

          {/* Form */}
          <div className="lg:col-span-2">
            {submitted ? (
              <div className="bg-white rounded-2xl p-12 border border-gray-100 shadow-sm text-center h-full flex flex-col items-center justify-center">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle className="w-10 h-10 text-green-600" />
                </div>
                <h2 className="text-2xl font-bold text-[#111827] mb-3">
                  {lang === 'ar' ? 'تم إرسال رسالتك!' : 'Message Sent!'}
                </h2>
                <p className="text-gray-500 mb-6">
                  {lang === 'ar' ? 'سنرد عليك قريباً' : "We'll get back to you soon"}
                </p>
                <Button onClick={() => setSubmitted(false)} variant="outline">
                  {lang === 'ar' ? 'إرسال رسالة أخرى' : 'Send Another Message'}
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm space-y-6">
                <h2 className="text-xl font-bold text-[#111827]">
                  {lang === 'ar' ? 'أرسل لنا رسالة' : 'Send Us a Message'}
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="label-field">{lang === 'ar' ? 'الاسم الكامل *' : 'Full Name *'}</label>
                    <Input value={form.name} onChange={(e) => set('name', e.target.value)} required placeholder={lang === 'ar' ? 'اسمك الكامل' : 'Your name'} />
                  </div>
                  <div>
                    <label className="label-field">{lang === 'ar' ? 'البريد الإلكتروني *' : 'Email *'}</label>
                    <Input type="email" value={form.email} onChange={(e) => set('email', e.target.value)} required placeholder="email@example.com" />
                  </div>
                  <div>
                    <label className="label-field">{lang === 'ar' ? 'رقم الهاتف' : 'Phone'}</label>
                    <Input type="tel" value={form.phone} onChange={(e) => set('phone', e.target.value)} placeholder="+971 50 XXX XXXX" />
                  </div>
                  <div>
                    <label className="label-field">{lang === 'ar' ? 'الموضوع' : 'Subject'}</label>
                    <Input value={form.subject} onChange={(e) => set('subject', e.target.value)} placeholder={lang === 'ar' ? 'كيف يمكننا مساعدتك؟' : 'How can we help?'} />
                  </div>
                </div>

                <div>
                  <label className="label-field">{lang === 'ar' ? 'الرسالة *' : 'Message *'}</label>
                  <textarea
                    value={form.message}
                    onChange={(e) => set('message', e.target.value)}
                    required
                    rows={6}
                    placeholder={lang === 'ar' ? 'اكتب رسالتك هنا...' : 'Write your message here...'}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1E40AF] resize-none text-sm"
                  />
                </div>

                <Button type="submit" disabled={submitting} className="w-full h-12 bg-[#1E40AF] hover:bg-[#1d4ed8] text-white font-bold text-base gap-3">
                  {submitting ? (
                    <><Loader2 className="w-5 h-5 animate-spin" /> {lang === 'ar' ? 'جاري الإرسال...' : 'Sending...'}</>
                  ) : (
                    <><Send className="w-5 h-5" /> {lang === 'ar' ? 'إرسال الرسالة' : 'Send Message'}</>
                  )}
                </Button>
              </form>
            )}

            {/* Map */}
            <div className="mt-6 rounded-2xl overflow-hidden border border-gray-100 shadow-sm h-64">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3612.5!2d55.1!3d25.0!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjXCsDAyJzA0LjAiTiA1NcKwMDYnMDAuMCJF!5e0!3m2!1sen!2sae!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ink Fusion Location"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoItem({ icon, label, value, href }: { icon: React.ReactNode; label: string; value: string; href?: string }) {
  const content = (
    <div className="flex items-start gap-3">
      <div className="w-8 h-8 bg-[#1E40AF]/10 rounded-lg flex items-center justify-center text-[#1E40AF] shrink-0 mt-0.5">
        {icon}
      </div>
      <div>
        <div className="text-xs text-gray-400 font-medium">{label}</div>
        <div className="text-sm font-semibold text-gray-700">{value}</div>
      </div>
    </div>
  );

  if (href) {
    return (
      <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="block hover:opacity-80 transition-opacity">
        {content}
      </a>
    );
  }

  return content;
}
