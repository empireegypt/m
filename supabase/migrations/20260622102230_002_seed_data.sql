
-- Seed Categories
INSERT INTO categories (name_en, name_ar, slug, sort_order) VALUES
('Modern', 'عصري', 'modern', 1),
('Islamic', 'إسلامي', 'islamic', 2),
('Nature', 'طبيعة', 'nature', 3),
('Abstract', 'تجريدي', 'abstract', 4),
('Architecture', 'عمارة', 'architecture', 5),
('Kids', 'أطفال', 'kids', 6),
('Corporate', 'مؤسسي', 'corporate', 7),
('Restaurants', 'مطاعم', 'restaurants', 8),
('Healthcare', 'رعاية صحية', 'healthcare', 9),
('Hotels', 'فنادق', 'hotels', 10),
('Commercial', 'تجاري', 'commercial', 11),
('3D Art', 'فن ثلاثي الأبعاد', '3d-art', 12),
('Luxury', 'فاخر', 'luxury', 13),
('Decorative Panels', 'لوحات زخرفية', 'decorative-panels', 14),
('Wall Art', 'فن الجدران', 'wall-art', 15);

-- Seed Materials
INSERT INTO materials (name_en, name_ar, slug, description_en, description_ar, price_per_sqm, max_width_cm, max_height_cm, sort_order) VALUES
('Cladding Panels', 'ألواح الكلادينج', 'cladding', 'Premium aluminum composite cladding panels for exterior and interior use', 'ألواح الكلادينج الألومنيوم المركب للاستخدام الخارجي والداخلي', 85.00, 150, 350, 1),
('Glass', 'زجاج', 'glass', 'High-quality tempered glass printing for decorative applications', 'طباعة على الزجاج المقسى عالي الجودة للتطبيقات الزخرفية', 120.00, 120, 240, 2),
('Aluminum', 'ألومنيوم', 'aluminum', 'Durable aluminum sheets for long-lasting prints', 'صفائح الألومنيوم المتينة للطباعة طويلة الأمد', 95.00, 120, 240, 3),
('Stainless Steel', 'فولاذ مقاوم للصدأ', 'stainless-steel', 'Premium stainless steel panels for luxury environments', 'ألواح الفولاذ المقاوم للصدأ الفاخرة للبيئات الراقية', 150.00, 120, 240, 4),
('Foam Board', 'فوم بورد', 'foam-board', 'Lightweight foam board for displays and exhibitions', 'فوم بورد خفيف الوزن للعرض والمعارض', 35.00, 120, 240, 5),
('MDF Wood', 'خشب MDF', 'mdf-wood', 'Medium density fiberboard for warm interior aesthetics', 'ألواح الخشب متوسط الكثافة للجماليات الداخلية الدافئة', 65.00, 120, 240, 6),
('Paper', 'ورق', 'paper', 'High-resolution paper prints for posters and artwork', 'طباعة ورق عالية الدقة للملصقات والأعمال الفنية', 15.00, 120, 240, 7),
('Leather', 'جلد', 'leather', 'Genuine and synthetic leather printing for premium products', 'طباعة على الجلد الطبيعي والصناعي للمنتجات الفاخرة', 180.00, 120, 240, 8),
('Ceramic', 'سيراميك', 'ceramic', 'UV printing on ceramic tiles for lasting beauty', 'طباعة UV على البلاط الخزفي للجمال الدائم', 110.00, 120, 240, 9);

-- Seed Printing Types
INSERT INTO printing_types (name_en, name_ar, slug, description_en, description_ar, price_multiplier, sort_order) VALUES
('Flat UV Printing', 'طباعة UV مسطحة', 'flat-uv', 'Standard flat UV printing with vivid colors and sharp detail', 'طباعة UV مسطحة قياسية بألوان زاهية وتفاصيل حادة', 1.0, 1),
('Raised UV Printing', 'طباعة UV بارزة', 'raised-uv', 'Tactile raised printing for premium 3D-like texture', 'طباعة UV بارزة ملمسية لتأثير ثلاثي الأبعاد فاخر', 1.5, 2),
('Textured Printing', 'طباعة مزخرفة', 'textured', 'Rich textured surface printing for decorative applications', 'طباعة سطح مزخرف غني للتطبيقات الزخرفية', 1.35, 3);

-- Seed FAQs
INSERT INTO faqs (question_en, question_ar, answer_en, answer_ar, category, sort_order) VALUES
('What file formats do you accept for printing?', 'ما صيغ الملفات التي تقبلونها للطباعة؟', 'We accept JPG, JPEG, PNG, PDF, TIFF, PSD, and AI files. For best results, we recommend high-resolution files at 300 DPI or higher.', 'نقبل ملفات JPG وJPEG وPNG وPDF وTIFF وPSD وAI. للحصول على أفضل النتائج، نوصي بملفات عالية الدقة بدقة 300 DPI أو أعلى.', 'files', 1),
('What is the maximum printing size?', 'ما الحجم الأقصى للطباعة؟', 'For Cladding Panels, we can print up to 150cm × 350cm. For all other materials, the maximum size is 120cm × 240cm.', 'بالنسبة لألواح الكلادينج، يمكننا الطباعة حتى 150 سم × 350 سم. لجميع المواد الأخرى، الحجم الأقصى هو 120 سم × 240 سم.', 'sizes', 2),
('How long does production take?', 'كم يستغرق الإنتاج؟', 'Standard production takes 3-5 business days. Rush orders can be ready in 24-48 hours subject to availability.', 'يستغرق الإنتاج القياسي من 3 إلى 5 أيام عمل. يمكن إنجاز الطلبات العاجلة في غضون 24 إلى 48 ساعة حسب التوفر.', 'production', 3),
('Do you ship internationally?', 'هل تشحنون دولياً؟', 'Yes, we ship worldwide. Shipping costs and delivery times vary by destination. Contact us for a shipping quote.', 'نعم، نشحن إلى جميع أنحاء العالم. تتفاوت تكاليف الشحن وأوقات التسليم حسب الوجهة. اتصل بنا للحصول على عرض أسعار شحن.', 'shipping', 4),
('Can I upload my own design?', 'هل يمكنني رفع تصميمي الخاص؟', 'Absolutely! You can upload your artwork and use our smart pricing engine to configure materials, sizes, and get an instant quote.', 'بالتأكيد! يمكنك رفع عملك الفني واستخدام محرك التسعير الذكي لضبط المواد والأحجام والحصول على عرض أسعار فوري.', 'upload', 5),
('What is UV printing?', 'ما هي طباعة UV؟', 'UV printing uses ultraviolet light to cure ink instantly on the surface. It produces vibrant, durable prints that resist fading and are suitable for both indoor and outdoor applications.', 'تستخدم طباعة UV الضوء فوق البنفسجي لتثبيت الحبر فوراً على السطح. تنتج طبعات نابضة بالحياة ومتينة تقاوم التلاشي وهي مناسبة للتطبيقات الداخلية والخارجية.', 'printing', 6);

-- Seed Testimonials
INSERT INTO testimonials (customer_name, customer_title, company_name, rating, content_en, content_ar, is_featured, sort_order) VALUES
('Ahmed Al-Rashidi', 'Interior Designer', 'Modern Spaces LLC', 5, 'Ink Fusion transformed our client''s office with stunning UV-printed cladding panels. The quality is exceptional and delivery was on time. Highly recommended!', 'قامت Ink Fusion بتحويل مكتب عميلنا بألواح كلادينج مطبوعة UV مذهلة. الجودة استثنائية والتسليم كان في الوقت المحدد. أنصح بشدة!', true, 1),
('Sarah Johnson', 'Project Manager', 'Elite Hotels Group', 5, 'We use Ink Fusion for all our hotel renovation projects. The attention to detail and variety of materials available makes them our go-to printing partner.', 'نستخدم Ink Fusion لجميع مشاريع تجديد فندقنا. الاهتمام بالتفاصيل وتنوع المواد المتاحة يجعلها شريك الطباعة المفضل لدينا.', true, 2),
('Mohammed Al-Sayed', 'Restaurant Owner', 'Spice Route Restaurant', 5, 'The ceramic printed tiles for my restaurant kitchen are absolutely gorgeous. The colors are vibrant and the print has lasted over 2 years without fading.', 'البلاط الخزفي المطبوع لمطبخ مطعمي رائع للغاية. الألوان نابضة بالحياة وظلت الطباعة لأكثر من سنتين دون تلاشٍ.', true, 3),
('Lisa Chen', 'Marketing Director', 'TechVision Corp', 4, 'Fast turnaround, professional quality, and competitive pricing. Ink Fusion is our preferred vendor for all large-format printing needs.', 'أوقات تسليم سريعة وجودة احترافية وأسعار تنافسية. Ink Fusion هو المورد المفضل لدينا لجميع احتياجات الطباعة بالحجم الكبير.', true, 4),
('Khalid Al-Mansouri', 'Architect', 'Future Spaces Architecture', 5, 'The raised UV printing on stainless steel panels created a breathtaking feature wall for our luxury villa project. Ink Fusion exceeded all expectations.', 'خلقت الطباعة UV البارزة على ألواح الفولاذ المقاوم للصدأ جداراً مميزاً رائعاً لمشروع الفيلا الفاخرة لدينا. تجاوزت Ink Fusion جميع التوقعات.', false, 5);

-- Seed Shipping Zones
INSERT INTO shipping_zones (name_en, name_ar, country_code, base_cost, cost_per_kg, min_order_free_shipping, estimated_days_min, estimated_days_max) VALUES
('UAE - Local', 'الإمارات - محلي', 'AE', 25.00, 2.00, 500.00, 1, 3),
('UAE - Abu Dhabi', 'الإمارات - أبوظبي', 'AE', 35.00, 2.50, 500.00, 1, 2),
('Saudi Arabia', 'المملكة العربية السعودية', 'SA', 75.00, 5.00, 1000.00, 3, 5),
('Kuwait', 'الكويت', 'KW', 65.00, 4.50, 1000.00, 3, 5),
('Qatar', 'قطر', 'QA', 65.00, 4.50, 1000.00, 3, 5),
('Bahrain', 'البحرين', 'BH', 60.00, 4.00, 1000.00, 3, 5),
('Oman', 'عُمان', 'OM', 70.00, 4.50, 1000.00, 3, 5),
('International', 'دولي', NULL, 150.00, 8.00, NULL, 7, 14);

-- Seed Settings
INSERT INTO settings (key, value, description) VALUES
('company_name_en', 'Ink Fusion Printing Services', 'Company name in English'),
('company_name_ar', 'خدمات طباعة Ink Fusion', 'Company name in Arabic'),
('company_email', 'info@inkfusion.ae', 'Primary contact email'),
('company_phone', '+971 4 123 4567', 'Primary phone number'),
('company_whatsapp', '+971 50 123 4567', 'WhatsApp number'),
('company_address_en', 'Dubai Industrial City, Dubai, UAE', 'Company address in English'),
('company_address_ar', 'مدينة دبي الصناعية، دبي، الإمارات', 'Company address in Arabic'),
('packaging_cost_per_sqm', '5.00', 'Packaging cost per square meter'),
('min_order_value', '50.00', 'Minimum order value in AED'),
('currency', 'AED', 'Default currency'),
('vat_percent', '5', 'VAT percentage'),
('facebook_url', 'https://facebook.com/inkfusion', 'Facebook page URL'),
('instagram_url', 'https://instagram.com/inkfusion', 'Instagram profile URL'),
('linkedin_url', 'https://linkedin.com/company/inkfusion', 'LinkedIn page URL');

-- Seed sample designs (using Pexels images)
INSERT INTO designs (title_en, title_ar, slug, description_en, description_ar, image_url, thumbnail_url, width_px, height_px, dpi, aspect_ratio, category_id, is_featured) VALUES
('Golden Flower Art', 'فن الزهرة الذهبية', 'golden-flower-art', 'Elegant botanical art featuring a blue flower with golden accents, perfect for luxury interiors', 'فن نباتي أنيق يضم زهرة زرقاء بلمسات ذهبية، مثالية للمساحات الداخلية الفاخرة', 'https://images.pexels.com/photos/931177/pexels-photo-931177.jpeg', 'https://images.pexels.com/photos/931177/pexels-photo-931177.jpeg?w=400', 3456, 4608, 300, 0.75, (SELECT id FROM categories WHERE slug = 'nature'), true),
('Abstract Gold Feathers', 'ريش ذهبي تجريدي', 'abstract-gold-feathers', 'Luxurious abstract composition with golden and white feathers', 'تكوين تجريدي فاخر بريش ذهبي وأبيض', 'https://images.pexels.com/photos/1183992/pexels-photo-1183992.jpeg', 'https://images.pexels.com/photos/1183992/pexels-photo-1183992.jpeg?w=400', 4608, 4608, 300, 1.0, (SELECT id FROM categories WHERE slug = 'abstract'), true),
('Blue Floral Watercolor', 'ورد أزرق بألوان مائية', 'blue-floral-watercolor', 'Stunning blue watercolor floral arrangement with golden leaf details', 'ترتيب زهري مائي أزرق مذهل مع تفاصيل ورقة ذهبية', 'https://images.pexels.com/photos/931177/pexels-photo-931177.jpeg', 'https://images.pexels.com/photos/931177/pexels-photo-931177.jpeg?w=400', 4200, 4200, 300, 1.0, (SELECT id FROM categories WHERE slug = 'nature'), true),
('Crimson Poppy Close-up', 'المقربة من الخشخاش القرمزي', 'crimson-poppy-closeup', 'Dramatic macro photography of a red poppy with water droplets', 'تصوير مقرب درامي لخشخاش أحمر مع قطرات ماء', 'https://images.pexels.com/photos/56866/garden-rose-red-pink-56866.jpeg', 'https://images.pexels.com/photos/56866/garden-rose-red-pink-56866.jpeg?w=400', 3024, 4032, 300, 0.75, (SELECT id FROM categories WHERE slug = 'nature'), true),
('Sunflower Oil Painting', 'لوحة زيتية لعباد الشمس', 'sunflower-oil-painting', 'Vibrant impressionist-style oil painting of a sunflower', 'لوحة زيتية بأسلوب انطباعي نابضة بالحياة لعباد الشمس', 'https://images.pexels.com/photos/33044/sunflower-sun-summer-yellow.jpg', 'https://images.pexels.com/photos/33044/sunflower-sun-summer-yellow.jpg?w=400', 3024, 4032, 300, 0.75, (SELECT id FROM categories WHERE slug = 'nature'), true),
('Mountain Landscape', 'منظر طبيعي جبلي', 'mountain-landscape', 'Majestic mountain landscape with dramatic lighting', 'منظر جبلي مهيب مع إضاءة درامية', 'https://images.pexels.com/photos/147411/italy-mountains-dawn-sky-147411.jpeg', 'https://images.pexels.com/photos/147411/italy-mountains-dawn-sky-147411.jpeg?w=400', 5184, 3456, 300, 1.5, (SELECT id FROM categories WHERE slug = 'nature'), false),
('Modern City Architecture', 'عمارة المدينة الحديثة', 'modern-city-architecture', 'Sleek modern urban architecture photography', 'تصوير العمارة الحضرية الحديثة الأنيقة', 'https://images.pexels.com/photos/236698/pexels-photo-236698.jpeg', 'https://images.pexels.com/photos/236698/pexels-photo-236698.jpeg?w=400', 5184, 3456, 300, 1.5, (SELECT id FROM categories WHERE slug = 'architecture'), false),
('Abstract Waves', 'موجات تجريدية', 'abstract-waves', 'Dynamic abstract composition with flowing waves and gradients', 'تكوين تجريدي ديناميكي مع موجات متدفقة وتدرجات', 'https://images.pexels.com/photos/1103970/pexels-photo-1103970.jpeg', 'https://images.pexels.com/photos/1103970/pexels-photo-1103970.jpeg?w=400', 4608, 3072, 300, 1.5, (SELECT id FROM categories WHERE slug = 'abstract'), false),
('Tropical Leaves', 'أوراق استوائية', 'tropical-leaves', 'Lush tropical leaves pattern for a fresh interior feel', 'نمط أوراق استوائية خضراء لشعور داخلي منعش', 'https://images.pexels.com/photos/1072179/pexels-photo-1072179.jpeg', 'https://images.pexels.com/photos/1072179/pexels-photo-1072179.jpeg?w=400', 4608, 3072, 300, 1.5, (SELECT id FROM categories WHERE slug = 'nature'), false),
('Desert Dunes', 'كثبان الصحراء', 'desert-dunes', 'Serene desert dunes at golden hour, perfect for luxury spaces', 'كثبان الصحراء الهادئة في الساعة الذهبية، مثالية للمساحات الفاخرة', 'https://images.pexels.com/photos/60013/desert-sand-dunes-egypt-60013.jpg', 'https://images.pexels.com/photos/60013/desert-sand-dunes-egypt-60013.jpg?w=400', 5472, 3648, 300, 1.5, (SELECT id FROM categories WHERE slug = 'nature'), false),
('Ocean Sunset', 'غروب المحيط', 'ocean-sunset', 'Breathtaking ocean sunset with vibrant warm colors', 'غروب محيطي رائع الجمال مع ألوان دافئة نابضة بالحياة', 'https://images.pexels.com/photos/1032650/pexels-photo-1032650.jpeg', 'https://images.pexels.com/photos/1032650/pexels-photo-1032650.jpeg?w=400', 5472, 3648, 300, 1.5, (SELECT id FROM categories WHERE slug = 'nature'), false),
('Geometric Pattern', 'نمط هندسي', 'geometric-pattern', 'Elegant Islamic-inspired geometric pattern for wall art', 'نمط هندسي أنيق مستوحى من الفن الإسلامي لفن الجدران', 'https://images.pexels.com/photos/2693212/pexels-photo-2693212.png', 'https://images.pexels.com/photos/2693212/pexels-photo-2693212.png?w=400', 4000, 4000, 300, 1.0, (SELECT id FROM categories WHERE slug = 'islamic'), false);
