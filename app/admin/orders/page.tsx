'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { Package, Search, Filter, Eye } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

const statuses = ['new', 'pending', 'approved', 'processing', 'printing', 'shipped', 'delivered', 'completed', 'cancelled'];

const statusColors: Record<string, string> = {
  new: 'bg-blue-100 text-blue-700',
  pending: 'bg-yellow-100 text-yellow-700',
  approved: 'bg-green-100 text-green-700',
  processing: 'bg-orange-100 text-orange-700',
  printing: 'bg-purple-100 text-purple-700',
  shipped: 'bg-indigo-100 text-indigo-700',
  delivered: 'bg-teal-100 text-teal-700',
  completed: 'bg-green-100 text-green-800',
  cancelled: 'bg-red-100 text-red-700',
};

export default function AdminOrders() {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [selected, setSelected] = useState<any | null>(null);

  useEffect(() => {
    let query = supabase
      .from('orders')
      .select('*, order_items(*)')
      .order('created_at', { ascending: false });

    if (filterStatus) query = query.eq('status', filterStatus);
    if (search) query = query.or(`order_number.ilike.%${search}%,guest_email.ilike.%${search}%`);

    query.then(({ data }) => { if (data) setOrders(data); setLoading(false); });
  }, [search, filterStatus]);

  const updateStatus = async (orderId: string, status: string) => {
    const { error } = await supabase.from('orders').update({ status }).eq('id', orderId);
    if (!error) {
      setOrders((prev) => prev.map((o) => o.id === orderId ? { ...o, status } : o));
      if (selected?.id === orderId) setSelected((p: any) => ({ ...p, status }));
      toast.success(`Order status updated to ${status}`);
    }
  };

  return (
    <div className="space-y-6">
      {/* Filters */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex flex-wrap gap-4">
        <div className="flex-1 min-w-48 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search orders..." className="pl-10" />
        </div>
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="px-4 py-2 border border-gray-200 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
        >
          <option value="">All Statuses</option>
          {statuses.map((s) => <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
        </select>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                {['Order #', 'Customer', 'Status', 'Items', 'Total', 'Date', 'Actions'].map((h) => (
                  <th key={h} className="px-5 py-3.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {loading ? (
                Array.from({ length: 8 }).map((_, i) => (
                  <tr key={i}>
                    {Array.from({ length: 7 }).map((_, j) => (
                      <td key={j} className="px-5 py-4">
                        <div className="h-4 rounded skeleton w-20" />
                      </td>
                    ))}
                  </tr>
                ))
              ) : orders.length === 0 ? (
                <tr><td colSpan={7} className="px-5 py-12 text-center text-gray-400">No orders found</td></tr>
              ) : (
                orders.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-4 font-semibold text-sm text-[#111827]">{order.order_number}</td>
                    <td className="px-5 py-4 text-sm text-gray-600">{order.guest_name || order.guest_email || 'Account User'}</td>
                    <td className="px-5 py-4">
                      <select
                        value={order.status}
                        onChange={(e) => updateStatus(order.id, e.target.value)}
                        className={`text-xs font-semibold px-2.5 py-1.5 rounded-full border-0 cursor-pointer ${statusColors[order.status] || 'bg-gray-100 text-gray-600'}`}
                      >
                        {statuses.map((s) => <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
                      </select>
                    </td>
                    <td className="px-5 py-4 text-sm text-gray-600">{order.order_items?.length || 0}</td>
                    <td className="px-5 py-4 font-bold text-sm text-[#1E40AF]">AED {order.total}</td>
                    <td className="px-5 py-4 text-sm text-gray-400">{new Date(order.created_at).toLocaleDateString()}</td>
                    <td className="px-5 py-4">
                      <button onClick={() => setSelected(order)} className="text-[#1E40AF] hover:text-[#1d4ed8] p-1.5 rounded-lg hover:bg-blue-50 transition-colors">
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

      {/* Order Detail Modal */}
      {selected && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setSelected(null)}>
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="p-6 border-b border-gray-100 flex justify-between items-center">
              <h2 className="font-bold text-lg text-[#111827]">Order {selected.order_number}</h2>
              <button onClick={() => setSelected(null)} className="text-gray-400 hover:text-gray-600">✕</button>
            </div>
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div><span className="text-gray-400">Customer:</span> <span className="font-medium">{selected.guest_name || 'Account user'}</span></div>
                <div><span className="text-gray-400">Email:</span> <span className="font-medium">{selected.guest_email || '-'}</span></div>
                <div><span className="text-gray-400">Phone:</span> <span className="font-medium">{selected.guest_phone || '-'}</span></div>
                <div><span className="text-gray-400">Status:</span>
                  <span className={`ml-2 px-2 py-0.5 rounded-full text-xs font-semibold ${statusColors[selected.status]}`}>{selected.status}</span>
                </div>
                <div><span className="text-gray-400">City:</span> <span className="font-medium">{selected.shipping_city || '-'}</span></div>
                <div><span className="text-gray-400">Date:</span> <span className="font-medium">{new Date(selected.created_at).toLocaleString()}</span></div>
              </div>

              <div className="border-t border-gray-100 pt-4">
                <h3 className="font-semibold text-sm text-gray-700 mb-3">Order Items</h3>
                {selected.order_items?.map((item: any) => (
                  <div key={item.id} className="flex justify-between items-center py-2 border-b border-gray-50 text-sm">
                    <div>
                      <div className="font-medium text-gray-800">{item.title}</div>
                      <div className="text-gray-400 text-xs">{item.width_cm}×{item.height_cm}cm × {item.quantity}</div>
                    </div>
                    <div className="font-semibold text-[#1E40AF]">AED {item.total_price}</div>
                  </div>
                ))}
              </div>

              <div className="border-t border-gray-100 pt-4 space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-gray-500">Subtotal</span><span>AED {selected.subtotal}</span></div>
                <div className="flex justify-between"><span className="text-gray-500">Shipping</span><span>AED {selected.shipping_cost}</span></div>
                <div className="flex justify-between"><span className="text-gray-500">Tax (5%)</span><span>AED {selected.tax_amount}</span></div>
                <div className="flex justify-between font-bold text-base border-t pt-2 mt-2"><span>Total</span><span className="text-[#1E40AF]">AED {selected.total}</span></div>
              </div>

              <div className="flex gap-3 pt-2">
                {statuses.slice(0, 6).map((s) => (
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
