'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { Pencil, Package } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function AdminMaterials() {
  const [materials, setMaterials] = useState<any[]>([]);
  const [editing, setEditing] = useState<any | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    supabase.from('materials').select('*').order('sort_order')
      .then(({ data }) => { if (data) setMaterials(data); });
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const { error } = await supabase.from('materials').update({
      price_per_sqm: editing.price_per_sqm,
      max_width_cm: editing.max_width_cm,
      max_height_cm: editing.max_height_cm,
      description_en: editing.description_en,
      is_active: editing.is_active,
    }).eq('id', editing.id);
    if (!error) {
      setMaterials((prev) => prev.map((m) => m.id === editing.id ? { ...m, ...editing } : m));
      toast.success('Material updated!');
      setEditing(null);
    }
    setSaving(false);
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {materials.map((mat) => (
          <div key={mat.id} className={`bg-white rounded-2xl border border-gray-100 shadow-sm p-6 ${!mat.is_active ? 'opacity-60' : ''}`}>
            <div className="flex items-start justify-between mb-4">
              <div className="w-10 h-10 bg-[#1E40AF]/10 rounded-xl flex items-center justify-center">
                <Package className="w-5 h-5 text-[#1E40AF]" />
              </div>
              <button onClick={() => setEditing({ ...mat })} className="text-gray-400 hover:text-[#1E40AF] p-1.5 rounded-lg hover:bg-blue-50 transition-colors">
                <Pencil className="w-4 h-4" />
              </button>
            </div>
            <h3 className="font-bold text-[#111827] mb-1">{mat.name_en}</h3>
            <p className="text-xs text-gray-500 mb-4">{mat.name_ar}</p>
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="bg-gray-50 rounded-lg p-2">
                <div className="text-xs text-gray-400">Price/m²</div>
                <div className="font-bold text-sm text-[#1E40AF]">{mat.price_per_sqm}</div>
              </div>
              <div className="bg-gray-50 rounded-lg p-2">
                <div className="text-xs text-gray-400">Max W</div>
                <div className="font-bold text-sm text-gray-700">{mat.max_width_cm}cm</div>
              </div>
              <div className="bg-gray-50 rounded-lg p-2">
                <div className="text-xs text-gray-400">Max H</div>
                <div className="font-bold text-sm text-gray-700">{mat.max_height_cm}cm</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {editing && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setEditing(null)}>
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full" onClick={(e) => e.stopPropagation()}>
            <div className="p-6 border-b border-gray-100 flex justify-between items-center">
              <h2 className="font-bold text-[#111827]">Edit: {editing.name_en}</h2>
              <button onClick={() => setEditing(null)} className="text-gray-400 hover:text-gray-600">✕</button>
            </div>
            <form onSubmit={handleSave} className="p-6 space-y-4">
              <div>
                <label className="label-field">Price per m² (AED)</label>
                <Input type="number" value={editing.price_per_sqm} onChange={(e) => setEditing((p: any) => ({ ...p, price_per_sqm: parseFloat(e.target.value) }))} min="0" step="0.01" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label-field">Max Width (cm)</label>
                  <Input type="number" value={editing.max_width_cm} onChange={(e) => setEditing((p: any) => ({ ...p, max_width_cm: parseInt(e.target.value) }))} min="1" />
                </div>
                <div>
                  <label className="label-field">Max Height (cm)</label>
                  <Input type="number" value={editing.max_height_cm} onChange={(e) => setEditing((p: any) => ({ ...p, max_height_cm: parseInt(e.target.value) }))} min="1" />
                </div>
              </div>
              <div>
                <label className="label-field">Description (EN)</label>
                <Input value={editing.description_en || ''} onChange={(e) => setEditing((p: any) => ({ ...p, description_en: e.target.value }))} />
              </div>
              <div className="flex items-center gap-3">
                <button type="button" onClick={() => setEditing((p: any) => ({ ...p, is_active: !p.is_active }))}
                  className={`relative w-11 h-6 rounded-full transition-colors ${editing.is_active ? 'bg-green-500' : 'bg-gray-200'}`}>
                  <span className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${editing.is_active ? 'left-5.5' : 'left-0.5'}`} />
                </button>
                <span className="text-sm text-gray-600">Active</span>
              </div>
              <div className="flex gap-3 pt-2">
                <Button type="button" variant="outline" onClick={() => setEditing(null)} className="flex-1">Cancel</Button>
                <Button type="submit" disabled={saving} className="flex-1 bg-[#1E40AF] text-white">
                  {saving ? 'Saving...' : 'Save Changes'}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
