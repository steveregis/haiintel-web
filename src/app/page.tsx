import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { HeroSection } from "@/components/sections/hero-section";
import { FeaturesSection } from "@/components/sections/features-section";
import { ValuePropSection } from "@/components/sections/value-prop-section";
import { HowItWorksSection } from "@/components/sections/how-it-works-section";
import { CtaSection } from "@/components/sections/cta-section";
import { IpSection } from "@/components/sections/ip-section";
import { Doodle } from "@/components/doodle";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground relative">
      <Doodle
        name="arrow"
        className="absolute top-[15%] left-[10%] w-32 h-32 text-black/50 animate-float-1"
        style={{ transform: 'rotate(-45deg)' }}
      />
       <Doodle
        name="swirl"
        className="absolute bottom-[20%] left-[8%] w-24 h-24 text-black/60 animate-float-3"
      />

      <Header />
      <main className="flex-1">
        <HeroSection />
        <div className="bg-background border-t border-b border-black/10">
          <FeaturesSection />
        </div>
        <div className="bg-secondary border-t border-b border-black/10">
          <ValuePropSection />
        </div>
        <div className="bg-background border-t border-b border-black/10">
          <IpSection />
        </div>
        <div className="bg-secondary border-t border-b border-black/10">
          <HowItWorksSection />
        </div>
        <div className="bg-background border-t border-b border-black/10">
          <CtaSection />
        </div>
      </main>
      <Footer />
    </div>
  );
}
