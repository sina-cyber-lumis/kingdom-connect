import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const visionSectors = [
  {
    title: "PPP Projects — Private Sector Infrastructure Financing",
    content:
      "SAR 2.75B+ in executed projects supporting the National Center for Privatization's 200+ project pipeline. 1,700+ residential units delivered for Saudi Aramco workforce. Financial close achieved on all active mega-projects.",
  },
  {
    title: "Aviation — Tourism & Hajj/Umrah Capacity Expansion",
    content:
      "Ground handling at 5 major airports (Swissport). In-flight catering facility operational in Jeddah serving peak Hajj/Umrah demand (Gate Gourmet, 200M+ meals annually). Aviation fueling infrastructure at KKIA Riyadh (UFC/PETRONAS). Business aviation services supporting private sector mobility. Directly advancing the Kingdom's 30 million annual visitor target.",
  },
  {
    title: "Energy & Technology — Retail Modernization & Digital Economy",
    content:
      "500 Shell-branded fuel stations planned nationwide, elevating customer experience and operational standards. SNC delivering cybersecurity and IT infrastructure for government and defense clients (20+ years). Hakeem Care digital health platform expanding telemedicine access. ATTS power and water services supporting Vision 2030 mega-project utilities across 4 Kingdom branches.",
  },
  {
    title: "Real Estate — Tourism Infrastructure & Quality Housing",
    content:
      "785 operational hotel rooms in Makkah serving Hajj/Umrah visitors (M Hotel by Millennium). 952 residential units providing quality family housing (Sarah Village, Al Khobar). Portfolio transformed from 60% land bank (2008) to 90% yield-generating assets (2024). SAR 600M+ in active commercial and residential development (Kings Road, Yamamah Project). International assets demonstrate investment capability (Bulgari Paris, Sienna Views Dubai).",
  },
  {
    title: "Healthcare — Healthcare Accessibility & Pharmaceutical Localization",
    content:
      "Multi-specialty medical centers operational with 35+ doctors, 24 daily surgeries, 3,000+ patients served (EMC, Al-Manar, MRC Cure). Swiss Lab diagnostic services expanding to 8 labs + 12 collection centers across 8 cities (5-year plan). Deef Pharmaceutical manufacturing in Qassim with MENA distribution. Hakeem Care telemedicine platform integrated with medical centers. Value-Based Healthcare model improving outcomes and cost efficiency.",
  },
  {
    title: "Infrastructure — Economic Diversification & Job Creation",
    content:
      "3,500+ professionals employed (ACGC alone) with Saudization and skills development. ISO 9001-2015 and ISO 45001-2018 certified operations ensuring international standards. 40+ years delivering airport terminals, industrial facilities, residential compounds. BOOT capability deployed on public-private infrastructure projects. Operations and maintenance services ensuring long-term asset performance across the Kingdom's critical infrastructure.",
  },
];

export function Vision2030() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="vision" className="section-padding bg-secondary/30">
      <div className="container-elegant">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-accent font-semibold tracking-wider uppercase text-sm"
          >
            Vision 2030 Alignment
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-4 mb-6"
          >
            Aligned With the Kingdom's Transformation
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-muted-foreground"
          >
            Since 2015, Asyad has strategically positioned its portfolio to support Saudi Arabia's 
            economic transformation. Our investments directly advance Vision 2030 objectives across 
            infrastructure development, private sector activation, economic diversification, and 
            quality of life enhancement.
          </motion.p>
        </div>

        {/* Accordion */}
        <div className="max-w-4xl mx-auto space-y-4">
          {visionSectors.map((sector, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="bg-card rounded-xl overflow-hidden shadow-soft border border-border"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-secondary/50 transition-colors"
              >
                <span className="font-display text-lg font-semibold text-foreground pr-4">
                  {sector.title}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-accent flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-6 text-muted-foreground leading-relaxed">
                      {sector.content}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* Closing Statement */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center max-w-3xl mx-auto"
        >
          <p className="text-lg text-foreground font-medium italic border-l-4 border-accent pl-6 text-left">
            "Our commitment to Vision 2030 is not rhetorical. It is operational. Every project we execute, 
            every partnership we forge, and every sector we enter is evaluated through the lens of national contribution."
          </p>
          <Button
            variant="outline"
            size="lg"
            className="mt-10 border-accent text-accent hover:bg-accent hover:text-accent-foreground"
          >
            Learn About Our Strategic Approach
            <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
