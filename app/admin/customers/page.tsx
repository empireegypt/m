'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { Search, Users } from 'lucide-react';
import { Input } from '@/components/ui/input';

export default function AdminCustomers() {
  const [customers, setCustomers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    let query = supabase.from('customers').select('*').order('created_at', { ascending: false });
    if (search) query = query.or(`full_name.ilike.%${search}%,phone.ilike.%${search}%`);
    query.then(({ data }) => { if (data) setCustomers(data); setLoading(false); });
  }, [search]);

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
        <div className="relative max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search customers..." className="pl-10" />
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                {['Customer', 'Phone', 'Orders', 'Total Spent', 'Joined'].map((h) => (
                  <th key={h} className="px-5 py-3.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {loading ? (
                Array.from({ length: 8 }).map((_, i) => (
                  <tr key={i}>{Array.from({ length: 5 }).map((_, j) => (<td key={j} className="px-5 py-4"><div className="h-4 rounded skeleton w-24" /></td>))}</tr>
                ))
              ) : customers.length === 0 ? (
                <tr><td colSpan={5} className="px-5 py-12 text-center">
                  <Users className="w-8 h-8 text-gray-200 mx-auto mb-2" />
                  <span className="text-gray-400">No customers found</span>
                </td></tr>
              ) : (
                customers.map((c) => (
                  <tr key={c.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-gradient-to-br from-[#1E40AF] to-[#06B6D4] rounded-full flex items-center justify-center text-white text-sm font-bold">
                          {(c.full_name || 'U').charAt(0)}
                        </div>
                        <div>
                          <div className="font-semibold text-sm text-[#111827]">{c.full_name || 'Unknown'}</div>
                          <div className="text-xs text-gray-400">{c.company_name || ''}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-sm text-gray-600">{c.phone || '-'}</td>
                    <td className="px-5 py-4 text-sm text-gray-600">{c.total_orders || 0}</td>
                    <td className="px-5 py-4 font-semibold text-sm text-[#1E40AF]">AED {c.total_spent || 0}</td>
                    <td className="px-5 py-4 text-sm text-gray-400">{new Date(c.created_at).toLocaleDateString()}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
