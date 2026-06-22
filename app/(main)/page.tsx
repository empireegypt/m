import HeroSection from '@/components/home/HeroSection';
import AboutSection from '@/components/home/AboutSection';
import MaterialsSection from '@/components/home/MaterialsSection';
import PrintingTypesSection from '@/components/home/PrintingTypesSection';
import FeaturedDesigns from '@/components/home/FeaturedDesigns';
import TestimonialsSection from '@/components/home/TestimonialsSection';
import FAQSection from '@/components/home/FAQSection';
import CTASection from '@/components/home/CTASection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <MaterialsSection />
      <PrintingTypesSection />
      <FeaturedDesigns />
      <TestimonialsSection />
      <FAQSection />
      <CTASection />
    </>
  );
}
