import { motion } from "framer-motion";
import { Briefcase, FileText, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function FinalCTA() {
  return (
    <section className="section-padding bg-gradient-navy">
      <div className="container-elegant">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-6"
          >
            Partner With Asyad
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-primary-foreground/80 max-w-2xl mx-auto mb-12"
          >
            Whether you're a global corporation seeking Saudi market entry, an investor evaluating 
            private equity opportunities, or a government entity exploring PPP structures, Asyad brings 
            47 years of operational discipline and strategic partnerships to the table.
          </motion.p>

          {/* Action Grid */}
          <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-primary-foreground/10 backdrop-blur-sm rounded-2xl p-8 text-left border border-primary-foreground/10"
            >
              <div className="w-14 h-14 bg-accent/20 rounded-xl flex items-center justify-center mb-6">
                <Briefcase className="w-7 h-7 text-accent-light" />
              </div>
              <h3 className="font-display text-xl font-semibold text-primary-foreground mb-3">
                Discuss Partnership Opportunities
              </h3>
              <p className="text-primary-foreground/70 mb-6 text-sm">
                Connect with our team to explore joint ventures, market entry, or investment opportunities.
              </p>
              <Button className="w-full bg-accent hover:bg-accent-dark text-accent-foreground">
                Contact Us
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="bg-primary-foreground/10 backdrop-blur-sm rounded-2xl p-8 text-left border border-primary-foreground/10"
            >
              <div className="w-14 h-14 bg-accent/20 rounded-xl flex items-center justify-center mb-6">
                <FileText className="w-7 h-7 text-accent-light" />
              </div>
              <h3 className="font-display text-xl font-semibold text-primary-foreground mb-3">
                Download Company Profile
              </h3>
              <p className="text-primary-foreground/70 mb-6 text-sm">
                Get comprehensive overview of Asyad's portfolio, track record, and strategic positioning.
              </p>
              <Button
                variant="outline"
                className="w-full border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
              >
                Download PDF
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
