'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import Link from 'next/link';
import {
  ShoppingBag,
  FileText,
  ImageIcon,
  Users,
  TrendingUp,
  DollarSign,
  Package,
  MessageSquare,
  ArrowUpRight,
  Clock,
  CheckCircle,
  AlertCircle,
} from 'lucide-react';

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    orders: 0,
    quotes: 0,
    designs: 0,
    customers: 0,
    messages: 0,
    revenue: 0,
    pending_orders: 0,
    new_quotes: 0,
  });
  const [recentOrders, setRecentOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      supabase.from('orders').select('id, total, status', { count: 'exact' }),
      supabase.from('quotes').select('id, status', { count: 'exact' }),
      supabase.from('designs').select('id', { count: 'exact' }),
      supabase.from('customers').select('id', { count: 'exact' }),
      supabase.from('contact_messages').select('id', { count: 'exact' }),
      supabase.from('orders').select('id, order_number, status, total, created_at').order('created_at', { ascending: false }).limit(5),
    ]).then(([orders, quotes, designs, customers, messages, recentOrdersRes]) => {
      const revenue = (orders.data || []).reduce((s: number, o: any) => s + (o.total || 0), 0);
      const pendingOrders = (orders.data || []).filter((o: any) => ['new', 'pending'].includes(o.status)).length;
      const newQuotes = (quotes.data || []).filter((q: any) => q.status === 'new').length;

      setStats({
        orders: orders.count || 0,
        quotes: quotes.count || 0,
        designs: designs.count || 0,
        customers: customers.count || 0,
        messages: messages.count || 0,
        revenue,
        pending_orders: pendingOrders,
        new_quotes: newQuotes,
      });

      if (recentOrdersRes.data) setRecentOrders(recentOrdersRes.data);
      setLoading(false);
    });
  }, []);

  const statCards = [
    { label: 'Total Orders', value: stats.orders, icon: ShoppingBag, color: 'text-blue-600 bg-blue-50', href: '/admin/orders', badge: stats.pending_orders ? `${stats.pending_orders} new` : null },
    { label: 'Revenue', value: `AED ${stats.revenue.toLocaleString()}`, icon: DollarSign, color: 'text-green-600 bg-green-50', href: '/admin/orders' },
    { label: 'Quote Requests', value: stats.quotes, icon: FileText, color: 'text-purple-600 bg-purple-50', href: '/admin/quotes', badge: stats.new_quotes ? `${stats.new_quotes} new` : null },
    { label: 'Designs', value: stats.designs.toLocaleString(), icon: ImageIcon, color: 'text-cyan-600 bg-cyan-50', href: '/admin/designs' },
    { label: 'Customers', value: stats.customers.toLocaleString(), icon: Users, color: 'text-orange-600 bg-orange-50', href: '/admin/customers' },
    { label: 'Messages', value: stats.messages, icon: MessageSquare, color: 'text-pink-600 bg-pink-50', href: '/admin/messages' },
  ];

  const statusColors: Record<string, string> = {
    new: 'bg-blue-100 text-blue-700',
    pending: 'bg-yellow-100 text-yellow-700',
    approved: 'bg-green-100 text-green-700',
    processing: 'bg-orange-100 text-orange-700',
    printing: 'bg-purple-100 text-purple-700',
    shipped: 'bg-indigo-100 text-indigo-700',
    completed: 'bg-green-100 text-green-800',
    cancelled: 'bg-red-100 text-red-700',
  };

  return (
    <div className="space-y-8">
      {/* Welcome */}
      <div>
        <h1 className="text-2xl font-bold text-[#111827]">Dashboard Overview</h1>
        <p className="text-gray-500 mt-1">Welcome back! Here's what's happening today.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {statCards.map(({ label, value, icon: Icon, color, href, badge }) => (
          <Link key={label} href={href}>
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 group cursor-pointer">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="flex items-center gap-2">
                  {badge && (
                    <span className="bg-red-100 text-red-600 text-xs font-bold px-2 py-0.5 rounded-full">
                      {badge}
                    </span>
                  )}
                  <ArrowUpRight className="w-4 h-4 text-gray-300 group-hover:text-[#1E40AF] transition-colors" />
                </div>
              </div>
              <div className="text-2xl font-bold text-[#111827]">{loading ? '...' : value}</div>
              <div className="text-sm text-gray-500 mt-1">{label}</div>
            </div>
          </Link>
        ))}
      </div>

      {/* Recent Orders */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm">
        <div className="px-6 py-5 border-b border-gray-50 flex items-center justify-between">
          <h2 className="font-bold text-[#111827]">Recent Orders</h2>
          <Link href="/admin/orders" className="text-sm text-[#1E40AF] hover:underline">View All</Link>
        </div>
        <div className="divide-y divide-gray-50">
          {loading ? (
            Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="px-6 py-4 flex items-center justify-between">
                <div className="h-4 w-32 rounded skeleton" />
                <div className="h-4 w-20 rounded skeleton" />
              </div>
            ))
          ) : recentOrders.length === 0 ? (
            <div className="px-6 py-12 text-center text-gray-400">No orders yet</div>
          ) : (
            recentOrders.map((order) => (
              <div key={order.id} className="px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center">
                    <Package className="w-4 h-4 text-blue-600" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-[#111827]">{order.order_number}</div>
                    <div className="text-xs text-gray-400">{new Date(order.created_at).toLocaleDateString()}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${statusColors[order.status] || 'bg-gray-100 text-gray-600'}`}>
                    {order.status}
                  </span>
                  <span className="font-bold text-sm text-[#1E40AF]">AED {order.total}</span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Quick actions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Add Design', href: '/admin/designs/new', icon: ImageIcon, color: 'bg-[#1E40AF]' },
          { label: 'View Quotes', href: '/admin/quotes', icon: FileText, color: 'bg-[#06B6D4]' },
          { label: 'Manage Orders', href: '/admin/orders', icon: ShoppingBag, color: 'bg-[#111827]' },
          { label: 'View Messages', href: '/admin/messages', icon: MessageSquare, color: 'bg-green-600' },
        ].map(({ label, href, icon: Icon, color }) => (
          <Link key={label} href={href}>
            <div className={`${color} text-white rounded-2xl p-5 hover:opacity-90 transition-opacity cursor-pointer flex items-center gap-3`}>
              <Icon className="w-5 h-5" />
              <span className="font-semibold text-sm">{label}</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
