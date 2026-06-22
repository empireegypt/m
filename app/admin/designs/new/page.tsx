'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';
import { ArrowLeft, Loader2 } from 'lucide-react';
import Link from 'next/link';

function slugify(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

export default function NewDesignPage() {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [categories, setCategories] = useState<any[]>([]);
  const [form, setForm] = useState({
    title_en: '', title_ar: '', slug: '',
    description_en: '', description_ar: '',
    image_url: '', thumbnail_url: '',
    category_id: '', dpi: '300',
    is_featured: false, is_active: true,
    seo_title_en: '', seo_description_en: '',
  });

  useEffect(() => {
    supabase.from('categories').select('*').order('sort_order').then(({ data }) => { if (data) setCategories(data); });
  }, []);

  const set = (f: string, v: any) => setForm((p) => ({ ...p, [f]: v }));

  const handleImageUrl = async (url: string) => {
    set('image_url', url);
    if (!url) return;
    const img = new Image();
    img.onload = () => {
      const w = img.naturalWidth;
      const h = img.naturalHeight;
      set('aspect_ratio', w / h);
    };
    img.src = url;
  };

  const handleTitleEnChange = (v: string) => {
    set('title_en', v);
    set('slug', slugify(v));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title_en || !form.image_url) {
      toast.error('Title (EN) and Image URL are required');
      return;
    }
    setSaving(true);

    const { error } = await supabase.from('designs').insert({
      title_en: form.title_en,
      title_ar: form.title_ar || form.title_en,
      slug: form.slug || slugify(form.title_en),
      description_en: form.description_en || null,
      description_ar: form.description_ar || null,
      image_url: form.image_url,
      thumbnail_url: form.thumbnail_url || form.image_url,
      category_id: form.category_id || null,
      dpi: parseInt(form.dpi) || 300,
      is_featured: form.is_featured,
      is_active: form.is_active,
      seo_title_en: form.seo_title_en || null,
      seo_description_en: form.seo_description_en || null,
    });

    if (error) {
      toast.error(error.message);
    } else {
      toast.success('Design saved!');
      router.push('/admin/designs');
    }
    setSaving(false);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <Link href="/admin/designs">
          <Button variant="ghost" size="sm" className="gap-2"><ArrowLeft className="w-4 h-4" /> Back</Button>
        </Link>
        <h1 className="text-xl font-bold text-[#111827]">Add New Design</h1>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main fields */}
          <div className="lg:col-span-2 space-y-5 bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h2 className="font-bold text-gray-700 mb-4">Design Details</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="label-field">Title (English) *</label>
                <Input value={form.title_en} onChange={(e) => handleTitleEnChange(e.target.value)} required placeholder="Golden Flower Art" />
              </div>
              <div>
                <label className="label-field">Title (Arabic)</label>
                <Input value={form.title_ar} onChange={(e) => set('title_ar', e.target.value)} placeholder="فن الزهرة الذهبية" />
              </div>
            </div>

            <div>
              <label className="label-field">Slug</label>
              <Input value={form.slug} onChange={(e) => set('slug', e.target.value)} placeholder="golden-flower-art" />
            </div>

            <div>
              <label className="label-field">Image URL *</label>
              <Input value={form.image_url} onChange={(e) => handleImageUrl(e.target.value)} required placeholder="https://images.pexels.com/..." />
            </div>

            <div>
              <label className="label-field">Thumbnail URL</label>
              <Input value={form.thumbnail_url} onChange={(e) => set('thumbnail_url', e.target.value)} placeholder="Leave blank to use image URL" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="label-field">Description (EN)</label>
                <textarea value={form.description_en} onChange={(e) => set('description_en', e.target.value)} rows={3} className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1E40AF] resize-none text-sm" placeholder="English description..." />
              </div>
              <div>
                <label className="label-field">Description (AR)</label>
                <textarea value={form.description_ar} onChange={(e) => set('description_ar', e.target.value)} rows={3} className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1E40AF] resize-none text-sm" placeholder="الوصف بالعربية..." dir="rtl" />
              </div>
            </div>

            <h3 className="font-semibold text-gray-700 pt-2">SEO</h3>
            <div>
              <label className="label-field">SEO Title</label>
              <Input value={form.seo_title_en} onChange={(e) => set('seo_title_en', e.target.value)} placeholder="SEO optimized title" />
            </div>
            <div>
              <label className="label-field">SEO Description</label>
              <Input value={form.seo_description_en} onChange={(e) => set('seo_description_en', e.target.value)} placeholder="SEO meta description" />
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-5">
            {/* Preview */}
            {form.image_url && (
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="p-4 border-b border-gray-50">
                  <span className="text-sm font-semibold text-gray-700">Preview</span>
                </div>
                <div className="aspect-square">
                  <img src={form.image_url} alt="Preview" className="w-full h-full object-cover" onError={() => {}} />
                </div>
              </div>
            )}

            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 space-y-4">
              <h2 className="font-bold text-gray-700">Settings</h2>

              <div>
                <label className="label-field">Category</label>
                <select
                  value={form.category_id}
                  onChange={(e) => set('category_id', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1E40AF] text-sm bg-white"
                >
                  <option value="">Select category</option>
                  {categories.map((c) => <option key={c.id} value={c.id}>{c.name_en}</option>)}
                </select>
              </div>

              <div>
                <label className="label-field">DPI</label>
                <Input type="number" value={form.dpi} onChange={(e) => set('dpi', e.target.value)} min="72" />
              </div>

              <div className="flex items-center justify-between">
                <label className="text-sm font-semibold text-gray-700">Featured</label>
                <button
                  type="button"
                  onClick={() => set('is_featured', !form.is_featured)}
                  className={`relative w-11 h-6 rounded-full transition-colors ${form.is_featured ? 'bg-[#1E40AF]' : 'bg-gray-200'}`}
                >
                  <span className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${form.is_featured ? 'translate-x-5.5 left-0.5' : 'left-0.5'}`} />
                </button>
              </div>

              <div className="flex items-center justify-between">
                <label className="text-sm font-semibold text-gray-700">Active</label>
                <button
                  type="button"
                  onClick={() => set('is_active', !form.is_active)}
                  className={`relative w-11 h-6 rounded-full transition-colors ${form.is_active ? 'bg-green-500' : 'bg-gray-200'}`}
                >
                  <span className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${form.is_active ? 'translate-x-5.5 left-0.5' : 'left-0.5'}`} />
                </button>
              </div>

              <Button type="submit" disabled={saving} className="w-full bg-[#1E40AF] text-white font-bold h-12 gap-2">
                {saving ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Save Design'}
              </Button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
