'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { Eye, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';

const quoteStatuses = ['new', 'reviewing', 'quoted', 'accepted', 'rejected'];
const statusColors: Record<string, string> = {
  new: 'bg-blue-100 text-blue-700',
  reviewing: 'bg-yellow-100 text-yellow-700',
  quoted: 'bg-purple-100 text-purple-700',
  accepted: 'bg-green-100 text-green-700',
  rejected: 'bg-red-100 text-red-700',
};

export default function AdminQuotes() {
  const [quotes, setQuotes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<any | null>(null);

  useEffect(() => {
    let query = supabase.from('quotes').select('*, materials(name_en)').order('created_at', { ascending: false });
    if (search) query = query.or(`name.ilike.%${search}%,email.ilike.%${search}%`);
    query.then(({ data }) => { if (data) setQuotes(data); setLoading(false); });
  }, [search]);

  const updateStatus = async (id: string, status: string) => {
    const { error } = await supabase.from('quotes').update({ status }).eq('id', id);
    if (!error) {
      setQuotes((prev) => prev.map((q) => q.id === id ? { ...q, status } : q));
      if (selected?.id === id) setSelected((p: any) => ({ ...p, status }));
      toast.success('Quote status updated');
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
        <div className="relative max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search quotes..." className="pl-10" />
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                {['Quote #', 'Name', 'Email', 'Material', 'Status', 'Date', 'Actions'].map((h) => (
                  <th key={h} className="px-5 py-3.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {loading ? (
                Array.from({ length: 6 }).map((_, i) => (
                  <tr key={i}>{Array.from({ length: 7 }).map((_, j) => (<td key={j} className="px-5 py-4"><div className="h-4 rounded skeleton w-20" /></td>))}</tr>
                ))
              ) : quotes.length === 0 ? (
                <tr><td colSpan={7} className="px-5 py-12 text-center text-gray-400">No quotes found</td></tr>
              ) : (
                quotes.map((q) => (
                  <tr key={q.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-4 font-semibold text-sm text-[#111827]">{q.quote_number}</td>
                    <td className="px-5 py-4 text-sm text-gray-700">{q.name}</td>
                    <td className="px-5 py-4 text-sm text-gray-500">{q.email}</td>
                    <td className="px-5 py-4 text-sm text-gray-500">{q.materials?.name_en || '-'}</td>
                    <td className="px-5 py-4">
                      <select
                        value={q.status}
                        onChange={(e) => updateStatus(q.id, e.target.value)}
                        className={`text-xs font-semibold px-2.5 py-1.5 rounded-full border-0 cursor-pointer ${statusColors[q.status]}`}
                      >
                        {quoteStatuses.map((s) => <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
                      </select>
                    </td>
                    <td className="px-5 py-4 text-sm text-gray-400">{new Date(q.created_at).toLocaleDateString()}</td>
                    <td className="px-5 py-4">
                      <button onClick={() => setSelected(q)} className="text-[#1E40AF] hover:text-[#1d4ed8] p-1.5 rounded-lg hover:bg-blue-50 transition-colors">
                        <Eye className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detail Modal */}
      {selected && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setSelected(null)}>
          <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="p-6 border-b border-gray-100 flex justify-between items-center">
              <h2 className="font-bold text-lg text-[#111827]">Quote {selected.quote_number}</h2>
              <button onClick={() => setSelected(null)} className="text-gray-400 hover:text-gray-600">✕</button>
            </div>
            <div className="p-6 space-y-4 text-sm">
              <div className="grid grid-cols-2 gap-3">
                <div><span className="text-gray-400">Name:</span><br /><span className="font-medium">{selected.name}</span></div>
                <div><span className="text-gray-400">Email:</span><br /><span className="font-medium">{selected.email}</span></div>
                <div><span className="text-gray-400">Phone:</span><br /><span className="font-medium">{selected.phone}</span></div>
                <div><span className="text-gray-400">Company:</span><br /><span className="font-medium">{selected.company_name || '-'}</span></div>
                <div><span className="text-gray-400">Quantity:</span><br /><span className="font-medium">{selected.quantity || '-'}</span></div>
                <div><span className="text-gray-400">Budget:</span><br /><span className="font-medium">{selected.budget_range || '-'}</span></div>
              </div>
              <div>
                <span className="text-gray-400">Project Description:</span>
                <p className="mt-1 p-3 bg-gray-50 rounded-lg">{selected.project_description}</p>
              </div>
              <div className="flex gap-2 flex-wrap">
                {quoteStatuses.map((s) => (
                  <button
                    key={s}
                    onClick={() => updateStatus(selected.id, s)}
                    className={`text-xs font-semibold px-3 py-1.5 rounded-lg transition-all ${selected.status === s ? 'bg-[#1E40AF] text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                  >
                    {s.charAt(0).toUpperCase() + s.slice(1)}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
