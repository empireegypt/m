import './globals.css';
import type { Metadata } from 'next';
import { LanguageProvider } from '@/context/LanguageContext';
import { CartProvider } from '@/context/CartContext';
import { Toaster } from '@/components/ui/sonner';

export const metadata: Metadata = {
  metadataBase: new URL('https://inkfusion.ae'),
  title: {
    default: 'Ink Fusion Printing Services | Premium UV Printing UAE',
    template: '%s | Ink Fusion Printing',
  },
  description:
    "UAE's leading UV printing specialists. Print on cladding, glass, aluminum, ceramic, MDF and more. Browse 10,000+ ready designs or upload your own artwork.",
  keywords: [
    'UV printing UAE',
    'custom printing Dubai',
    'cladding panel printing',
    'ceramic tile printing',
    'wall art printing',
    'large format printing UAE',
    'طباعة UV الإمارات',
    'طباعة مخصصة دبي',
  ],
  authors: [{ name: 'Ink Fusion Printing Services' }],
  creator: 'Ink Fusion Printing Services',
  publisher: 'Ink Fusion Printing Services',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_AE',
    alternateLocale: 'ar_AE',
    url: 'https://inkfusion.ae',
    siteName: 'Ink Fusion Printing Services',
    title: 'Ink Fusion Printing Services | Premium UV Printing UAE',
    description:
      "UAE's leading UV printing specialists. Print on cladding, glass, aluminum, ceramic, MDF and more.",
    images: [
      {
        url: 'https://images.pexels.com/photos/1103970/pexels-photo-1103970.jpeg',
        width: 1200,
        height: 630,
        alt: 'Ink Fusion Printing Services',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ink Fusion Printing Services',
    description: "UAE's leading UV printing specialists",
    images: ['https://images.pexels.com/photos/1103970/pexels-photo-1103970.jpeg'],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cairo:wght@300;400;500;600;700;800&family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'LocalBusiness',
              name: 'Ink Fusion Printing Services',
              description:
                "UAE's premier UV printing specialists offering flat UV, raised UV, and textured printing on cladding, glass, aluminum, ceramic, MDF, and more.",
              url: 'https://inkfusion.ae',
              telephone: '+971-4-123-4567',
              email: 'info@inkfusion.ae',
              address: {
                '@type': 'PostalAddress',
                streetAddress: 'Dubai Industrial City',
                addressLocality: 'Dubai',
                addressCountry: 'AE',
              },
              openingHours: 'Mo-Sa 08:00-19:00',
              priceRange: '$$',
              currenciesAccepted: 'AED',
              areaServed: ['AE', 'SA', 'KW', 'QA', 'BH', 'OM'],
              serviceType: [
                'UV Printing',
                'Large Format Printing',
                'Cladding Panel Printing',
                'Glass Printing',
                'Ceramic Printing',
              ],
            }),
          }}
        />
      </head>
      <body className="font-en antialiased">
        <LanguageProvider>
          <CartProvider>
            {children}
            <Toaster richColors position="top-right" />
          </CartProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
