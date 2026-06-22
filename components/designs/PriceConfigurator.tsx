'use client';

import { useState, useEffect, useCallback } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { useCart } from '@/context/CartContext';
import { supabase } from '@/lib/supabase';
import { Material, PrintingType, PrintSize, Design } from '@/lib/types';
import {
  generateCompatibleSizes,
  calculatePrice,
  formatPrice,
  validateCustomSize,
} from '@/lib/pricing';
import {
  Package,
  Printer,
  Ruler,
  Hash,
  ShoppingCart,
  FileText,
  Check,
  ChevronDown,
  Info,
  Truck,
  DollarSign,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';
import Link from 'next/link';

interface Props {
  design: Design;
}

export default function PriceConfigurator({ design }: Props) {
  const { lang, t } = useLanguage();
  const { addItem } = useCart();
  const [materials, setMaterials] = useState<Material[]>([]);
  const [printingTypes, setPrintingTypes] = useState<PrintingType[]>([]);
  const [selectedMaterial, setSelectedMaterial] = useState<Material | null>(null);
  const [selectedPrinting, setSelectedPrinting] = useState<PrintingType | null>(null);
  const [sizes, setSizes] = useState<PrintSize[]>([]);
  const [selectedSize, setSelectedSize] = useState<PrintSize | null>(null);
  const [useCustomSize, setUseCustomSize] = useState(false);
  const [customW, setCustomW] = useState('');
  const [customH, setCustomH] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    supabase.from('materials').select('*').eq('is_active', true).order('sort_order')
      .then(({ data }) => {
        if (data) {
          setMaterials(data);
          setSelectedMaterial(data[0] || null);
        }
      });
    supabase.from('printing_types').select('*').eq('is_active', true).order('sort_order')
      .then(({ data }) => {
        if (data) {
          setPrintingTypes(data);
          setSelectedPrinting(data[0] || null);
        }
      });
  }, []);

  useEffect(() => {
    if (!selectedMaterial || !design.aspect_ratio) return;
    const compatible = generateCompatibleSizes(design.aspect_ratio, selectedMaterial);
    setSizes(compatible);
    if (compatible.length > 0) setSelectedSize(compatible[Math.floor(compatible.length / 2)]);
  }, [selectedMaterial, design.aspect_ratio]);

  const activeWidth = useCustomSize ? parseFloat(customW) || 0 : selectedSize?.width_cm || 0;
  const activeHeight = useCustomSize ? parseFloat(customH) || 0 : selectedSize?.height_cm || 0;

  const priceBreakdown =
    selectedMaterial && selectedPrinting && activeWidth > 0 && activeHeight > 0
      ? calculatePrice(selectedMaterial, selectedPrinting, activeWidth, activeHeight, quantity)
      : null;

  const handleAddToCart = () => {
    if (!selectedMaterial || !selectedPrinting || !priceBreakdown) return;

    if (useCustomSize) {
      const validation = validateCustomSize(activeWidth, activeHeight, selectedMaterial);
      if (!validation.valid) {
        toast.error(validation.error);
        return;
      }
    }

    addItem({
      design_id: design.id,
      title: lang === 'ar' ? design.title_ar : design.title_en,
      material_id: selectedMaterial.id,
      printing_type_id: selectedPrinting.id,
      width_cm: activeWidth,
      height_cm: activeHeight,
      quantity,
      unit_price: priceBreakdown.unit_price,
      total_price: priceBreakdown.total,
      image_url: design.thumbnail_url || design.image_url,
    });

    setAdded(true);
    toast.success(lang === 'ar' ? 'تمت إضافة التصميم إلى السلة' : 'Design added to cart!');
    setTimeout(() => setAdded(false), 2000);
  };

  const n = (m: { name_en: string; name_ar: string }) =>
    lang === 'ar' ? m.name_ar : m.name_en;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="p-6 border-b border-gray-100">
        <h3 className="text-xl font-bold text-[#111827]">
          {lang === 'ar' ? 'تكوين طلبك' : 'Configure Your Order'}
        </h3>
        <p className="text-sm text-gray-500 mt-1">
          {lang === 'ar' ? 'اختر المواد والأحجام واحصل على سعر فوري' : 'Choose materials, sizes and get an instant price'}
        </p>
      </div>

      <div className="p-6 space-y-6">
        {/* Material Selection */}
        <ConfigSection
          icon={<Package className="w-4 h-4" />}
          label={lang === 'ar' ? 'اختر المادة' : 'Select Material'}
        >
          <div className="grid grid-cols-2 gap-2">
            {materials.map((mat) => (
              <button
                key={mat.id}
                onClick={() => setSelectedMaterial(mat)}
                className={`p-3 rounded-xl border-2 text-left transition-all text-xs ${
                  selectedMaterial?.id === mat.id
                    ? 'border-[#1E40AF] bg-blue-50 text-[#1E40AF]'
                    : 'border-gray-200 hover:border-gray-300 text-gray-700'
                }`}
              >
                <div className="font-semibold">{n(mat)}</div>
                <div className="text-gray-500 mt-0.5">{mat.price_per_sqm} AED/m²</div>
              </button>
            ))}
          </div>
        </ConfigSection>

        {/* Printing Type */}
        <ConfigSection
          icon={<Printer className="w-4 h-4" />}
          label={lang === 'ar' ? 'نوع الطباعة' : 'Printing Type'}
        >
          <div className="space-y-2">
            {printingTypes.map((pt) => (
              <button
                key={pt.id}
                onClick={() => setSelectedPrinting(pt)}
                className={`w-full p-3 rounded-xl border-2 text-left transition-all flex items-center justify-between ${
                  selectedPrinting?.id === pt.id
                    ? 'border-[#1E40AF] bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div>
                  <div className={`font-semibold text-sm ${selectedPrinting?.id === pt.id ? 'text-[#1E40AF]' : 'text-gray-700'}`}>
                    {n(pt)}
                  </div>
                  <div className="text-xs text-gray-500 mt-0.5">
                    {lang === 'ar' ? pt.description_ar : pt.description_en}
                  </div>
                </div>
                <span className={`text-xs font-bold px-2 py-1 rounded-lg ${selectedPrinting?.id === pt.id ? 'bg-[#1E40AF] text-white' : 'bg-gray-100 text-gray-600'}`}>
                  {pt.price_multiplier}×
                </span>
              </button>
            ))}
          </div>
        </ConfigSection>

        {/* Size Selection */}
        {selectedMaterial && (
          <ConfigSection
            icon={<Ruler className="w-4 h-4" />}
            label={lang === 'ar' ? 'الحجم' : 'Print Size'}
          >
            <div className="space-y-3">
              {/* Preset sizes */}
              {!useCustomSize && sizes.length > 0 && (
                <div className="grid grid-cols-2 gap-2 max-h-48 overflow-y-auto">
                  {sizes.map((size) => (
                    <button
                      key={size.label}
                      onClick={() => setSelectedSize(size)}
                      className={`p-2.5 rounded-lg border-2 text-xs transition-all ${
                        selectedSize?.label === size.label
                          ? 'border-[#1E40AF] bg-blue-50 text-[#1E40AF] font-semibold'
                          : 'border-gray-200 hover:border-gray-300 text-gray-600'
                      }`}
                    >
                      <div className="font-semibold">{size.label}</div>
                      <div className="text-gray-400">{size.area_sqm} m²</div>
                    </button>
                  ))}
                </div>
              )}

              {/* Custom size toggle */}
              <button
                onClick={() => setUseCustomSize(!useCustomSize)}
                className={`w-full py-2.5 px-4 rounded-lg border-2 border-dashed text-sm font-medium transition-all ${
                  useCustomSize
                    ? 'border-[#1E40AF] bg-blue-50 text-[#1E40AF]'
                    : 'border-gray-300 text-gray-500 hover:border-gray-400'
                }`}
              >
                {useCustomSize
                  ? (lang === 'ar' ? 'استخدام حجم محدد مسبقاً' : 'Use Preset Size')
                  : (lang === 'ar' ? '+ حجم مخصص' : '+ Custom Size')}
              </button>

              {useCustomSize && (
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-medium text-gray-600 mb-1 block">
                      {lang === 'ar' ? 'العرض (سم)' : 'Width (cm)'}
                    </label>
                    <Input
                      type="number"
                      value={customW}
                      onChange={(e) => setCustomW(e.target.value)}
                      placeholder={`Max ${selectedMaterial.max_width_cm}`}
                      min="1"
                      max={selectedMaterial.max_width_cm}
                      className="text-sm"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-600 mb-1 block">
                      {lang === 'ar' ? 'الارتفاع (سم)' : 'Height (cm)'}
                    </label>
                    <Input
                      type="number"
                      value={customH}
                      onChange={(e) => setCustomH(e.target.value)}
                      placeholder={`Max ${selectedMaterial.max_height_cm}`}
                      min="1"
                      max={selectedMaterial.max_height_cm}
                      className="text-sm"
                    />
                  </div>
                </div>
              )}
            </div>
          </ConfigSection>
        )}

        {/* Quantity */}
        <ConfigSection
          icon={<Hash className="w-4 h-4" />}
          label={lang === 'ar' ? 'الكمية' : 'Quantity'}
        >
          <div className="flex items-center gap-3">
            <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="px-4 py-2.5 bg-gray-50 hover:bg-gray-100 text-gray-700 font-bold transition-colors"
              >
                −
              </button>
              <span className="px-6 py-2.5 font-semibold text-gray-900 min-w-[60px] text-center">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="px-4 py-2.5 bg-gray-50 hover:bg-gray-100 text-gray-700 font-bold transition-colors"
              >
                +
              </button>
            </div>
            {quantity >= 5 && (
              <span className="text-xs text-green-600 font-semibold bg-green-50 px-2 py-1 rounded-full">
                {quantity >= 50 ? '20% OFF' : quantity >= 20 ? '15% OFF' : quantity >= 10 ? '10% OFF' : '5% OFF'}
              </span>
            )}
          </div>
        </ConfigSection>

        {/* Price Breakdown */}
        {priceBreakdown && (
          <div className="bg-gray-50 rounded-xl p-4 space-y-2 border border-gray-100">
            <h4 className="font-bold text-gray-700 text-sm flex items-center gap-2 mb-3">
              <DollarSign className="w-4 h-4 text-[#1E40AF]" />
              {lang === 'ar' ? 'تفاصيل السعر' : 'Price Breakdown'}
            </h4>
            {[
              { label: lang === 'ar' ? 'المساحة' : 'Area', value: `${priceBreakdown.area_sqm} m²` },
              { label: lang === 'ar' ? 'السعر لكل قطعة' : 'Unit Price', value: formatPrice(priceBreakdown.unit_price) },
              { label: lang === 'ar' ? 'التغليف' : 'Packaging', value: formatPrice(priceBreakdown.packaging_cost) },
              { label: lang === 'ar' ? 'الشحن' : 'Shipping', value: formatPrice(priceBreakdown.shipping_cost) },
              { label: lang === 'ar' ? 'ضريبة القيمة المضافة (5%)' : 'VAT (5%)', value: formatPrice(priceBreakdown.tax) },
            ].map(({ label, value }) => (
              <div key={label} className="flex justify-between text-sm text-gray-600">
                <span>{label}</span>
                <span className="font-medium">{value}</span>
              </div>
            ))}
            <div className="border-t border-gray-200 pt-2 flex justify-between items-center">
              <span className="font-bold text-gray-900">
                {lang === 'ar' ? 'الإجمالي' : 'Total'}
              </span>
              <span className="text-2xl font-bold text-[#1E40AF]">
                {formatPrice(priceBreakdown.total)}
              </span>
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="space-y-3 pt-2">
          <Button
            onClick={handleAddToCart}
            disabled={!priceBreakdown}
            className={`w-full h-12 text-base font-bold transition-all duration-300 ${
              added
                ? 'bg-green-600 hover:bg-green-600'
                : 'bg-[#1E40AF] hover:bg-[#1d4ed8]'
            } text-white shadow-lg`}
          >
            {added ? (
              <><Check className="w-5 h-5 mr-2" /> {lang === 'ar' ? 'تمت الإضافة!' : 'Added!'}</>
            ) : (
              <><ShoppingCart className="w-5 h-5 mr-2" /> {lang === 'ar' ? 'إضافة إلى السلة' : 'Add to Cart'}</>
            )}
          </Button>

          <Link href="/quote">
            <Button variant="outline" className="w-full h-12 text-base font-semibold border-2 gap-2">
              <FileText className="w-5 h-5" />
              {lang === 'ar' ? 'طلب عرض سعر' : 'Request Quote Instead'}
            </Button>
          </Link>
        </div>

        {/* Shipping note */}
        <p className="text-xs text-gray-400 flex items-center gap-1.5">
          <Truck className="w-3.5 h-3.5" />
          {lang === 'ar' ? 'شحن سريع خلال 3-5 أيام عمل' : 'Fast delivery in 3-5 business days'}
        </p>
      </div>
    </div>
  );
}

function ConfigSection({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="flex items-center gap-2 mb-3">
        <div className="w-6 h-6 rounded-md bg-[#1E40AF]/10 flex items-center justify-center text-[#1E40AF]">
          {icon}
        </div>
        <span className="text-sm font-bold text-gray-700">{label}</span>
      </div>
      {children}
    </div>
  );
}
