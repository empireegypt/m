'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { Briefcase } from 'lucide-react';

export default function AdminPortfolio() {
  const [items, setItems] = useState<any[]>([]);

  useEffect(() => {
    supabase.from('portfolio_items').select('*').order('sort_order')
      .then(({ data }) => { if (data) setItems(data); });
  }, []);

  const toggle = async (id: string, field: string, current: boolean) => {
    await supabase.from('portfolio_items').update({ [field]: !current }).eq('id', id);
    setItems((prev) => prev.map((p) => p.id === id ? { ...p, [field]: !current } : p));
  };

  if (items.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-12 text-center">
        <Briefcase className="w-10 h-10 text-gray-200 mx-auto mb-3" />
        <p className="text-gray-400">No portfolio items yet</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      {items.map((item) => (
        <div key={item.id} className={`bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden ${!item.is_active ? 'opacity-60' : ''}`}>
          {item.images?.[0] && (
            <div className="aspect-video overflow-hidden">
              <img src={item.images[0]} alt={item.title_en} className="w-full h-full object-cover" />
            </div>
          )}
          <div className="p-4">
            <h3 className="font-bold text-sm text-[#111827] mb-1">{item.title_en}</h3>
            {item.client_name && <p className="text-xs text-gray-400">{item.client_name}</p>}
            <div className="flex gap-2 mt-3">
              <button onClick={() => toggle(item.id, 'is_featured', item.is_featured)}
                className={`text-xs font-semibold px-2.5 py-1 rounded-full transition-colors ${item.is_featured ? 'bg-yellow-100 text-yellow-700' : 'bg-gray-100 text-gray-500'}`}>
                {item.is_featured ? 'Featured' : 'Feature'}
              </button>
              <button onClick={() => toggle(item.id, 'is_active', item.is_active)}
                className={`text-xs font-semibold px-2.5 py-1 rounded-full ${item.is_active ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-600'}`}>
                {item.is_active ? 'Active' : 'Hidden'}
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
