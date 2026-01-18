import { motion } from "framer-motion";
import { ArrowRight, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import shellLogo from "@/assets/partners/shell-new.png";
import swissportLogo from "@/assets/partners/swissport.png";
import gateGourmetLogo from "@/assets/partners/gate-gourmet.svg";
import petronasLogo from "@/assets/partners/petronas.png";
import aramcoLogo from "@/assets/partners/aramco.png";
import ortegaLogo from "@/assets/partners/ortega-family.jpg";

const partners = [
  {
    name: "Shell",
    logo: shellLogo,
    description: "Exclusive fuel station licensee across Saudi Arabia. 500 stations planned.",
  },
  {
    name: "Swissport",
    logo: swissportLogo,
    description: "51% JV partner, ground handling at 5 major airports.",
  },
  {
    name: "Gate Gourmet",
    logo: gateGourmetLogo,
    description: "In-flight catering JV, Jeddah facility operational 2024.",
  },
  {
    name: "PETRONAS",
    logo: petronasLogo,
    description: "Technical partner, aviation fueling services at KKIA.",
  },
  {
    name: "Aramco",
    logo: aramcoLogo,
    description: "Strategic co-investor in Aramco PPP residential projects.",
  },
  {
    name: "Ortega Family",
    logo: ortegaLogo,
    description: "Real estate co-investor, international assets.",
  },
];

const reasons = [
  "47 years of Saudi market knowledge",
  "Governance standards that meet international requirements",
  "Proven execution capability on billion-riyal projects",
  "Financial stability through diversified cash flows",
  "Long-term commitment aligned with partner objectives",
];

export function GlobalPartnerships() {
  return (
    <section id="partnerships" className="section-padding bg-background">
      <div className="container-elegant">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-accent font-semibold tracking-wider uppercase text-sm"
          >
            Global Partnerships
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-4 mb-6"
          >
            Global Expertise. Local Execution.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-muted-foreground"
          >
            Asyad's track record is built on strategic partnerships with industry leaders who trust us 
            to navigate Saudi Arabia's regulatory environment, cultural context, and operational complexities.
          </motion.p>
        </div>

        {/* Partners Grid with Logos */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {partners.map((partner, index) => (
            <motion.div
              key={partner.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group p-8 bg-secondary/50 rounded-2xl hover:bg-secondary transition-all duration-300 hover:shadow-card border border-transparent hover:border-accent/20"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-20 h-20 bg-white rounded-xl flex items-center justify-center shadow-sm border border-border/50 p-2">
                  <img 
                    src={partner.logo} 
                    alt={partner.name} 
                    className="w-full h-full object-contain"
                  />
                </div>
                <h3 className="font-display text-xl font-semibold text-foreground">
                  {partner.name}
                </h3>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                {partner.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Why Choose Asyad */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-primary to-primary/90 rounded-3xl p-8 md:p-12"
        >
          <div className="max-w-3xl mx-auto text-center">
            <h3 className="font-display text-2xl md:text-3xl font-bold text-primary-foreground mb-8">
              Why Global Leaders Choose Asyad
            </h3>
            <div className="grid md:grid-cols-2 gap-4 text-left">
              {reasons.map((reason, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <CheckCircle className="w-5 h-5 text-accent-light flex-shrink-0 mt-0.5" />
                  <span className="text-primary-foreground/90">{reason}</span>
                </motion.div>
              ))}
            </div>
            <Button
              size="lg"
              className="mt-10 bg-accent hover:bg-accent-dark text-accent-foreground"
            >
              View All Partnerships
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
