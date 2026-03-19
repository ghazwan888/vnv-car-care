import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import TrustSection from '@/components/TrustSection';
import ServicesSection from '@/components/ServicesSection';
import SpecialOfferSection from '@/components/SpecialOfferSection';
import GallerySection from '@/components/GallerySection';
import ReviewsSection from '@/components/ReviewsSection';
import LoyaltySection from '@/components/LoyaltySection';
import CTASection from '@/components/CTASection';
import WorkingHoursSection from '@/components/WorkingHoursSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import FloatingButtons from '@/components/FloatingButtons';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <TrustSection />
      <ServicesSection />
      <SpecialOfferSection />
      <GallerySection />
      <ReviewsSection />
      <LoyaltySection />
      <CTASection />
      <WorkingHoursSection />
      <ContactSection />
      <Footer />
      <FloatingButtons />
    </div>
  );
};

export default Index;
