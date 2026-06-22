'use client';

import { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { useCart } from '@/context/CartContext';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import Link from 'next/link';
import { ShoppingCart, Trash2, Plus, Minus, ArrowRight, ShoppingBag, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { formatPrice } from '@/lib/pricing';

function genOrderNumber() {
  const now = new Date();
  return `INF-${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}-${Math.random().toString(36).substr(2, 6).toUpperCase()}`;
}

export default function CartPage() {
  const { lang } = useLanguage();
  const { items, removeItem, updateQuantity, clearCart, total } = useCart();
  const router = useRouter();
  const [checkingOut, setCheckingOut] = useState(false);
  const [step, setStep] = useState<'cart' | 'details'>('cart');
  const [form, setForm] = useState({ name: '', email: '', phone: '', country: 'AE', city: '', address: '' });

  const tax = total * 0.05;
  const shipping = total > 0 ? 35 : 0;
  const grandTotal = total + tax + shipping;

  const set = (f: string, v: string) => setForm((p) => ({ ...p, [f]: v }));

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    setCheckingOut(true);

    const { data: userData } = await supabase.auth.getUser();
    const userId = userData.user?.id || null;

    const { data: orderData, error: orderError } = await supabase
      .from('orders')
      .insert({
        order_number: genOrderNumber(),
        customer_id: userId,
        guest_name: !userId ? form.name : null,
        guest_email: !userId ? form.email : null,
        guest_phone: !userId ? form.phone : null,
        status: 'new',
        subtotal: total,
        shipping_cost: shipping,
        tax_amount: tax,
        total: grandTotal,
        shipping_name: form.name,
        shipping_phone: form.phone,
        shipping_country: form.country,
        shipping_city: form.city,
        shipping_address: form.address,
      })
      .select()
      .single();

    if (orderError || !orderData) {
      toast.error(lang === 'ar' ? 'فشل إنشاء الطلب' : 'Failed to create order');
      setCheckingOut(false);
      return;
    }

    const orderItems = items.map((item) => ({
      order_id: orderData.id,
      design_id: item.design_id || null,
      title: item.title,
      material_id: item.material_id,
      printing_type_id: item.printing_type_id,
      width_cm: item.width_cm,
      height_cm: item.height_cm,
      quantity: item.quantity,
      unit_price: item.unit_price,
      total_price: item.total_price,
    }));

    await supabase.from('order_items').insert(orderItems);

    clearCart();
    toast.success(lang === 'ar' ? 'تم إنشاء طلبك بنجاح!' : 'Order placed successfully!');
    router.push('/account');
    setCheckingOut(false);
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] pt-20 flex items-center justify-center" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
        <div className="text-center max-w-md p-8">
          <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShoppingCart className="w-10 h-10 text-gray-300" />
          </div>
          <h2 className="text-2xl font-bold text-[#111827] mb-2">
            {lang === 'ar' ? 'سلة التسوق فارغة' : 'Your Cart is Empty'}
          </h2>
          <p className="text-gray-500 mb-6">
            {lang === 'ar' ? 'استعرض تصاميمنا وأضف ما يعجبك' : 'Browse our designs and add items you love'}
          </p>
          <Link href="/gallery">
            <Button className="bg-[#1E40AF] text-white gap-2">
              <ShoppingBag className="w-4 h-4" />
              {lang === 'ar' ? 'استعرض التصاميم' : 'Browse Designs'}
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] pt-20" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-3xl font-bold text-[#111827] mb-8">
          {lang === 'ar' ? 'سلة التسوق' : 'Shopping Cart'}
          <span className="ml-3 text-base font-normal text-gray-400">({items.length} {lang === 'ar' ? 'عنصر' : 'items'})</span>
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Items */}
          <div className="lg:col-span-2 space-y-4">
            {step === 'cart' ? (
              <>
                {items.map((item) => (
                  <div key={item.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex gap-4">
                    {item.image_url && (
                      <div className="w-20 h-20 rounded-xl overflow-hidden shrink-0">
                        <img src={item.image_url} alt={item.title} className="w-full h-full object-cover" />
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-[#111827] truncate">{item.title}</h3>
                      <p className="text-sm text-gray-500 mt-1">{item.width_cm} × {item.height_cm} cm</p>
                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                          <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="px-3 py-1.5 bg-gray-50 hover:bg-gray-100 text-gray-600 font-bold transition-colors">−</button>
                          <span className="px-4 py-1.5 font-semibold text-sm">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="px-3 py-1.5 bg-gray-50 hover:bg-gray-100 text-gray-600 font-bold transition-colors">+</button>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="font-bold text-[#1E40AF]">{formatPrice(item.total_price)}</span>
                          <button onClick={() => removeItem(item.id)} className="text-red-400 hover:text-red-600 transition-colors">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
                <Button onClick={() => setStep('details')} className="w-full h-12 bg-[#1E40AF] hover:bg-[#1d4ed8] text-white font-bold gap-2 mt-4">
                  {lang === 'ar' ? 'متابعة إلى بيانات الطلب' : 'Continue to Details'}
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </>
            ) : (
              <form onSubmit={handleCheckout} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 space-y-5">
                <h2 className="text-lg font-bold text-[#111827] mb-2">
                  {lang === 'ar' ? 'بيانات الشحن' : 'Shipping Details'}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { label: lang === 'ar' ? 'الاسم الكامل' : 'Full Name', field: 'name', required: true },
                    { label: lang === 'ar' ? 'البريد الإلكتروني' : 'Email', field: 'email', type: 'email', required: true },
                    { label: lang === 'ar' ? 'الهاتف' : 'Phone', field: 'phone', required: true },
                    { label: lang === 'ar' ? 'المدينة' : 'City', field: 'city', required: true },
                  ].map(({ label, field, type, required }) => (
                    <div key={field}>
                      <label className="label-field">{label}</label>
                      <input type={type || 'text'} value={(form as any)[field]} onChange={(e) => set(field, e.target.value)} required={required} className="input-field" />
                    </div>
                  ))}
                </div>
                <div>
                  <label className="label-field">{lang === 'ar' ? 'العنوان الكامل' : 'Full Address'}</label>
                  <textarea value={form.address} onChange={(e) => set('address', e.target.value)} required rows={3} className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1E40AF] resize-none text-sm" />
                </div>
                <div className="flex gap-3">
                  <Button type="button" variant="outline" onClick={() => setStep('cart')} className="flex-1">
                    {lang === 'ar' ? 'رجوع' : 'Back'}
                  </Button>
                  <Button type="submit" disabled={checkingOut} className="flex-1 bg-[#1E40AF] text-white font-bold h-12 gap-2">
                    {checkingOut ? <Loader2 className="w-5 h-5 animate-spin" /> : lang === 'ar' ? 'تأكيد الطلب' : 'Place Order'}
                  </Button>
                </div>
              </form>
            )}
          </div>

          {/* Summary */}
          <div>
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 sticky top-24">
              <h3 className="font-bold text-[#111827] mb-5">
                {lang === 'ar' ? 'ملخص الطلب' : 'Order Summary'}
              </h3>
              <div className="space-y-3 mb-5">
                {[
                  { label: lang === 'ar' ? 'المجموع الفرعي' : 'Subtotal', value: formatPrice(total) },
                  { label: lang === 'ar' ? 'الشحن' : 'Shipping', value: formatPrice(shipping) },
                  { label: lang === 'ar' ? 'ضريبة القيمة المضافة (5%)' : 'VAT (5%)', value: formatPrice(tax) },
                ].map(({ label, value }) => (
                  <div key={label} className="flex justify-between text-sm text-gray-600">
                    <span>{label}</span>
                    <span>{value}</span>
                  </div>
                ))}
                <div className="border-t border-gray-100 pt-3 flex justify-between font-bold text-[#111827]">
                  <span>{lang === 'ar' ? 'الإجمالي' : 'Total'}</span>
                  <span className="text-[#1E40AF] text-lg">{formatPrice(grandTotal)}</span>
                </div>
              </div>
              <Link href="/gallery">
                <button className="w-full text-sm text-[#1E40AF] hover:underline flex items-center justify-center gap-1">
                  + {lang === 'ar' ? 'إضافة المزيد من العناصر' : 'Add more items'}
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
