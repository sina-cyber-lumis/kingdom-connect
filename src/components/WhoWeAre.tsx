import { motion } from "framer-motion";
import { Handshake, Award, Globe, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const differentiators = [
  {
    icon: Handshake,
    title: "Blue-Chip Partnerships",
    description:
      "Shell, Swissport, Gate Gourmet, PETRONAS chose Asyad as their Saudi gateway.",
  },
  {
    icon: Award,
    title: "Governance-First Approach",
    description:
      "ISO certifications, financial close proven track record, 10%+ IRR hurdle on PPP projects.",
  },
  {
    icon: Globe,
    title: "Saudi Market Mastery",
    description:
      "47 years navigating regulatory frameworks, cultural context, and government priorities.",
  },
];

const metrics = [
  { value: "47", label: "Years", sublabel: "Operating" },
  { value: "6", label: "Sectors", sublabel: "Strategic Business" },
  { value: "SAR 2B+", label: "PPP", sublabel: "Projects Delivered" },
  { value: "3,500+", label: "Staff", sublabel: "ACGC Alone" },
  { value: "10%+", label: "IRR", sublabel: "Hurdle Rate" },
  { value: "952", label: "Units", sublabel: "Sarah Village" },
  { value: "785", label: "Rooms", sublabel: "M Hotel Makkah" },
  { value: "500", label: "Shell", sublabel: "Stations Planned" },
  { value: "5", label: "Airports", sublabel: "Swissport Operations" },
  { value: "35+", label: "Doctors", sublabel: "Healthcare Centers" },
  { value: "24", label: "Daily", sublabel: "Surgeries MRC Cure" },
  { value: "200M+", label: "Meals", sublabel: "Gate Gourmet Annually" },
];

export function WhoWeAre() {
  return (
    <section id="about" className="section-padding bg-background">
      <div className="container-elegant">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-accent font-semibold tracking-wider uppercase text-sm"
          >
            Who We Are
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-4 mb-6"
          >
            47 Years of Operational Discipline
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-muted-foreground leading-relaxed"
          >
            Asyad is not an opportunistic investor. We are builders. We enter sectors with 
            multi-decade horizons, align with best-in-class global partners, and operate with 
            the governance discipline our stakeholders expect.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-muted-foreground mt-4 leading-relaxed"
          >
            Founded in 1975 by Eng. Osama Alsayed, Asyad began in construction and systematically 
            expanded into infrastructure, PPP projects, aviation, energy, real estate, and healthcare. 
            Today, we operate as a diversified holding company managing wholly-owned subsidiaries and 
            strategic joint ventures across six business sectors.
          </motion.p>
        </div>

        {/* Differentiators Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {differentiators.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group p-8 bg-secondary/50 rounded-2xl hover:bg-secondary transition-all duration-300 hover:shadow-card"
            >
              <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors">
                <item.icon className="w-7 h-7 text-accent" />
              </div>
              <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                {item.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* By The Numbers */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-navy rounded-3xl p-8 md:p-12"
        >
          <h3 className="font-display text-2xl md:text-3xl font-bold text-primary-foreground mb-10 text-center">
            By the Numbers
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {metrics.map((metric, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="metric-card bg-primary-foreground/5 rounded-xl hover:bg-primary-foreground/10 transition-colors"
              >
                <span className="font-display text-2xl md:text-3xl font-bold text-accent-light">
                  {metric.value}
                </span>
                <span className="text-xs font-semibold uppercase tracking-wider text-primary-foreground/80 mt-1">
                  {metric.label}
                </span>
                <span className="text-xs text-primary-foreground/50">
                  {metric.sublabel}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <Button
            variant="outline"
            size="lg"
            className="border-accent text-accent hover:bg-accent hover:text-accent-foreground"
          >
            Learn About Our Approach
            <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
