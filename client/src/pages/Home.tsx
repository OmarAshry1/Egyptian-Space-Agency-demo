import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import AboutSection from "@/components/AboutSection";
import MissionsSection from "@/components/MissionsSection";
import NewsSection from "@/components/NewsSection";
import GallerySection from "@/components/GallerySection";
import CareersSection from "@/components/CareersSection";
import CEOSection from "@/components/CEOSection";
import Footer from "@/components/Footer";
import StarfieldBackground from "@/components/StarfieldBackground";
import ScrollToTop from "@/components/ScrollToTop";

export default function Home() {
  return (
    <div className="relative min-h-screen">
      <StarfieldBackground />
      <Navigation />
      <main className="relative z-10">
        <Hero />
        <AboutSection />
        <MissionsSection />
        <NewsSection />
        <CEOSection />
        <GallerySection />
        <CareersSection />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}
