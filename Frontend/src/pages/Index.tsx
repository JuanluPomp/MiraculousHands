import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { CustomCursor } from "@/components/CustomCursor";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { TrustBar } from "@/components/TrustBar";
import { Services } from "@/components/Services";
import { ComplementaryServices } from "@/components/ComplementaryServices";
import { Programs } from "@/components/Programs";
import { HowItWorks } from "@/components/HowItWorks";
import { Stats } from "@/components/Stats";
import { BookingSection } from "@/features/bookings";
import { Extras } from "@/components/Extras";
import { Footer } from "@/components/Footer";
import { ChatWidget } from "@/features/chat";

const Index = () => {
  useScrollReveal();

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <Services />
        <ComplementaryServices />
        <Programs />
        <HowItWorks />
        <Stats />
        <BookingSection />
        <Extras />
      </main>
      <Footer />
      <ChatWidget />
    </div>
  );
};

export default Index;
