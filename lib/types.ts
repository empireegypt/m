export interface Category {
  id: string;
  name_en: string;
  name_ar: string;
  slug: string;
  description_en?: string;
  description_ar?: string;
  image_url?: string;
  sort_order: number;
  is_active: boolean;
}

export interface Material {
  id: string;
  name_en: string;
  name_ar: string;
  slug: string;
  description_en?: string;
  description_ar?: string;
  image_url?: string;
  price_per_sqm: number;
  max_width_cm: number;
  max_height_cm: number;
  is_active: boolean;
  sort_order: number;
}

export interface PrintingType {
  id: string;
  name_en: string;
  name_ar: string;
  slug: string;
  description_en?: string;
  description_ar?: string;
  price_multiplier: number;
  is_active: boolean;
  sort_order: number;
}

export interface Design {
  id: string;
  title_en: string;
  title_ar: string;
  slug: string;
  description_en?: string;
  description_ar?: string;
  image_url: string;
  thumbnail_url?: string;
  width_px?: number;
  height_px?: number;
  dpi?: number;
  file_size_bytes?: number;
  aspect_ratio?: number;
  category_id?: string;
  is_featured: boolean;
  is_active: boolean;
  view_count: number;
  order_count: number;
  created_at: string;
  categories?: Category;
}

export interface PrintSize {
  width_cm: number;
  height_cm: number;
  label: string;
  area_sqm: number;
}

export interface PriceBreakdown {
  material_cost: number;
  printing_cost: number;
  area_sqm: number;
  quantity: number;
  packaging_cost: number;
  shipping_cost: number;
  subtotal: number;
  tax: number;
  total: number;
  unit_price: number;
}

export interface OrderItem {
  design_id?: string;
  custom_artwork_url?: string;
  title: string;
  material_id: string;
  printing_type_id: string;
  width_cm: number;
  height_cm: number;
  quantity: number;
  unit_price: number;
  total_price: number;
}

export interface Testimonial {
  id: string;
  customer_name: string;
  customer_title?: string;
  company_name?: string;
  avatar_url?: string;
  rating: number;
  content_en: string;
  content_ar: string;
  is_featured: boolean;
  sort_order: number;
}

export interface FAQ {
  id: string;
  question_en: string;
  question_ar: string;
  answer_en: string;
  answer_ar: string;
  category?: string;
  sort_order: number;
}

export interface PortfolioItem {
  id: string;
  title_en: string;
  title_ar: string;
  description_en?: string;
  description_ar?: string;
  client_name?: string;
  images: string[];
  before_image?: string;
  after_image?: string;
  video_url?: string;
  category?: string;
  is_featured: boolean;
}

export type Language = 'en' | 'ar';
