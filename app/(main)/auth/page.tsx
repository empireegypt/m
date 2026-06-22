'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useLanguage } from '@/context/LanguageContext';
import { supabase } from '@/lib/supabase';
import { Layers, Eye, EyeOff, Loader2, Mail, Lock, User, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';
import Link from 'next/link';

export default function AuthPage() {
  const { lang } = useLanguage();
  const router = useRouter();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [form, setForm] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    fullName: '',
    phone: '',
  });

  const set = (f: string, v: string) => setForm((p) => ({ ...p, [f]: v }));

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({
      email: form.email,
      password: form.password,
    });
    if (error) {
      toast.error(error.message);
    } else {
      toast.success(lang === 'ar' ? 'تم تسجيل الدخول بنجاح!' : 'Signed in successfully!');
      router.push('/account');
    }
    setLoading(false);
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      toast.error(lang === 'ar' ? 'كلمات المرور غير متطابقة' : 'Passwords do not match');
      return;
    }
    setLoading(true);
    const { data, error } = await supabase.auth.signUp({
      email: form.email,
      password: form.password,
      options: {
        data: { full_name: form.fullName },
      },
    });
    if (error) {
      toast.error(error.message);
    } else if (data.user) {
      await supabase.from('customers').upsert({
        id: data.user.id,
        full_name: form.fullName,
        phone: form.phone || null,
      });
      toast.success(lang === 'ar' ? 'تم إنشاء الحساب بنجاح!' : 'Account created successfully!');
      router.push('/account');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] pt-20 flex items-center justify-center p-4" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <div className="w-full max-w-md">
        {/* Card */}
        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-br from-[#111827] to-[#1E40AF] p-8 text-center">
            <Link href="/" className="flex items-center justify-center gap-3 mb-6">
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                <Layers className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-white text-lg">Ink Fusion</span>
            </Link>
            <h1 className="text-2xl font-bold text-white mb-1">
              {mode === 'login' ? (lang === 'ar' ? 'مرحباً بعودتك' : 'Welcome Back') : (lang === 'ar' ? 'إنشاء حساب' : 'Create Account')}
            </h1>
            <p className="text-white/70 text-sm">
              {mode === 'login'
                ? (lang === 'ar' ? 'سجل الدخول للمتابعة' : 'Sign in to continue')
                : (lang === 'ar' ? 'انضم لآلاف العملاء الراضين' : 'Join thousands of satisfied customers')}
            </p>
          </div>

          {/* Tabs */}
          <div className="flex border-b border-gray-100">
            {(['login', 'register'] as const).map((m) => (
              <button
                key={m}
                onClick={() => setMode(m)}
                className={`flex-1 py-4 text-sm font-semibold transition-colors ${
                  mode === m ? 'text-[#1E40AF] border-b-2 border-[#1E40AF]' : 'text-gray-400 hover:text-gray-600'
                }`}
              >
                {m === 'login' ? (lang === 'ar' ? 'تسجيل الدخول' : 'Sign In') : (lang === 'ar' ? 'إنشاء حساب' : 'Register')}
              </button>
            ))}
          </div>

          {/* Form */}
          <div className="p-8">
            <form onSubmit={mode === 'login' ? handleLogin : handleRegister} className="space-y-4">
              {mode === 'register' && (
                <>
                  <Field icon={<User className="w-4 h-4" />} label={lang === 'ar' ? 'الاسم الكامل' : 'Full Name'} value={form.fullName} onChange={(v) => set('fullName', v)} placeholder={lang === 'ar' ? 'أدخل اسمك' : 'Enter your name'} required />
                  <Field icon={<Phone className="w-4 h-4" />} label={lang === 'ar' ? 'رقم الهاتف' : 'Phone'} value={form.phone} onChange={(v) => set('phone', v)} placeholder="+971 50 XXX XXXX" type="tel" />
                </>
              )}
              <Field icon={<Mail className="w-4 h-4" />} label={lang === 'ar' ? 'البريد الإلكتروني' : 'Email'} value={form.email} onChange={(v) => set('email', v)} placeholder="you@example.com" type="email" required />
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  {lang === 'ar' ? 'كلمة المرور' : 'Password'}
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input
                    type={showPass ? 'text' : 'password'}
                    value={form.password}
                    onChange={(e) => set('password', e.target.value)}
                    placeholder="••••••••"
                    required
                    minLength={6}
                    className="pl-10 pr-10 h-11"
                  />
                  <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                    {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
              {mode === 'register' && (
                <Field icon={<Lock className="w-4 h-4" />} label={lang === 'ar' ? 'تأكيد كلمة المرور' : 'Confirm Password'} value={form.confirmPassword} onChange={(v) => set('confirmPassword', v)} placeholder="••••••••" type="password" required />
              )}

              {mode === 'login' && (
                <div className="text-right">
                  <button type="button" className="text-sm text-[#1E40AF] hover:underline">
                    {lang === 'ar' ? 'نسيت كلمة المرور؟' : 'Forgot Password?'}
                  </button>
                </div>
              )}

              <Button type="submit" disabled={loading} className="w-full h-12 bg-[#1E40AF] hover:bg-[#1d4ed8] text-white font-bold text-base mt-2">
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : mode === 'login' ? (lang === 'ar' ? 'تسجيل الدخول' : 'Sign In') : (lang === 'ar' ? 'إنشاء الحساب' : 'Create Account')}
              </Button>
            </form>
          </div>
        </div>

        <p className="text-center text-sm text-gray-500 mt-6">
          {lang === 'ar'
            ? 'بالتسجيل أنت توافق على شروط الاستخدام وسياسة الخصوصية'
            : 'By signing up, you agree to our Terms of Service and Privacy Policy'}
        </p>
      </div>
    </div>
  );
}

function Field({ icon, label, value, onChange, placeholder, type = 'text', required = false }: {
  icon: React.ReactNode; label: string; value: string; onChange: (v: string) => void; placeholder?: string; type?: string; required?: boolean;
}) {
  return (
    <div>
      <label className="block text-sm font-semibold text-gray-700 mb-2">{label}</label>
      <div className="relative">
        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">{icon}</div>
        <Input type={type} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} required={required} className="pl-10 h-11" />
      </div>
    </div>
  );
}
