import TopBanner from '@/components/sections/top-banner';
import NavigationHeader from '@/components/sections/navigation-header';
import HeroCarousel from '@/components/sections/hero-carousel';
import FreeDeliveryBanner from '@/components/sections/free-delivery-banner';
import CategoryGrid from '@/components/sections/category-grid';
import FeaturedProducts from '@/components/sections/featured-products';
import QualityCareBanner from '@/components/sections/quality-care-banner';
import HealthcareProfessionalsBanner from '@/components/sections/healthcare-professionals-banner';
import OurFeaturedItems from '@/components/sections/our-featured-items';
import MedicineRangeBanners from '@/components/sections/medicine-range-banners';
import CustomerTestimonials from '@/components/sections/customer-testimonials';
import BlogSection from '@/components/sections/blog-section';
import TrustStandardsBanner from '@/components/sections/trust-standards-banner';
import CtaBanner from '@/components/sections/cta-banner';
import FeaturesGrid from '@/components/sections/features-grid';
import Footer from '@/components/sections/footer';
import WhatsAppChatButton from '@/components/sections/whatsapp-chat-button';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background">
      <TopBanner />
      <NavigationHeader />
      <HeroCarousel />
      <FreeDeliveryBanner />
      <CategoryGrid />
      <FeaturedProducts />
      <QualityCareBanner />
      <HealthcareProfessionalsBanner />
      <OurFeaturedItems />
      <MedicineRangeBanners />
      <CustomerTestimonials />
      <BlogSection />
      <TrustStandardsBanner />
      <CtaBanner />
      <FeaturesGrid />
      <Footer />
      <WhatsAppChatButton />
    </main>
  );
}