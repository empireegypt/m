'use client';

import { useState, useEffect } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { supabase } from '@/lib/supabase';
import { Material } from '@/lib/types';
import { FileText, Upload, CheckCircle, Loader2, Phone, Mail, User, Building2, FileImage, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';

function genQuoteNumber() {
  const now = new Date();
  return `QT-${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}-${Math.random().toString(36).substr(2, 6).toUpperCase()}`;
}

export default function QuotePage() {
  const { lang } = useLanguage();
  const [materials, setMaterials] = useState<Material[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    company_name: '',
    project_description: '',
    preferred_material_id: '',
    quantity: '',
    budget_range: '',
  });

  useEffect(() => {
    supabase.from('materials').select('id, name_en, name_ar').eq('is_active', true).order('sort_order')
      .then(({ data }) => { if (data) setMaterials(data as Material[]); });
  }, []);

  const handleChange = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.phone || !form.project_description) {
      toast.error(lang === 'ar' ? 'يرجى ملء جميع الحقول المطلوبة' : 'Please fill all required fields');
      return;
    }
    setSubmitting(true);

    const { error } = await supabase.from('quotes').insert({
      quote_number: genQuoteNumber(),
      name: form.name,
      email: form.email,
      phone: form.phone,
      company_name: form.company_name || null,
      project_description: form.project_description,
      preferred_material_id: form.preferred_material_id || null,
      quantity: form.quantity ? parseInt(form.quantity) : null,
      budget_range: form.budget_range || null,
    });

    if (error) {
      toast.error(lang === 'ar' ? 'فشل إرسال الطلب. حاول مجدداً.' : 'Failed to submit. Please try again.');
    } else {
      setSubmitted(true);
    }
    setSubmitting(false);
  };

  const n = (m: Material) => lang === 'ar' ? m.name_ar : m.name_en;

  if (submitted) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] pt-20 flex items-center justify-center" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
        <div className="bg-white rounded-3xl shadow-xl p-12 max-w-lg w-full mx-4 text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-[#111827] mb-3">
            {lang === 'ar' ? 'تم إرسال طلبك!' : 'Quote Request Submitted!'}
          </h2>
          <p className="text-gray-500 mb-8">
            {lang === 'ar'
              ? 'شكراً لتواصلك معنا. سيتصل بك فريقنا خلال 24 ساعة.'
              : 'Thank you for contacting us. Our team will reach out within 24 hours.'}
          </p>
          <div className="flex flex-col gap-3">
            <Button onClick={() => setSubmitted(false)} variant="outline">
              {lang === 'ar' ? 'إرسال طلب آخر' : 'Submit Another Request'}
            </Button>
            <a href="https://wa.me/971501234567" target="_blank" rel="noopener noreferrer">
              <Button className="w-full bg-green-600 hover:bg-green-700 text-white gap-2">
                {lang === 'ar' ? 'تواصل عبر واتساب للمتابعة' : 'Follow up on WhatsApp'}
              </Button>
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] pt-20" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      {/* Header */}
      <div className="bg-[#111827] text-white py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <span className="text-[#06B6D4] text-sm font-semibold uppercase tracking-widest">
            {lang === 'ar' ? 'طلب عرض سعر' : 'Request a Quote'}
          </span>
          <h1 className="text-3xl md:text-5xl font-bold mt-2 mb-3">
            {lang === 'ar' ? 'احصل على عرض سعر مخصص' : 'Get a Custom Quote'}
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl">
            {lang === 'ar'
              ? 'أخبرنا عن مشروعك وسنرد بعرض سعر مفصل خلال 24 ساعة'
              : "Tell us about your project and we'll respond with a detailed quote within 24 hours"}
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 space-y-6">
              <h2 className="text-xl font-bold text-[#111827]">
                {lang === 'ar' ? 'تفاصيل المشروع' : 'Project Details'}
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <FormField
                  icon={<User className="w-4 h-4" />}
                  label={lang === 'ar' ? 'الاسم الكامل *' : 'Full Name *'}
                  value={form.name}
                  onChange={(v) => handleChange('name', v)}
                  placeholder={lang === 'ar' ? 'أدخل اسمك الكامل' : 'Enter your full name'}
                  required
                />
                <FormField
                  icon={<Building2 className="w-4 h-4" />}
                  label={lang === 'ar' ? 'اسم الشركة' : 'Company Name'}
                  value={form.company_name}
                  onChange={(v) => handleChange('company_name', v)}
                  placeholder={lang === 'ar' ? 'اختياري' : 'Optional'}
                />
                <FormField
                  icon={<Mail className="w-4 h-4" />}
                  label={lang === 'ar' ? 'البريد الإلكتروني *' : 'Email Address *'}
                  type="email"
                  value={form.email}
                  onChange={(v) => handleChange('email', v)}
                  placeholder="example@company.com"
                  required
                />
                <FormField
                  icon={<Phone className="w-4 h-4" />}
                  label={lang === 'ar' ? 'رقم الهاتف *' : 'Phone Number *'}
                  type="tel"
                  value={form.phone}
                  onChange={(v) => handleChange('phone', v)}
                  placeholder="+971 50 XXX XXXX"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  {lang === 'ar' ? 'وصف المشروع *' : 'Project Description *'}
                </label>
                <textarea
                  value={form.project_description}
                  onChange={(e) => handleChange('project_description', e.target.value)}
                  placeholder={lang === 'ar'
                    ? 'اوصف مشروعك: نوع المادة، الأبعاد التقريبية، الغرض، الموعد المطلوب...'
                    : 'Describe your project: material type, approximate dimensions, purpose, required timeline...'}
                  rows={5}
                  required
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1E40AF] focus:border-transparent resize-none text-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    {lang === 'ar' ? 'المادة المفضلة' : 'Preferred Material'}
                  </label>
                  <select
                    value={form.preferred_material_id}
                    onChange={(e) => handleChange('preferred_material_id', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1E40AF] text-sm bg-white"
                  >
                    <option value="">{lang === 'ar' ? 'اختر المادة' : 'Select material'}</option>
                    {materials.map((m) => (
                      <option key={m.id} value={m.id}>{n(m)}</option>
                    ))}
                  </select>
                </div>
                <FormField
                  icon={<FileText className="w-4 h-4" />}
                  label={lang === 'ar' ? 'الكمية المقدرة' : 'Estimated Quantity'}
                  type="number"
                  value={form.quantity}
                  onChange={(v) => handleChange('quantity', v)}
                  placeholder="e.g. 10"
                  min="1"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  {lang === 'ar' ? 'نطاق الميزانية' : 'Budget Range'}
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {[
                    { value: 'under-500', label: lang === 'ar' ? 'أقل من 500 درهم' : 'Under AED 500' },
                    { value: '500-2000', label: 'AED 500 - 2,000' },
                    { value: '2000-10000', label: 'AED 2,000 - 10,000' },
                    { value: 'over-10000', label: lang === 'ar' ? 'أكثر من 10,000 درهم' : 'AED 10,000+' },
                  ].map(({ value, label }) => (
                    <button
                      key={value}
                      type="button"
                      onClick={() => handleChange('budget_range', value)}
                      className={`py-2 px-3 rounded-lg border-2 text-xs font-medium transition-all ${
                        form.budget_range === value
                          ? 'border-[#1E40AF] bg-blue-50 text-[#1E40AF]'
                          : 'border-gray-200 text-gray-600 hover:border-gray-300'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <Button
                type="submit"
                disabled={submitting}
                className="w-full h-12 bg-[#1E40AF] hover:bg-[#1d4ed8] text-white font-bold text-base gap-3"
              >
                {submitting ? (
                  <><Loader2 className="w-5 h-5 animate-spin" /> {lang === 'ar' ? 'جاري الإرسال...' : 'Submitting...'}</>
                ) : (
                  <><FileText className="w-5 h-5" /> {lang === 'ar' ? 'إرسال طلب عرض السعر' : 'Submit Quote Request'}</>
                )}
              </Button>
            </form>
          </div>

          {/* Side info */}
          <div className="space-y-5">
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
              <h3 className="font-bold text-[#111827] mb-4">
                {lang === 'ar' ? 'ماذا يحدث بعد ذلك؟' : 'What happens next?'}
              </h3>
              <div className="space-y-4">
                {[
                  { step: '1', title: lang === 'ar' ? 'مراجعة الطلب' : 'Review', desc: lang === 'ar' ? 'نراجع تفاصيل مشروعك' : 'We review your project details' },
                  { step: '2', title: lang === 'ar' ? 'إعداد العرض' : 'Prepare Quote', desc: lang === 'ar' ? 'نعد عرضاً مفصلاً خلال 24 ساعة' : 'We prepare a detailed quote within 24h' },
                  { step: '3', title: lang === 'ar' ? 'التواصل معك' : 'Contact You', desc: lang === 'ar' ? 'نتواصل عبر البريد أو واتساب' : 'We contact via email or WhatsApp' },
                ].map(({ step, title, desc }) => (
                  <div key={step} className="flex gap-3">
                    <div className="w-8 h-8 bg-[#1E40AF] text-white rounded-full flex items-center justify-center text-sm font-bold shrink-0">
                      {step}
                    </div>
                    <div>
                      <div className="font-semibold text-sm text-gray-800">{title}</div>
                      <div className="text-xs text-gray-500">{desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-green-50 rounded-2xl p-6 border border-green-100">
              <h3 className="font-bold text-gray-800 mb-3">
                {lang === 'ar' ? 'تريد رداً فورياً؟' : 'Want an instant response?'}
              </h3>
              <p className="text-sm text-gray-600 mb-4">
                {lang === 'ar' ? 'تواصل مع فريقنا مباشرة عبر واتساب' : 'Chat with our team directly on WhatsApp'}
              </p>
              <a href="https://wa.me/971501234567" target="_blank" rel="noopener noreferrer">
                <Button className="w-full bg-green-600 hover:bg-green-700 text-white gap-2">
                  <MessageSquare className="w-4 h-4" />
                  WhatsApp
                </Button>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function FormField({
  icon,
  label,
  value,
  onChange,
  placeholder,
  type = 'text',
  required = false,
  min,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
  required?: boolean;
  min?: string;
}) {
  return (
    <div>
      <label className="block text-sm font-semibold text-gray-700 mb-2">{label}</label>
      <div className="relative">
        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">{icon}</div>
        <Input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          required={required}
          min={min}
          className="pl-10 h-11 border-gray-200"
        />
      </div>
    </div>
  );
}
