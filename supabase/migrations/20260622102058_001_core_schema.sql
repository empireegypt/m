
-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Categories
CREATE TABLE categories (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name_en TEXT NOT NULL,
  name_ar TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description_en TEXT,
  description_ar TEXT,
  image_url TEXT,
  sort_order INT DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Tags
CREATE TABLE tags (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name_en TEXT NOT NULL,
  name_ar TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Materials
CREATE TABLE materials (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name_en TEXT NOT NULL,
  name_ar TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description_en TEXT,
  description_ar TEXT,
  image_url TEXT,
  price_per_sqm DECIMAL(10,2) NOT NULL DEFAULT 0,
  max_width_cm INT NOT NULL DEFAULT 120,
  max_height_cm INT NOT NULL DEFAULT 240,
  is_active BOOLEAN DEFAULT true,
  sort_order INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Printing Types
CREATE TABLE printing_types (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name_en TEXT NOT NULL,
  name_ar TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description_en TEXT,
  description_ar TEXT,
  price_multiplier DECIMAL(5,3) NOT NULL DEFAULT 1.0,
  is_active BOOLEAN DEFAULT true,
  sort_order INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Designs
CREATE TABLE designs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title_en TEXT NOT NULL,
  title_ar TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description_en TEXT,
  description_ar TEXT,
  image_url TEXT NOT NULL,
  thumbnail_url TEXT,
  width_px INT,
  height_px INT,
  dpi INT DEFAULT 300,
  file_size_bytes BIGINT,
  aspect_ratio DECIMAL(10,6),
  category_id UUID REFERENCES categories(id),
  is_featured BOOLEAN DEFAULT false,
  is_active BOOLEAN DEFAULT true,
  view_count INT DEFAULT 0,
  order_count INT DEFAULT 0,
  seo_title_en TEXT,
  seo_title_ar TEXT,
  seo_description_en TEXT,
  seo_description_ar TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Design Tags Junction
CREATE TABLE design_tags (
  design_id UUID REFERENCES designs(id) ON DELETE CASCADE,
  tag_id UUID REFERENCES tags(id) ON DELETE CASCADE,
  PRIMARY KEY (design_id, tag_id)
);

-- Design Compatible Materials Junction
CREATE TABLE design_materials (
  design_id UUID REFERENCES designs(id) ON DELETE CASCADE,
  material_id UUID REFERENCES materials(id) ON DELETE CASCADE,
  PRIMARY KEY (design_id, material_id)
);

-- Pricing Rules
CREATE TABLE pricing_rules (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  material_id UUID REFERENCES materials(id),
  printing_type_id UUID REFERENCES printing_types(id),
  min_sqm DECIMAL(8,4),
  max_sqm DECIMAL(8,4),
  min_quantity INT DEFAULT 1,
  max_quantity INT,
  price_per_sqm DECIMAL(10,2) NOT NULL,
  discount_percent DECIMAL(5,2) DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Shipping Zones
CREATE TABLE shipping_zones (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name_en TEXT NOT NULL,
  name_ar TEXT NOT NULL,
  country_code TEXT,
  city TEXT,
  base_cost DECIMAL(10,2) NOT NULL DEFAULT 0,
  cost_per_kg DECIMAL(10,2) DEFAULT 0,
  min_order_free_shipping DECIMAL(10,2),
  estimated_days_min INT DEFAULT 2,
  estimated_days_max INT DEFAULT 7,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Customers (extends auth.users)
CREATE TABLE customers (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT,
  company_name TEXT,
  phone TEXT,
  whatsapp TEXT,
  country TEXT DEFAULT 'AE',
  city TEXT,
  address TEXT,
  preferred_language TEXT DEFAULT 'en',
  total_orders INT DEFAULT 0,
  total_spent DECIMAL(12,2) DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Saved Addresses
CREATE TABLE customer_addresses (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  customer_id UUID REFERENCES customers(id) ON DELETE CASCADE,
  label TEXT,
  full_name TEXT NOT NULL,
  phone TEXT,
  country TEXT NOT NULL,
  city TEXT NOT NULL,
  address TEXT NOT NULL,
  is_default BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Saved Designs (Wishlist)
CREATE TABLE saved_designs (
  customer_id UUID REFERENCES customers(id) ON DELETE CASCADE,
  design_id UUID REFERENCES designs(id) ON DELETE CASCADE,
  saved_at TIMESTAMPTZ DEFAULT NOW(),
  PRIMARY KEY (customer_id, design_id)
);

-- Orders
CREATE TABLE orders (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  order_number TEXT UNIQUE NOT NULL,
  customer_id UUID REFERENCES customers(id),
  guest_name TEXT,
  guest_email TEXT,
  guest_phone TEXT,
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new','pending','approved','processing','printing','shipped','delivered','completed','cancelled')),
  subtotal DECIMAL(12,2) NOT NULL DEFAULT 0,
  shipping_cost DECIMAL(10,2) DEFAULT 0,
  discount_amount DECIMAL(10,2) DEFAULT 0,
  tax_amount DECIMAL(10,2) DEFAULT 0,
  total DECIMAL(12,2) NOT NULL DEFAULT 0,
  coupon_code TEXT,
  notes TEXT,
  shipping_name TEXT,
  shipping_phone TEXT,
  shipping_country TEXT,
  shipping_city TEXT,
  shipping_address TEXT,
  payment_status TEXT DEFAULT 'pending' CHECK (payment_status IN ('pending','paid','refunded','failed')),
  payment_method TEXT,
  tracking_number TEXT,
  shipped_at TIMESTAMPTZ,
  delivered_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Order Items
CREATE TABLE order_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
  design_id UUID REFERENCES designs(id),
  custom_artwork_url TEXT,
  title TEXT NOT NULL,
  material_id UUID REFERENCES materials(id),
  printing_type_id UUID REFERENCES printing_types(id),
  width_cm DECIMAL(8,2) NOT NULL,
  height_cm DECIMAL(8,2) NOT NULL,
  quantity INT NOT NULL DEFAULT 1,
  unit_price DECIMAL(10,2) NOT NULL,
  total_price DECIMAL(10,2) NOT NULL,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Quotes
CREATE TABLE quotes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  quote_number TEXT UNIQUE NOT NULL,
  customer_id UUID REFERENCES customers(id),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  company_name TEXT,
  project_description TEXT NOT NULL,
  preferred_material_id UUID REFERENCES materials(id),
  quantity INT,
  budget_range TEXT,
  file_urls TEXT[],
  status TEXT DEFAULT 'new' CHECK (status IN ('new','reviewing','quoted','accepted','rejected')),
  admin_notes TEXT,
  quoted_price DECIMAL(12,2),
  valid_until DATE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Portfolio
CREATE TABLE portfolio_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title_en TEXT NOT NULL,
  title_ar TEXT NOT NULL,
  description_en TEXT,
  description_ar TEXT,
  client_name TEXT,
  material_id UUID REFERENCES materials(id),
  printing_type_id UUID REFERENCES printing_types(id),
  images TEXT[] NOT NULL DEFAULT '{}',
  before_image TEXT,
  after_image TEXT,
  video_url TEXT,
  category TEXT,
  is_featured BOOLEAN DEFAULT false,
  is_active BOOLEAN DEFAULT true,
  sort_order INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Testimonials
CREATE TABLE testimonials (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  customer_name TEXT NOT NULL,
  customer_title TEXT,
  company_name TEXT,
  avatar_url TEXT,
  rating INT CHECK (rating BETWEEN 1 AND 5) DEFAULT 5,
  content_en TEXT NOT NULL,
  content_ar TEXT NOT NULL,
  is_featured BOOLEAN DEFAULT false,
  is_active BOOLEAN DEFAULT true,
  sort_order INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- FAQs
CREATE TABLE faqs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  question_en TEXT NOT NULL,
  question_ar TEXT NOT NULL,
  answer_en TEXT NOT NULL,
  answer_ar TEXT NOT NULL,
  category TEXT,
  sort_order INT DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Newsletter Subscribers
CREATE TABLE newsletter_subscribers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email TEXT UNIQUE NOT NULL,
  name TEXT,
  language TEXT DEFAULT 'en',
  is_active BOOLEAN DEFAULT true,
  subscribed_at TIMESTAMPTZ DEFAULT NOW()
);

-- Contact Messages
CREATE TABLE contact_messages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  subject TEXT,
  message TEXT NOT NULL,
  status TEXT DEFAULT 'new' CHECK (status IN ('new','read','replied','archived')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Settings
CREATE TABLE settings (
  key TEXT PRIMARY KEY,
  value TEXT,
  description TEXT,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Audit Logs
CREATE TABLE audit_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID,
  action TEXT NOT NULL,
  resource_type TEXT,
  resource_id TEXT,
  details JSONB,
  ip_address TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes for performance
CREATE INDEX idx_designs_category ON designs(category_id);
CREATE INDEX idx_designs_featured ON designs(is_featured) WHERE is_featured = true;
CREATE INDEX idx_designs_active ON designs(is_active) WHERE is_active = true;
CREATE INDEX idx_designs_created ON designs(created_at DESC);
CREATE INDEX idx_orders_customer ON orders(customer_id);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_order_items_order ON order_items(order_id);
CREATE INDEX idx_quotes_customer ON quotes(customer_id);
CREATE INDEX idx_saved_designs_customer ON saved_designs(customer_id);

-- Enable RLS
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE tags ENABLE ROW LEVEL SECURITY;
ALTER TABLE materials ENABLE ROW LEVEL SECURITY;
ALTER TABLE printing_types ENABLE ROW LEVEL SECURITY;
ALTER TABLE designs ENABLE ROW LEVEL SECURITY;
ALTER TABLE design_tags ENABLE ROW LEVEL SECURITY;
ALTER TABLE design_materials ENABLE ROW LEVEL SECURITY;
ALTER TABLE pricing_rules ENABLE ROW LEVEL SECURITY;
ALTER TABLE shipping_zones ENABLE ROW LEVEL SECURITY;
ALTER TABLE customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE customer_addresses ENABLE ROW LEVEL SECURITY;
ALTER TABLE saved_designs ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE quotes ENABLE ROW LEVEL SECURITY;
ALTER TABLE portfolio_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE faqs ENABLE ROW LEVEL SECURITY;
ALTER TABLE newsletter_subscribers ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_logs ENABLE ROW LEVEL SECURITY;

-- Public read policies
CREATE POLICY "public_read_categories" ON categories FOR SELECT TO anon, authenticated USING (is_active = true);
CREATE POLICY "public_read_tags" ON tags FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "public_read_materials" ON materials FOR SELECT TO anon, authenticated USING (is_active = true);
CREATE POLICY "public_read_printing_types" ON printing_types FOR SELECT TO anon, authenticated USING (is_active = true);
CREATE POLICY "public_read_designs" ON designs FOR SELECT TO anon, authenticated USING (is_active = true);
CREATE POLICY "public_read_design_tags" ON design_tags FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "public_read_design_materials" ON design_materials FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "public_read_pricing_rules" ON pricing_rules FOR SELECT TO anon, authenticated USING (is_active = true);
CREATE POLICY "public_read_shipping_zones" ON shipping_zones FOR SELECT TO anon, authenticated USING (is_active = true);
CREATE POLICY "public_read_portfolio" ON portfolio_items FOR SELECT TO anon, authenticated USING (is_active = true);
CREATE POLICY "public_read_testimonials" ON testimonials FOR SELECT TO anon, authenticated USING (is_active = true);
CREATE POLICY "public_read_faqs" ON faqs FOR SELECT TO anon, authenticated USING (is_active = true);
CREATE POLICY "public_read_settings" ON settings FOR SELECT TO anon, authenticated USING (true);

-- Customer policies
CREATE POLICY "select_own_customer" ON customers FOR SELECT TO authenticated USING (auth.uid() = id);
CREATE POLICY "insert_own_customer" ON customers FOR INSERT TO authenticated WITH CHECK (auth.uid() = id);
CREATE POLICY "update_own_customer" ON customers FOR UPDATE TO authenticated USING (auth.uid() = id) WITH CHECK (auth.uid() = id);
CREATE POLICY "delete_own_customer" ON customers FOR DELETE TO authenticated USING (auth.uid() = id);

CREATE POLICY "select_own_addresses" ON customer_addresses FOR SELECT TO authenticated USING (customer_id = auth.uid());
CREATE POLICY "insert_own_addresses" ON customer_addresses FOR INSERT TO authenticated WITH CHECK (customer_id = auth.uid());
CREATE POLICY "update_own_addresses" ON customer_addresses FOR UPDATE TO authenticated USING (customer_id = auth.uid()) WITH CHECK (customer_id = auth.uid());
CREATE POLICY "delete_own_addresses" ON customer_addresses FOR DELETE TO authenticated USING (customer_id = auth.uid());

CREATE POLICY "select_own_saved" ON saved_designs FOR SELECT TO authenticated USING (customer_id = auth.uid());
CREATE POLICY "insert_own_saved" ON saved_designs FOR INSERT TO authenticated WITH CHECK (customer_id = auth.uid());
CREATE POLICY "update_own_saved" ON saved_designs FOR UPDATE TO authenticated USING (customer_id = auth.uid()) WITH CHECK (customer_id = auth.uid());
CREATE POLICY "delete_own_saved" ON saved_designs FOR DELETE TO authenticated USING (customer_id = auth.uid());

CREATE POLICY "select_own_orders" ON orders FOR SELECT TO authenticated USING (customer_id = auth.uid());
CREATE POLICY "insert_own_orders" ON orders FOR INSERT TO authenticated WITH CHECK (customer_id = auth.uid());
CREATE POLICY "update_own_orders" ON orders FOR UPDATE TO authenticated USING (customer_id = auth.uid()) WITH CHECK (customer_id = auth.uid());
CREATE POLICY "delete_own_orders" ON orders FOR DELETE TO authenticated USING (customer_id = auth.uid());

CREATE POLICY "select_own_order_items" ON order_items FOR SELECT TO authenticated USING (order_id IN (SELECT id FROM orders WHERE customer_id = auth.uid()));
CREATE POLICY "insert_own_order_items" ON order_items FOR INSERT TO authenticated WITH CHECK (order_id IN (SELECT id FROM orders WHERE customer_id = auth.uid()));
CREATE POLICY "update_own_order_items" ON order_items FOR UPDATE TO authenticated USING (order_id IN (SELECT id FROM orders WHERE customer_id = auth.uid())) WITH CHECK (order_id IN (SELECT id FROM orders WHERE customer_id = auth.uid()));
CREATE POLICY "delete_own_order_items" ON order_items FOR DELETE TO authenticated USING (order_id IN (SELECT id FROM orders WHERE customer_id = auth.uid()));

CREATE POLICY "select_own_quotes" ON quotes FOR SELECT TO authenticated USING (customer_id = auth.uid());
CREATE POLICY "insert_quotes" ON quotes FOR INSERT TO anon, authenticated WITH CHECK (true);
CREATE POLICY "update_own_quotes" ON quotes FOR UPDATE TO authenticated USING (customer_id = auth.uid()) WITH CHECK (customer_id = auth.uid());
CREATE POLICY "delete_own_quotes" ON quotes FOR DELETE TO authenticated USING (customer_id = auth.uid());

CREATE POLICY "insert_newsletter" ON newsletter_subscribers FOR INSERT TO anon, authenticated WITH CHECK (true);
CREATE POLICY "select_own_newsletter" ON newsletter_subscribers FOR SELECT TO authenticated USING (true);
CREATE POLICY "update_newsletter" ON newsletter_subscribers FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);
CREATE POLICY "delete_newsletter" ON newsletter_subscribers FOR DELETE TO authenticated USING (true);

CREATE POLICY "insert_contact" ON contact_messages FOR INSERT TO anon, authenticated WITH CHECK (true);
CREATE POLICY "select_contact" ON contact_messages FOR SELECT TO authenticated USING (true);
CREATE POLICY "update_contact" ON contact_messages FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "delete_contact" ON contact_messages FOR DELETE TO authenticated USING (true);

CREATE POLICY "select_audit" ON audit_logs FOR SELECT TO authenticated USING (user_id = auth.uid());
CREATE POLICY "insert_audit" ON audit_logs FOR INSERT TO authenticated WITH CHECK (user_id = auth.uid());
CREATE POLICY "update_audit" ON audit_logs FOR UPDATE TO authenticated USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());
CREATE POLICY "delete_audit" ON audit_logs FOR DELETE TO authenticated USING (user_id = auth.uid());
