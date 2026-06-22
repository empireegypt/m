'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { toast } from 'sonner';
import { HelpCircle } from 'lucide-react';

export default function AdminFAQs() {
  const [faqs, setFaqs] = useState<any[]>([]);

  useEffect(() => {
    supabase.from('faqs').select('*').order('sort_order')
      .then(({ data }) => { if (data) setFaqs(data); });
  }, []);

  const toggle = async (id: string, current: boolean) => {
    await supabase.from('faqs').update({ is_active: !current }).eq('id', id);
    setFaqs((prev) => prev.map((f) => f.id === id ? { ...f, is_active: !current } : f));
    toast.success('Updated');
  };

  return (
    <div className="space-y-3">
      {faqs.map((faq) => (
        <div key={faq.id} className={`bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex items-start justify-between gap-4 ${!faq.is_active ? 'opacity-60' : ''}`}>
          <div className="flex items-start gap-3 flex-1">
            <HelpCircle className="w-5 h-5 text-[#1E40AF] mt-0.5 shrink-0" />
            <div>
              <p className="font-semibold text-sm text-[#111827]">{faq.question_en}</p>
              <p className="text-xs text-gray-500 mt-1 line-clamp-2">{faq.answer_en}</p>
            </div>
          </div>
          <button
            onClick={() => toggle(faq.id, faq.is_active)}
            className={`text-xs font-semibold px-3 py-1.5 rounded-full shrink-0 transition-colors ${faq.is_active ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-600'}`}
          >
            {faq.is_active ? 'Active' : 'Hidden'}
          </button>
        </div>
      ))}
    </div>
  );
}
