import { motion } from "framer-motion";
import { ArrowRight, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-riyadh.avif";
import shellLogoColor from "@/assets/partners/shell-new.png";
import shellLogoWhite from "@/assets/partners/shell-white.png";
import swissportLogo from "@/assets/partners/swissport.png";
import gateGourmetLogo from "@/assets/partners/gate-gourmet.svg";
import petronasLogo from "@/assets/partners/petronas.png";
import aramcoLogo from "@/assets/partners/aramco.png";

const proofAnchors = [
  { value: "47", label: "Years", sublabel: "Of Operations Since 1975" },
  { value: "6", label: "Sectors", sublabel: "Infrastructure to Healthcare" },
  { value: "SAR 2.75B+", label: "Delivered", sublabel: "In PPP Projects" },
  { value: "5", label: "Global", sublabel: "Fortune 500 Partners" },
];


export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Saudi Arabia Infrastructure"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-primary/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 container-elegant pt-32 pb-20">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/20 text-accent-light text-sm font-medium mb-6">
              <Building2 className="w-4 h-4" />
              Multi-Sector Investment Platform
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-primary-foreground leading-tight mb-6"
          >
            Building Saudi Arabia's Future Through{" "}
            <span className="text-accent-light">Strategic Partnerships</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-primary-foreground/80 max-w-2xl mb-10 leading-relaxed"
          >
            Asyad Holding Group is a multi-sector investment platform with 47 years of operational discipline, 
            driving infrastructure, aviation, energy, healthcare, real estate, and public-private partnerships 
            across the Kingdom.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 mb-16"
          >
            <Button
              size="lg"
              className="bg-accent hover:bg-accent-dark text-accent-foreground font-semibold px-8 py-6 text-lg shadow-gold"
            >
              Explore Our Sectors
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-foreground bg-white text-foreground hover:bg-foreground hover:text-white px-8 py-6 text-lg font-semibold"
            >
              Partner With Us
            </Button>
          </motion.div>
        </div>

        {/* Proof Anchors */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-10 py-10 border-t border-primary-foreground/20"
        >
          {proofAnchors.map((anchor, index) => (
            <div key={index} className="text-center md:text-left">
              <div className="font-display text-3xl lg:text-4xl font-bold text-accent-light">
                {anchor.value}
              </div>
              <div className="text-sm font-semibold text-primary-foreground uppercase tracking-wider mt-1">
                {anchor.label}
              </div>
              <div className="text-xs text-primary-foreground/60 mt-1">
                {anchor.sublabel}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Partner Logos - Monochrome */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-12 pt-8 border-t border-primary-foreground/10"
        >
          <div className="flex flex-wrap gap-8 md:gap-12 items-center justify-start">
            <img src={shellLogoWhite} alt="Shell" className="h-10 md:h-12 w-auto opacity-70" />
            <img src={swissportLogo} alt="Swissport" className="h-8 md:h-10 w-auto grayscale invert brightness-0 invert opacity-60" />
            <img src={gateGourmetLogo} alt="Gate Gourmet" className="h-6 md:h-8 w-auto grayscale invert brightness-0 invert opacity-60" />
            <img src={petronasLogo} alt="PETRONAS" className="h-10 md:h-12 w-auto grayscale invert brightness-0 invert opacity-60" />
            <img src={aramcoLogo} alt="Aramco" className="h-8 md:h-10 w-auto grayscale invert brightness-0 invert opacity-60" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
