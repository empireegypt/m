'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { Star, Trash2 } from 'lucide-react';
import { toast } from 'sonner';

export default function AdminTestimonials() {
  const [testimonials, setTestimonials] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.from('testimonials').select('*').order('sort_order')
      .then(({ data }) => { if (data) setTestimonials(data); setLoading(false); });
  }, []);

  const toggleFeatured = async (id: string, current: boolean) => {
    await supabase.from('testimonials').update({ is_featured: !current }).eq('id', id);
    setTestimonials((prev) => prev.map((t) => t.id === id ? { ...t, is_featured: !current } : t));
  };

  const toggleActive = async (id: string, current: boolean) => {
    await supabase.from('testimonials').update({ is_active: !current }).eq('id', id);
    setTestimonials((prev) => prev.map((t) => t.id === id ? { ...t, is_active: !current } : t));
    toast.success('Updated');
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
      {loading ? (
        Array.from({ length: 4 }).map((_, i) => <div key={i} className="h-40 rounded-2xl skeleton" />)
      ) : testimonials.length === 0 ? (
        <div className="col-span-2 text-center py-12 text-gray-400">No testimonials yet</div>
      ) : (
        testimonials.map((t) => (
          <div key={t.id} className={`bg-white rounded-2xl border border-gray-100 shadow-sm p-6 ${!t.is_active ? 'opacity-60' : ''}`}>
            <div className="flex items-start justify-between mb-3">
              <div className="flex gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className={`w-4 h-4 ${i < t.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-200'}`} />
                ))}
              </div>
              <div className="flex gap-2">
                <button onClick={() => toggleFeatured(t.id, t.is_featured)} className={`text-xs font-semibold px-2.5 py-1 rounded-full transition-colors ${t.is_featured ? 'bg-yellow-100 text-yellow-700' : 'bg-gray-100 text-gray-500 hover:bg-yellow-50'}`}>
                  {t.is_featured ? 'Featured' : 'Feature'}
                </button>
                <button onClick={() => toggleActive(t.id, t.is_active)} className={`text-xs font-semibold px-2.5 py-1 rounded-full ${t.is_active ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-600'}`}>
                  {t.is_active ? 'Active' : 'Hidden'}
                </button>
              </div>
            </div>
            <p className="text-sm text-gray-600 italic mb-4">"{t.content_en}"</p>
            <div className="font-semibold text-[#111827] text-sm">{t.customer_name}</div>
            {t.company_name && <div className="text-xs text-gray-400">{t.company_name}</div>}
          </div>
        ))
      )}
    </div>
  );
}
