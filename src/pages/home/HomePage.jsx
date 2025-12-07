import { useAuth } from "../../context/AuthContext";
import HeroSection from "../../components/home/HeroSection";
import StatsSection from "../../components/home/StatsSection";
import ServicesSection from "../../components/home/ServicesSection";
import ProcessSection from "../../components/home/ProcessSection";
import TestimonialsSection from "../../components/home/TestimonialsSection";
import CTASection from "../../components/home/CTASection";
import Footer from "../../components/home/Footer";

export default function HomePage() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen bg-slate-50">
      <HeroSection isAuthenticated={isAuthenticated} />
      <StatsSection />
      <ServicesSection />
      <ProcessSection />
      <TestimonialsSection />
      <CTASection />
      <Footer />
    </div>
  );
}
