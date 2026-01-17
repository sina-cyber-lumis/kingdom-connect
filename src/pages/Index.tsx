import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { WhoWeAre } from "@/components/WhoWeAre";
import { SectorsGrid } from "@/components/SectorsGrid";
import { GlobalPartnerships } from "@/components/GlobalPartnerships";
import { Vision2030 } from "@/components/Vision2030";
import { TrackRecord } from "@/components/TrackRecord";
import { FinalCTA } from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <WhoWeAre />
        <SectorsGrid />
        <GlobalPartnerships />
        <Vision2030 />
        <TrackRecord />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
