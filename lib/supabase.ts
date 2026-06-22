'use client';

import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Database = {
  public: {
    Tables: {
      categories: {
        Row: {
          id: string;
          name_en: string;
          name_ar: string;
          slug: string;
          description_en: string | null;
          description_ar: string | null;
          image_url: string | null;
          sort_order: number;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
      };
      materials: {
        Row: {
          id: string;
          name_en: string;
          name_ar: string;
          slug: string;
          description_en: string | null;
          description_ar: string | null;
          image_url: string | null;
          price_per_sqm: number;
          max_width_cm: number;
          max_height_cm: number;
          is_active: boolean;
          sort_order: number;
          created_at: string;
          updated_at: string;
        };
      };
      printing_types: {
        Row: {
          id: string;
          name_en: string;
          name_ar: string;
          slug: string;
          description_en: string | null;
          description_ar: string | null;
          price_multiplier: number;
          is_active: boolean;
          sort_order: number;
          created_at: string;
        };
      };
      designs: {
        Row: {
          id: string;
          title_en: string;
          title_ar: string;
          slug: string;
          description_en: string | null;
          description_ar: string | null;
          image_url: string;
          thumbnail_url: string | null;
          width_px: number | null;
          height_px: number | null;
          dpi: number | null;
          file_size_bytes: number | null;
          aspect_ratio: number | null;
          category_id: string | null;
          is_featured: boolean;
          is_active: boolean;
          view_count: number;
          order_count: number;
          created_at: string;
          updated_at: string;
        };
      };
      orders: {
        Row: {
          id: string;
          order_number: string;
          customer_id: string | null;
          status: string;
          subtotal: number;
          shipping_cost: number;
          discount_amount: number;
          tax_amount: number;
          total: number;
          notes: string | null;
          created_at: string;
          updated_at: string;
        };
      };
      quotes: {
        Row: {
          id: string;
          quote_number: string;
          name: string;
          email: string;
          phone: string;
          project_description: string;
          status: string;
          created_at: string;
        };
      };
    };
  };
};
