'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useLanguage } from '@/context/LanguageContext';
import { supabase } from '@/lib/supabase';
import Link from 'next/link';
import {
  User,
  ShoppingBag,
  Heart,
  MapPin,
  Settings,
  LogOut,
  ChevronRight,
  Package,
  Clock,
  CheckCircle,
  XCircle,
  Loader2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

const statusConfig: Record<string, { label: string; color: string; icon: React.ReactNode }> = {
  new: { label: 'New', color: 'bg-blue-100 text-blue-700', icon: <Package className="w-3.5 h-3.5" /> },
  processing: { label: 'Processing', color: 'bg-yellow-100 text-yellow-700', icon: <Clock className="w-3.5 h-3.5" /> },
  printing: { label: 'Printing', color: 'bg-orange-100 text-orange-700', icon: <Package className="w-3.5 h-3.5" /> },
  shipped: { label: 'Shipped', color: 'bg-purple-100 text-purple-700', icon: <Package className="w-3.5 h-3.5" /> },
  delivered: { label: 'Delivered', color: 'bg-green-100 text-green-700', icon: <CheckCircle className="w-3.5 h-3.5" /> },
  completed: { label: 'Completed', color: 'bg-green-100 text-green-700', icon: <CheckCircle className="w-3.5 h-3.5" /> },
  cancelled: { label: 'Cancelled', color: 'bg-red-100 text-red-700', icon: <XCircle className="w-3.5 h-3.5" /> },
};

export default function AccountPage() {
  const { lang } = useLanguage();
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [customer, setCustomer] = useState<any>(null);
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'overview' | 'orders' | 'profile'>('overview');

  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (!user) {
        router.push('/auth');
        return;
      }
      setUser(user);
      supabase.from('customers').select('*').eq('id', user.id).single()
        .then(({ data }) => { if (data) setCustomer(data); });
      supabase.from('orders').select('*, order_items(*)').eq('customer_id', user.id)
        .order('created_at', { ascending: false }).limit(10)
        .then(({ data }) => { if (data) setOrders(data); setLoading(false); });
    });
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    toast.success(lang === 'ar' ? 'تم تسجيل الخروج' : 'Signed out');
    router.push('/');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] pt-20 flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-[#1E40AF]" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] pt-20" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="space-y-4">
            {/* Profile Card */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-[#1E40AF] to-[#06B6D4] rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-3">
                {(customer?.full_name || user?.email || 'U').charAt(0).toUpperCase()}
              </div>
              <h3 className="font-bold text-[#111827]">{customer?.full_name || user?.email}</h3>
              <p className="text-sm text-gray-400">{user?.email}</p>
              <div className="flex items-center justify-center gap-4 mt-4 pt-4 border-t border-gray-100">
                <div className="text-center">
                  <div className="font-bold text-[#1E40AF]">{orders.length}</div>
                  <div className="text-xs text-gray-400">{lang === 'ar' ? 'طلبات' : 'Orders'}</div>
                </div>
              </div>
            </div>

            {/* Nav */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              {[
                { id: 'overview', icon: User, label: lang === 'ar' ? 'نظرة عامة' : 'Overview' },
                { id: 'orders', icon: ShoppingBag, label: lang === 'ar' ? 'طلباتي' : 'My Orders' },
                { id: 'profile', icon: Settings, label: lang === 'ar' ? 'الإعدادات' : 'Settings' },
              ].map(({ id, icon: Icon, label }) => (
                <button
                  key={id}
                  onClick={() => setActiveTab(id as typeof activeTab)}
                  className={`w-full flex items-center justify-between px-5 py-4 text-sm font-medium transition-colors border-b border-gray-50 last:border-0 ${
                    activeTab === id ? 'bg-blue-50 text-[#1E40AF]' : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-4 h-4" /> {label}
                  </div>
                  <ChevronRight className="w-4 h-4 opacity-50" />
                </button>
              ))}
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-5 py-4 text-sm font-medium text-red-500 hover:bg-red-50 transition-colors"
              >
                <LogOut className="w-4 h-4" /> {lang === 'ar' ? 'تسجيل الخروج' : 'Sign Out'}
              </button>
            </div>
          </div>

          {/* Main content */}
          <div className="lg:col-span-3">
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-[#111827]">
                  {lang === 'ar' ? 'مرحباً' : 'Welcome'}, {customer?.full_name?.split(' ')[0] || ''}!
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {[
                    { label: lang === 'ar' ? 'إجمالي الطلبات' : 'Total Orders', value: orders.length, icon: ShoppingBag, color: 'text-blue-600 bg-blue-50' },
                    { label: lang === 'ar' ? 'قيد التنفيذ' : 'In Progress', value: orders.filter(o => ['new', 'processing', 'printing'].includes(o.status)).length, icon: Clock, color: 'text-yellow-600 bg-yellow-50' },
                    { label: lang === 'ar' ? 'مكتملة' : 'Completed', value: orders.filter(o => o.status === 'completed').length, icon: CheckCircle, color: 'text-green-600 bg-green-50' },
                  ].map(({ label, value, icon: Icon, color }) => (
                    <div key={label} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${color}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="text-2xl font-bold text-[#111827]">{value}</div>
                      <div className="text-sm text-gray-500">{label}</div>
                    </div>
                  ))}
                </div>

                {/* Recent orders */}
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm">
                  <div className="p-6 border-b border-gray-50 flex items-center justify-between">
                    <h3 className="font-bold text-[#111827]">
                      {lang === 'ar' ? 'أحدث الطلبات' : 'Recent Orders'}
                    </h3>
                    <button onClick={() => setActiveTab('orders')} className="text-sm text-[#1E40AF] hover:underline">
                      {lang === 'ar' ? 'عرض الكل' : 'View All'}
                    </button>
                  </div>
                  {orders.length === 0 ? (
                    <div className="p-12 text-center">
                      <ShoppingBag className="w-10 h-10 text-gray-200 mx-auto mb-3" />
                      <p className="text-gray-400">{lang === 'ar' ? 'لا توجد طلبات بعد' : 'No orders yet'}</p>
                      <Link href="/gallery">
                        <Button size="sm" className="mt-4 bg-[#1E40AF] text-white">
                          {lang === 'ar' ? 'استعرض التصاميم' : 'Browse Designs'}
                        </Button>
                      </Link>
                    </div>
                  ) : (
                    <div className="divide-y divide-gray-50">
                      {orders.slice(0, 5).map((order) => {
                        const status = statusConfig[order.status] || statusConfig.new;
                        return (
                          <div key={order.id} className="px-6 py-4 flex items-center justify-between">
                            <div>
                              <div className="font-semibold text-sm text-[#111827]">{order.order_number}</div>
                              <div className="text-xs text-gray-400 mt-0.5">
                                {new Date(order.created_at).toLocaleDateString(lang === 'ar' ? 'ar' : 'en-AE')}
                              </div>
                            </div>
                            <div className="text-right">
                              <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${status.color}`}>
                                {status.icon} {status.label}
                              </div>
                              <div className="text-sm font-bold text-gray-700 mt-1">AED {order.total}</div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'orders' && (
              <div>
                <h2 className="text-2xl font-bold text-[#111827] mb-6">
                  {lang === 'ar' ? 'طلباتي' : 'My Orders'}
                </h2>
                {orders.length === 0 ? (
                  <div className="bg-white rounded-2xl p-12 text-center border border-gray-100 shadow-sm">
                    <ShoppingBag className="w-10 h-10 text-gray-200 mx-auto mb-3" />
                    <p className="text-gray-400 mb-4">{lang === 'ar' ? 'لا توجد طلبات بعد' : 'No orders yet'}</p>
                    <Link href="/gallery">
                      <Button className="bg-[#1E40AF] text-white">
                        {lang === 'ar' ? 'استعرض التصاميم' : 'Browse Designs'}
                      </Button>
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {orders.map((order) => {
                      const status = statusConfig[order.status] || statusConfig.new;
                      return (
                        <div key={order.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                          <div className="flex items-center justify-between mb-4">
                            <div>
                              <span className="font-bold text-[#111827]">{order.order_number}</span>
                              <span className="text-sm text-gray-400 ml-3">
                                {new Date(order.created_at).toLocaleDateString()}
                              </span>
                            </div>
                            <div className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold ${status.color}`}>
                              {status.icon} {status.label}
                            </div>
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="text-sm text-gray-500">
                              {order.order_items?.length || 0} {lang === 'ar' ? 'عناصر' : 'items'}
                            </div>
                            <div className="text-lg font-bold text-[#1E40AF]">AED {order.total}</div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'profile' && (
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
                <h2 className="text-xl font-bold text-[#111827] mb-6">
                  {lang === 'ar' ? 'إعدادات الحساب' : 'Account Settings'}
                </h2>
                <div className="space-y-4 max-w-md">
                  <div>
                    <label className="label-field">{lang === 'ar' ? 'الاسم الكامل' : 'Full Name'}</label>
                    <input defaultValue={customer?.full_name || ''} className="input-field" />
                  </div>
                  <div>
                    <label className="label-field">{lang === 'ar' ? 'البريد الإلكتروني' : 'Email'}</label>
                    <input defaultValue={user?.email || ''} disabled className="input-field bg-gray-50 cursor-not-allowed" />
                  </div>
                  <div>
                    <label className="label-field">{lang === 'ar' ? 'الهاتف' : 'Phone'}</label>
                    <input defaultValue={customer?.phone || ''} className="input-field" />
                  </div>
                  <Button className="bg-[#1E40AF] text-white">
                    {lang === 'ar' ? 'حفظ التغييرات' : 'Save Changes'}
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
