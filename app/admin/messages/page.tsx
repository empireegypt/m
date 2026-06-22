'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { MessageSquare, Eye } from 'lucide-react';
import { toast } from 'sonner';

export default function AdminMessages() {
  const [messages, setMessages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<any | null>(null);

  useEffect(() => {
    supabase.from('contact_messages').select('*').order('created_at', { ascending: false })
      .then(({ data }) => { if (data) setMessages(data); setLoading(false); });
  }, []);

  const markRead = async (id: string) => {
    await supabase.from('contact_messages').update({ status: 'read' }).eq('id', id);
    setMessages((prev) => prev.map((m) => m.id === id ? { ...m, status: 'read' } : m));
  };

  const statusColors: Record<string, string> = {
    new: 'bg-blue-100 text-blue-700',
    read: 'bg-gray-100 text-gray-600',
    replied: 'bg-green-100 text-green-700',
    archived: 'bg-red-100 text-red-600',
  };

  return (
    <div className="space-y-4">
      {loading ? (
        Array.from({ length: 6 }).map((_, i) => <div key={i} className="h-20 rounded-2xl skeleton" />)
      ) : messages.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-12 text-center text-gray-400">
          <MessageSquare className="w-10 h-10 mx-auto mb-3 text-gray-200" />
          No messages yet
        </div>
      ) : (
        messages.map((msg) => (
          <div
            key={msg.id}
            className={`bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex items-start justify-between gap-4 cursor-pointer hover:shadow-md transition-all ${msg.status === 'new' ? 'border-l-4 border-l-[#1E40AF]' : ''}`}
            onClick={() => { setSelected(msg); if (msg.status === 'new') markRead(msg.id); }}
          >
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="font-bold text-[#111827]">{msg.name}</span>
                <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${statusColors[msg.status]}`}>{msg.status}</span>
              </div>
              <p className="text-sm text-gray-500">{msg.email} {msg.phone ? `· ${msg.phone}` : ''}</p>
              {msg.subject && <p className="text-sm font-medium text-gray-700 mt-1">{msg.subject}</p>}
              <p className="text-sm text-gray-400 mt-1 truncate">{msg.message}</p>
            </div>
            <div className="text-xs text-gray-400 shrink-0">
              {new Date(msg.created_at).toLocaleDateString()}
            </div>
          </div>
        ))
      )}

      {selected && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setSelected(null)}>
          <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full" onClick={(e) => e.stopPropagation()}>
            <div className="p-6 border-b border-gray-100 flex justify-between items-center">
              <h2 className="font-bold text-[#111827]">Message from {selected.name}</h2>
              <button onClick={() => setSelected(null)} className="text-gray-400 hover:text-gray-600">✕</button>
            </div>
            <div className="p-6 space-y-3 text-sm">
              <div className="grid grid-cols-2 gap-3">
                <div><span className="text-gray-400">Email:</span><br /><span className="font-medium">{selected.email}</span></div>
                <div><span className="text-gray-400">Phone:</span><br /><span className="font-medium">{selected.phone || '-'}</span></div>
                {selected.subject && <div className="col-span-2"><span className="text-gray-400">Subject:</span><br /><span className="font-medium">{selected.subject}</span></div>}
              </div>
              <div>
                <span className="text-gray-400">Message:</span>
                <div className="mt-2 p-4 bg-gray-50 rounded-xl text-gray-700 leading-relaxed">{selected.message}</div>
              </div>
              <div className="text-xs text-gray-400">{new Date(selected.created_at).toLocaleString()}</div>
              <a href={`mailto:${selected.email}`} className="block">
                <button className="w-full bg-[#1E40AF] text-white font-semibold py-2.5 rounded-xl hover:bg-[#1d4ed8] transition-colors">
                  Reply via Email
                </button>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
