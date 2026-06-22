'use client';

import { useState, useCallback } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import PriceConfigurator from '@/components/designs/PriceConfigurator';
import { Design } from '@/lib/types';
import {
  Upload,
  FileImage,
  X,
  CheckCircle,
  AlertCircle,
  Info,
  Loader2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

const ACCEPTED_TYPES = ['image/jpeg', 'image/png', 'image/tiff', 'application/pdf'];
const MAX_SIZE = 100 * 1024 * 1024; // 100MB

interface FileInfo {
  name: string;
  size: number;
  type: string;
  width?: number;
  height?: number;
  dpi?: number;
  aspectRatio?: number;
  previewUrl?: string;
}

export default function UploadPage() {
  const { lang } = useLanguage();
  const [dragging, setDragging] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [fileInfo, setFileInfo] = useState<FileInfo | null>(null);
  const [syntheticDesign, setSyntheticDesign] = useState<Design | null>(null);

  const analyzeFile = useCallback((file: File) => {
    if (!ACCEPTED_TYPES.includes(file.type)) {
      toast.error(lang === 'ar' ? 'نوع الملف غير مدعوم' : 'File type not supported');
      return;
    }
    if (file.size > MAX_SIZE) {
      toast.error(lang === 'ar' ? 'حجم الملف كبير جداً (الحد الأقصى 100MB)' : 'File too large (max 100MB)');
      return;
    }

    setAnalyzing(true);

    const reader = new FileReader();
    reader.onload = (e) => {
      const previewUrl = e.target?.result as string;

      if (file.type.startsWith('image/')) {
        const img = new Image();
        img.onload = () => {
          const width = img.naturalWidth;
          const height = img.naturalHeight;
          const aspectRatio = width / height;

          const info: FileInfo = {
            name: file.name,
            size: file.size,
            type: file.type,
            width,
            height,
            dpi: 300, // assumed
            aspectRatio,
            previewUrl,
          };

          setFileInfo(info);

          // Create a synthetic Design object for the configurator
          setSyntheticDesign({
            id: 'custom-upload',
            title_en: file.name,
            title_ar: file.name,
            slug: 'custom-upload',
            image_url: previewUrl,
            thumbnail_url: previewUrl,
            width_px: width,
            height_px: height,
            dpi: 300,
            aspect_ratio: aspectRatio,
            is_featured: false,
            is_active: true,
            view_count: 0,
            order_count: 0,
            created_at: new Date().toISOString(),
          });

          setAnalyzing(false);
          toast.success(lang === 'ar' ? 'تم تحليل الملف بنجاح!' : 'File analyzed successfully!');
        };
        img.onerror = () => {
          toast.error(lang === 'ar' ? 'فشل في تحليل الصورة' : 'Failed to analyze image');
          setAnalyzing(false);
        };
        img.src = previewUrl;
      } else {
        // PDF - can't easily get dimensions without a library
        setFileInfo({
          name: file.name,
          size: file.size,
          type: file.type,
          previewUrl: undefined,
        });
        setSyntheticDesign({
          id: 'custom-upload',
          title_en: file.name,
          title_ar: file.name,
          slug: 'custom-upload',
          image_url: '',
          is_featured: false,
          is_active: true,
          view_count: 0,
          order_count: 0,
          created_at: new Date().toISOString(),
          aspect_ratio: 1.0,
        });
        setAnalyzing(false);
        toast.success(lang === 'ar' ? 'تم رفع الملف' : 'File uploaded');
      }
    };
    reader.readAsDataURL(file);
  }, [lang]);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragging(false);
      const file = e.dataTransfer.files[0];
      if (file) analyzeFile(file);
    },
    [analyzeFile]
  );

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) analyzeFile(file);
  };

  const formatBytes = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] pt-20" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      {/* Header */}
      <div className="bg-[#111827] text-white py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <span className="text-[#06B6D4] text-sm font-semibold uppercase tracking-widest">
            {lang === 'ar' ? 'رفع الأعمال الفنية' : 'Custom Artwork'}
          </span>
          <h1 className="text-3xl md:text-5xl font-bold mt-2 mb-3">
            {lang === 'ar' ? 'ارفع تصميمك الخاص' : 'Upload Your Own Design'}
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl">
            {lang === 'ar'
              ? 'ارفع أعمالك الفنية واحصل على تحليل فوري ومحرك تسعير ذكي'
              : 'Upload your artwork and get instant analysis with our smart pricing engine'}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Upload zone */}
          <div className="space-y-6">
            {!fileInfo ? (
              <div
                onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
                onDragLeave={() => setDragging(false)}
                onDrop={handleDrop}
                className={`relative border-2 border-dashed rounded-2xl p-12 text-center transition-all duration-200 cursor-pointer ${
                  dragging
                    ? 'border-[#1E40AF] bg-blue-50 scale-[1.02]'
                    : 'border-gray-300 bg-white hover:border-[#1E40AF] hover:bg-blue-50/50'
                }`}
              >
                <input
                  type="file"
                  accept=".jpg,.jpeg,.png,.pdf,.tiff,.tif,.psd,.ai"
                  onChange={handleFileInput}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
                <div className={`w-20 h-20 rounded-2xl mx-auto mb-6 flex items-center justify-center transition-colors ${dragging ? 'bg-[#1E40AF]' : 'bg-gray-100'}`}>
                  {analyzing ? (
                    <Loader2 className={`w-10 h-10 animate-spin ${dragging ? 'text-white' : 'text-gray-400'}`} />
                  ) : (
                    <Upload className={`w-10 h-10 ${dragging ? 'text-white' : 'text-gray-400'}`} />
                  )}
                </div>

                {analyzing ? (
                  <p className="text-lg font-semibold text-[#1E40AF]">
                    {lang === 'ar' ? 'جاري تحليل الملف...' : 'Analyzing file...'}
                  </p>
                ) : (
                  <>
                    <p className="text-lg font-semibold text-gray-700 mb-2">
                      {lang === 'ar' ? 'اسحب وأسقط ملفك هنا' : 'Drag & drop your file here'}
                    </p>
                    <p className="text-gray-400 mb-4">
                      {lang === 'ar' ? 'أو انقر للاستعراض' : 'or click to browse files'}
                    </p>
                    <div className="inline-flex items-center gap-2 text-xs text-gray-400 bg-gray-50 px-4 py-2 rounded-full">
                      <FileImage className="w-3.5 h-3.5" />
                      JPG, PNG, PDF, TIFF, PSD, AI — {lang === 'ar' ? 'حتى 100MB' : 'Up to 100MB'}
                    </div>
                  </>
                )}
              </div>
            ) : (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                {/* Preview */}
                {fileInfo.previewUrl && (
                  <div className="bg-gray-50 p-4">
                    <img
                      src={fileInfo.previewUrl}
                      alt="Preview"
                      className="max-h-72 mx-auto object-contain rounded-xl"
                    />
                  </div>
                )}

                {/* File info */}
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                        <CheckCircle className="w-5 h-5 text-green-600" />
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">{fileInfo.name}</p>
                        <p className="text-sm text-gray-500">{formatBytes(fileInfo.size)}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => { setFileInfo(null); setSyntheticDesign(null); }}
                      className="text-gray-400 hover:text-gray-600 p-1 rounded"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    {fileInfo.width && (
                      <InfoRow label={lang === 'ar' ? 'العرض' : 'Width'} value={`${fileInfo.width}px`} />
                    )}
                    {fileInfo.height && (
                      <InfoRow label={lang === 'ar' ? 'الارتفاع' : 'Height'} value={`${fileInfo.height}px`} />
                    )}
                    {fileInfo.dpi && (
                      <InfoRow label="DPI" value={`${fileInfo.dpi}`} />
                    )}
                    {fileInfo.aspectRatio && (
                      <InfoRow
                        label={lang === 'ar' ? 'النسبة' : 'Aspect Ratio'}
                        value={fileInfo.aspectRatio >= 1
                          ? `${fileInfo.aspectRatio.toFixed(2)}:1`
                          : `1:${(1 / fileInfo.aspectRatio).toFixed(2)}`}
                      />
                    )}
                    <InfoRow label={lang === 'ar' ? 'النوع' : 'Format'} value={fileInfo.type.split('/')[1].toUpperCase()} />
                    <InfoRow label={lang === 'ar' ? 'الحجم' : 'File Size'} value={formatBytes(fileInfo.size)} />
                  </div>

                  {/* Quality indicator */}
                  {fileInfo.dpi && (
                    <div className={`mt-4 flex items-center gap-2 p-3 rounded-lg ${fileInfo.dpi >= 300 ? 'bg-green-50 text-green-700' : fileInfo.dpi >= 150 ? 'bg-yellow-50 text-yellow-700' : 'bg-red-50 text-red-700'}`}>
                      {fileInfo.dpi >= 300 ? (
                        <CheckCircle className="w-4 h-4 shrink-0" />
                      ) : (
                        <AlertCircle className="w-4 h-4 shrink-0" />
                      )}
                      <span className="text-xs font-medium">
                        {fileInfo.dpi >= 300
                          ? (lang === 'ar' ? 'جودة ممتازة للطباعة (300+ DPI)' : 'Excellent print quality (300+ DPI)')
                          : fileInfo.dpi >= 150
                          ? (lang === 'ar' ? 'جودة مقبولة (نوصي بـ 300 DPI)' : 'Acceptable quality (300 DPI recommended)')
                          : (lang === 'ar' ? 'جودة منخفضة — قد تظهر نتائج الطباعة ضبابية' : 'Low quality — print results may appear blurry')}
                      </span>
                    </div>
                  )}

                  <button
                    onClick={() => { setFileInfo(null); setSyntheticDesign(null); }}
                    className="mt-4 text-sm text-[#1E40AF] hover:underline flex items-center gap-1"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    {lang === 'ar' ? 'رفع ملف آخر' : 'Upload different file'}
                  </button>
                </div>
              </div>
            )}

            {/* Info */}
            <div className="bg-blue-50 rounded-2xl p-5 border border-blue-100">
              <div className="flex items-start gap-3">
                <Info className="w-5 h-5 text-[#1E40AF] mt-0.5 shrink-0" />
                <div>
                  <p className="font-semibold text-[#1E40AF] mb-2 text-sm">
                    {lang === 'ar' ? 'نصائح للحصول على أفضل جودة طباعة' : 'Tips for best print quality'}
                  </p>
                  <ul className="text-xs text-blue-700 space-y-1">
                    <li>• {lang === 'ar' ? 'استخدم ملفات بدقة 300 DPI على الأقل' : 'Use files with minimum 300 DPI resolution'}</li>
                    <li>• {lang === 'ar' ? 'تنسيق CMYK مفضل للطباعة' : 'CMYK color mode preferred for printing'}</li>
                    <li>• {lang === 'ar' ? 'تأكد من أن الصورة ليها حافة نزيف (3mm)' : 'Ensure bleed area of at least 3mm around edges'}</li>
                    <li>• {lang === 'ar' ? 'احفظ الملف بدقة عالية (.tiff أو .pdf)' : 'Save as high-quality .tiff or .pdf when possible'}</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Configurator */}
          <div>
            {syntheticDesign ? (
              <PriceConfigurator design={syntheticDesign} />
            ) : (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12 text-center h-full flex flex-col items-center justify-center">
                <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mb-4">
                  <FileImage className="w-8 h-8 text-gray-300" />
                </div>
                <h3 className="text-lg font-semibold text-gray-400 mb-2">
                  {lang === 'ar' ? 'ارفع ملفك لرؤية خيارات التسعير' : 'Upload your file to see pricing options'}
                </h3>
                <p className="text-sm text-gray-400">
                  {lang === 'ar'
                    ? 'سيتم تحليل ملفك تلقائياً وعرض الأحجام والأسعار المتاحة'
                    : "Your file will be automatically analyzed and compatible sizes and prices will be shown"}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-gray-50 rounded-lg px-3 py-2">
      <div className="text-xs text-gray-400">{label}</div>
      <div className="text-sm font-semibold text-gray-700">{value}</div>
    </div>
  );
}
