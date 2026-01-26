import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";
import { 
  Target, 
  Handshake, 
  Clock, 
  Award, 
  Users, 
  Building2,
  ArrowRight,
  TrendingUp,
  Shield,
  FileText
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const proofAnchors = [
  { value: "SAR 2.75B+", label: "Deployed" },
  { value: "100%", label: "Financial Close Rate" },
  { value: "6", label: "Strategic Sectors" },
  { value: "47", label: "Years Track Record" },
];

const corePrinciples = [
  {
    icon: Target,
    title: "Strategic Focus Over Opportunism",
    description: "We operate in 6 strategic sectors where we have expertise, partnerships, and competitive advantages. We decline opportunities outside these sectors regardless of short-term returns."
  },
  {
    icon: Handshake,
    title: "Active Ownership Over Passive Investment",
    description: "Board representation, operational involvement, value creation through management excellence. We don't just write checks—we build businesses."
  },
  {
    icon: Clock,
    title: "Patient Capital Over Short-Term Exits",
    description: "Multi-decade horizons. No quarterly earnings pressure. Exits driven by strategic objectives, not fund life cycles or financial engineering."
  },
  {
    icon: Award,
    title: "Governance Over Expediency",
    description: "ISO certifications, financial reporting standards, transparent processes. We sacrifice speed for governance when necessary."
  },
  {
    icon: Users,
    title: "Partnership Over Control",
    description: "51% Swissport JV, Shell exclusive licensing, co-investment with Wisayah/Aramco. We align with best-in-class partners rather than demand 100% ownership."
  },
  {
    icon: Building2,
    title: "National Alignment Over Pure Returns",
    description: "Vision 2030 alignment is a strategic requirement, not a marketing slogan. We positioned our portfolio (2015) before Vision 2030 officially launched (2016)."
  }
];

const pillars = [
  {
    title: "Investment Methodology",
    description: "A systematic six-stage process from opportunity identification through portfolio management and strategic exits. This disciplined framework has enabled us to achieve financial close on every major project we've committed to.",
    href: "/approach/investment-methodology",
    icon: TrendingUp,
    highlights: [
      "6-stage investment process",
      "100% financial close rate",
      "SAR 2.75B+ PPP projects executed"
    ]
  },
  {
    title: "Financing & Business Support",
    description: "Strong capital base, established lender relationships, and integrated group services that enable our portfolio companies to access financing, share expertise, and operate efficiently.",
    href: "/approach/financing-support",
    icon: Shield,
    highlights: [
      "47 years zero defaults",
      "Major Saudi & international banks",
      "Comprehensive group services"
    ]
  }
];

export default function StrategicApproach() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="relative min-h-[70vh] flex items-center overflow-hidden bg-primary">
          <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-primary-dark" />
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(212,175,55,0.3),transparent_50%)]" />
          </div>
          
          <div className="relative z-10 container-elegant pt-32 pb-20">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-4xl"
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/20 text-accent-light text-sm font-medium mb-6">
                <Target className="w-4 h-4" />
                Strategic Approach
              </span>
              
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight mb-6">
                Disciplined Capital.{" "}
                <span className="text-accent-light">Deliberate Execution.</span>
              </h1>
              
              <p className="text-lg md:text-xl text-primary-foreground/80 max-w-3xl leading-relaxed mb-10">
                For 47 years, Asyad has built value through systematic investment discipline and operational excellence. 
                We don't chase trends. We identify opportunities with conviction, structure them rigorously, execute them 
                reliably, and operate them for long-term value creation.
              </p>
            </motion.div>

            {/* Proof Anchors */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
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
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Overview Section */}
        <section className="py-20 bg-secondary/30">
          <div className="container-elegant">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="max-w-4xl mx-auto text-center mb-16"
            >
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
                Overview
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Asyad's strategic approach is built on two foundational pillars that have driven our success 
                for nearly five decades.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8">
              {pillars.map((pillar, index) => (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="h-full border-border/50 hover:border-accent/50 transition-all duration-300 hover:shadow-lg group">
                    <CardContent className="p-8">
                      <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors">
                        <pillar.icon className="w-7 h-7 text-accent" />
                      </div>
                      <h3 className="font-display text-2xl font-bold text-foreground mb-4">
                        {pillar.title}
                      </h3>
                      <p className="text-muted-foreground mb-6 leading-relaxed">
                        {pillar.description}
                      </p>
                      <ul className="space-y-2 mb-6">
                        {pillar.highlights.map((highlight, idx) => (
                          <li key={idx} className="flex items-center gap-2 text-sm text-foreground">
                            <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                            {highlight}
                          </li>
                        ))}
                      </ul>
                      <a href={pillar.href}>
                        <Button variant="outline" className="border-accent text-accent hover:bg-accent hover:text-accent-foreground group-hover:bg-accent group-hover:text-accent-foreground transition-all">
                          Learn More
                          <ArrowRight className="ml-2 w-4 h-4" />
                        </Button>
                      </a>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* What Sets Our Approach Apart */}
        <section className="py-20 bg-background">
          <div className="container-elegant">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="max-w-4xl mx-auto text-center mb-16"
            >
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
                What Sets Our Approach Apart
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Many investment firms acquire assets. Asyad builds businesses. Many holding companies are passive 
                financial investors. Asyad is an active operator. Many diversified groups pursue opportunistic deals. 
                Asyad invests systematically within defined sectors.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {corePrinciples.map((principle, index) => (
                <motion.div
                  key={principle.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="h-full border-border/50 hover:border-accent/30 transition-all duration-300">
                    <CardContent className="p-6">
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                        <principle.icon className="w-6 h-6 text-primary" />
                      </div>
                      <h3 className="font-display text-lg font-bold text-foreground mb-3">
                        {principle.title}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {principle.description}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-primary">
          <div className="container-elegant">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="max-w-4xl mx-auto text-center"
            >
              <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-6">
                Explore Our Approach
              </h2>
              <p className="text-lg text-primary-foreground/80 mb-10 max-w-2xl mx-auto">
                Discover the systematic methodology and financial capabilities that have enabled Asyad to 
                build lasting value across six strategic sectors.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="/approach/investment-methodology">
                  <Button
                    size="lg"
                    className="bg-accent hover:bg-accent-dark text-foreground font-semibold px-8 py-6 text-lg shadow-gold"
                  >
                    Investment Methodology
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </a>
                <a href="/approach/financing-support">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-primary-foreground bg-white text-foreground hover:bg-primary-foreground hover:text-primary px-8 py-6 text-lg font-semibold"
                  >
                    <FileText className="mr-2 w-5 h-5" />
                    Financing & Support
                  </Button>
                </a>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
