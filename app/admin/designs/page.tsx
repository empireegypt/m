'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import { Plus, Search, Pencil, Trash2, Eye, Star, StarOff } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

export default function AdminDesigns() {
  const [designs, setDesigns] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filterCat, setFilterCat] = useState('');

  const loadDesigns = () => {
    let query = supabase
      .from('designs')
      .select('*, categories(name_en)')
      .order('created_at', { ascending: false });

    if (search) query = query.or(`title_en.ilike.%${search}%,title_ar.ilike.%${search}%`);
    if (filterCat) query = query.eq('category_id', filterCat);

    query.then(({ data }) => { if (data) setDesigns(data); setLoading(false); });
  };

  useEffect(() => {
    supabase.from('categories').select('*').order('sort_order').then(({ data }) => { if (data) setCategories(data); });
  }, []);

  useEffect(() => { loadDesigns(); }, [search, filterCat]);

  const toggleFeatured = async (id: string, current: boolean) => {
    const { error } = await supabase.from('designs').update({ is_featured: !current }).eq('id', id);
    if (!error) {
      setDesigns((prev) => prev.map((d) => d.id === id ? { ...d, is_featured: !current } : d));
      toast.success(!current ? 'Design marked as featured' : 'Design unfeatured');
    }
  };

  const toggleActive = async (id: string, current: boolean) => {
    const { error } = await supabase.from('designs').update({ is_active: !current }).eq('id', id);
    if (!error) {
      setDesigns((prev) => prev.map((d) => d.id === id ? { ...d, is_active: !current } : d));
    }
  };

  const deleteDesign = async (id: string) => {
    if (!confirm('Delete this design? This cannot be undone.')) return;
    const { error } = await supabase.from('designs').delete().eq('id', id);
    if (!error) {
      setDesigns((prev) => prev.filter((d) => d.id !== id));
      toast.success('Design deleted');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div />
        <Link href="/admin/designs/new">
          <Button className="bg-[#1E40AF] text-white gap-2">
            <Plus className="w-4 h-4" /> Add Design
          </Button>
        </Link>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex flex-wrap gap-4">
        <div className="flex-1 min-w-48 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search designs..." className="pl-10" />
        </div>
        <select
          value={filterCat}
          onChange={(e) => setFilterCat(e.target.value)}
          className="px-4 py-2 border border-gray-200 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
        >
          <option value="">All Categories</option>
          {categories.map((c) => <option key={c.id} value={c.id}>{c.name_en}</option>)}
        </select>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {loading ? (
          Array.from({ length: 10 }).map((_, i) => <div key={i} className="aspect-square rounded-xl skeleton" />)
        ) : designs.length === 0 ? (
          <div className="col-span-full text-center py-12 text-gray-400">No designs found</div>
        ) : (
          designs.map((design) => (
            <div key={design.id} className={`group rounded-xl overflow-hidden bg-white border border-gray-100 shadow-sm transition-all hover:shadow-md ${!design.is_active ? 'opacity-50' : ''}`}>
              <div className="aspect-square overflow-hidden relative">
                <img
                  src={design.thumbnail_url || design.image_url}
                  alt={design.title_en}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100">
                  <Link href={`/designs/${design.slug}`} target="_blank">
                    <button className="w-8 h-8 bg-white rounded-full flex items-center justify-center hover:bg-blue-50 transition-colors">
                      <Eye className="w-4 h-4 text-gray-700" />
                    </button>
                  </Link>
                  <button
                    onClick={() => toggleFeatured(design.id, design.is_featured)}
                    className="w-8 h-8 bg-white rounded-full flex items-center justify-center hover:bg-yellow-50 transition-colors"
                  >
                    {design.is_featured ? <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" /> : <StarOff className="w-4 h-4 text-gray-400" />}
                  </button>
                  <button
                    onClick={() => deleteDesign(design.id)}
                    className="w-8 h-8 bg-white rounded-full flex items-center justify-center hover:bg-red-50 transition-colors"
                  >
                    <Trash2 className="w-4 h-4 text-red-400" />
                  </button>
                </div>
              </div>
              <div className="p-3">
                <p className="text-xs font-semibold text-gray-800 truncate">{design.title_en}</p>
                <div className="flex items-center justify-between mt-1">
                  <span className="text-xs text-gray-400">{design.categories?.name_en || 'Uncategorized'}</span>
                  <button
                    onClick={() => toggleActive(design.id, design.is_active)}
                    className={`text-xs font-semibold px-2 py-0.5 rounded-full transition-colors ${design.is_active ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}
                  >
                    {design.is_active ? 'Active' : 'Hidden'}
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
