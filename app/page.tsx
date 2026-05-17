import HeroSection from '@/components/home/HeroSection';
import VehicleCarousel from '@/components/home/VehicleCarousel';
import PackagesSection from '@/components/home/PackagesSection';
import WhyChooseUs from '@/components/home/WhyChooseUs';
import DestinationsGrid from '@/components/home/DestinationsGrid';
import Testimonials from '@/components/home/Testimonials';
import TravelTimeline from '@/components/home/TravelTimeline';
import GalleryPreview from '@/components/home/GalleryPreview';
import CTABanner from '@/components/home/CTABanner';

export default function Home() {
  return (
    <div className="flex flex-col w-full min-h-screen">
      {/* 1. Full-screen Cinematic Hero Section */}
      <HeroSection />

      {/* 2. Horizontal featured vehicles grid showcase */}
      <VehicleCarousel />

      {/* 3. Reusable curated luxury tour packages section */}
      <PackagesSection />

      {/* 4. Split layout features & travel metrics showcase */}
      <WhyChooseUs />

      {/* 5. Custom destinations grid mosaic with hover highlights */}
      <DestinationsGrid />

      {/* 6. Infinite scroll marquee guest stories */}
      <Testimonials />

      {/* 7. Animated vertical roadmap timeline */}
      <TravelTimeline />

      {/* 8. Masonry gallery preview grid */}
      <GalleryPreview />

      {/* 9. Light blue high-conversion WhatsApp banner */}
      <CTABanner />
    </div>
  );
}

