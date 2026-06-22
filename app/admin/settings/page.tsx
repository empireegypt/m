'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';
import { Loader2 } from 'lucide-react';

export default function AdminSettings() {
  const [settings, setSettings] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    supabase.from('settings').select('*').then(({ data }) => {
      if (data) {
        const map: Record<string, string> = {};
        data.forEach((s: any) => { map[s.key] = s.value || ''; });
        setSettings(map);
      }
      setLoading(false);
    });
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const updates = Object.entries(settings).map(([key, value]) =>
      supabase.from('settings').upsert({ key, value }, { onConflict: 'key' })
    );
    await Promise.all(updates);
    toast.success('Settings saved!');
    setSaving(false);
  };

  const set = (key: string, value: string) => setSettings((p) => ({ ...p, [key]: value }));

  if (loading) return <div className="flex items-center justify-center py-20"><Loader2 className="w-6 h-6 animate-spin text-[#1E40AF]" /></div>;

  const groups = [
    {
      title: 'Company Information',
      fields: [
        { key: 'company_name_en', label: 'Company Name (EN)' },
        { key: 'company_name_ar', label: 'Company Name (AR)' },
        { key: 'company_email', label: 'Contact Email' },
        { key: 'company_phone', label: 'Phone Number' },
        { key: 'company_whatsapp', label: 'WhatsApp Number' },
        { key: 'company_address_en', label: 'Address (EN)' },
        { key: 'company_address_ar', label: 'Address (AR)' },
      ],
    },
    {
      title: 'Pricing Settings',
      fields: [
        { key: 'packaging_cost_per_sqm', label: 'Packaging Cost per m² (AED)' },
        { key: 'min_order_value', label: 'Minimum Order Value (AED)' },
        { key: 'vat_percent', label: 'VAT Percentage (%)' },
        { key: 'currency', label: 'Default Currency' },
      ],
    },
    {
      title: 'Social Media',
      fields: [
        { key: 'facebook_url', label: 'Facebook URL' },
        { key: 'instagram_url', label: 'Instagram URL' },
        { key: 'linkedin_url', label: 'LinkedIn URL' },
      ],
    },
  ];

  return (
    <form onSubmit={handleSave} className="space-y-6 max-w-3xl">
      {groups.map((group) => (
        <div key={group.title} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <h2 className="font-bold text-[#111827] mb-5">{group.title}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {group.fields.map(({ key, label }) => (
              <div key={key}>
                <label className="label-field">{label}</label>
                <Input value={settings[key] || ''} onChange={(e) => set(key, e.target.value)} />
              </div>
            ))}
          </div>
        </div>
      ))}

      <Button type="submit" disabled={saving} className="bg-[#1E40AF] text-white font-bold px-8 h-12 gap-2">
        {saving ? <><Loader2 className="w-4 h-4 animate-spin" /> Saving...</> : 'Save All Settings'}
      </Button>
    </form>
  );
}
