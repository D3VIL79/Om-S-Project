import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import OngoingProjectsSection from "@/components/OngoingProjectsSection";
import VisionPolicyCarousel from "@/components/VisionPolicyCarousel";
import MilestonesSection from "@/components/MilestonesSection";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import InfoModal from "@/components/InfoModal";

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-x-clip bg-white dark:bg-[#0b0f17] text-[#191514] dark:text-[#f3f4f6] transition-colors">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <OngoingProjectsSection />
      <VisionPolicyCarousel />
      <MilestonesSection />
      <Footer />
      <WhatsAppFloat />
      <InfoModal />
    </main>
  );
}
