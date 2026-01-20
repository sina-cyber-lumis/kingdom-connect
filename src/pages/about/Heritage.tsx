import { motion } from "framer-motion";
import { ArrowRight, Building, TrendingUp, Layers, Cpu, Handshake, Plane, Award, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import heroImage from "@/assets/about/heritage-hero.jpg";

const milestones = [
  {
    year: "1975",
    title: "FOUNDATION",
    icon: Building,
    description: "Eng. Osama Alsayed establishes Asyad in the construction sector.",
    details: "Saudi Arabia was in its formative years of infrastructure development. Asyad entered with a commitment to quality, reliability, and operational discipline. The foundation was laid—not for a short-term contractor, but for a multi-generational builder."
  },
  {
    year: "1980s",
    title: "SOLID GROWTH",
    icon: TrendingUp,
    description: "Expansion across Saudi Arabia. Reputation built on delivery.",
    details: "Through the 1980s, Asyad established its track record delivering construction projects across the Kingdom. Repeat clients. On-time execution. Zero compromise on quality. This decade established the operational discipline that would define the company for decades to come."
  },
  {
    year: "1990s",
    title: "DIVERSIFICATION BEGINS",
    icon: Layers,
    description: "Entry into facility management and infrastructure services.",
    details: "Asyad recognized that construction alone was limiting. Clients needed long-term operations and maintenance partners—not just builders who left after handover. We entered facility management, establishing Arabian Castles for General Contracting (ACGC) and Four Corners International (FCI)."
  },
  {
    year: "2000s",
    title: "TECHNOLOGY & HEALTHCARE",
    icon: Cpu,
    description: "Launch of SNC (2000), ATTS (2005), and healthcare facilities.",
    details: "The 2000s marked Asyad's expansion beyond physical infrastructure into technology and healthcare. Systems Networks Company (SNC) was established to provide IT infrastructure, cybersecurity, and systems integration for government and enterprise clients."
  },
  {
    year: "2012",
    title: "PPP LAUNCH PAD",
    icon: Handshake,
    description: "First major PPP project: SAR 2.75B Aramco residential compounds.",
    details: "2012 was transformative. Asyad won a competitive bid to acquire 50% stakes in two Aramco residential compounds (Riyadh and Al Khobar) under a 15-year buy-and-lease-back structure backed by Saudi Aramco's blue-chip guarantee."
  },
  {
    year: "2015",
    title: "VISION 2030 ALIGNMENT",
    icon: ArrowUpRight,
    description: "Portfolio repositioned to support national transformation.",
    details: "When Saudi Arabia announced Vision 2030, Asyad had already begun strategic repositioning. We recognized that the Kingdom's economic transformation would require private sector participation in infrastructure, PPP projects, aviation, energy, healthcare, and real estate."
  },
  {
    year: "2016",
    title: "AVIATION SECTOR ENTRY",
    icon: Plane,
    description: "PrivatAir Saudi Arabia awarded GACA concessions.",
    details: "August 2016: PrivatAir Saudi Arabia (PASA) awarded exclusive rights by GACA to construct/renovate and manage private aviation facilities at Riyadh, Jeddah, and Dammam airports. Simultaneously, Swissport Saudi Arabia joint venture was established."
  },
  {
    year: "2021-2024",
    title: "MEGA-PROJECT AWARDS",
    icon: Award,
    description: "East-West Pipeline, Haradh & Wudayhi, Gate Gourmet launch.",
    details: "Construction of 6 new residential compounds for Saudi Aramco, 1,700+ employee units. Gate Gourmet AlSaudia launched operations. Shell exclusive license secured. Swiss Lab incubated with expansion planned across 8 cities."
  }
];

const proofStats = [
  { value: "1975", label: "FOUNDED", sublabel: "By Eng. Osama Alsayed" },
  { value: "6", label: "STRATEGIC SECTORS", sublabel: "Diversified Into" },
  { value: "SAR 2.75B+", label: "PPP PROJECTS", sublabel: "Delivered Since 2012" },
  { value: "5", label: "FORTUNE 500", sublabel: "Partnerships Established" }
];

export default function Heritage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="relative min-h-[70vh] flex items-center overflow-hidden">
          <div className="absolute inset-0">
            <img
              src={heroImage}
              alt="Asyad Heritage"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-primary/60" />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-transparent to-transparent" />
          </div>

          <div className="relative z-10 container-elegant pt-32 pb-20">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-4xl"
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/20 text-accent-light text-sm font-medium mb-6">
                <Building className="w-4 h-4" />
                Our Heritage
              </span>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight mb-6">
                47 Years of Building{" "}
                <span className="text-accent-light">Saudi Arabia</span>
              </h1>
              <p className="text-lg md:text-xl text-primary-foreground/80 max-w-2xl leading-relaxed">
                Asyad was founded in 1975 by Eng. Osama Alsayed with a single focus: deliver infrastructure 
                projects that meet the highest standards of quality and reliability. What began as a construction 
                business in the Kingdom's formative years has evolved into a multi-sector investment platform 
                operating across six strategic industries.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Opening Statement */}
        <section className="section-padding bg-secondary">
          <div className="container-elegant">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="max-w-4xl mx-auto text-center"
            >
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                Our growth has been deliberate, not opportunistic. We entered aviation in 2016, healthcare in the 2000s, 
                and energy partnerships in 2005—each move guided by long-term conviction and alignment with Saudi Arabia's 
                evolving economic landscape.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Timeline Section */}
        <section className="section-padding">
          <div className="container-elegant">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
                Timeline: Milestones & Evolution
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                From foundation to multi-sector leadership
              </p>
            </motion.div>

            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-border md:-translate-x-1/2" />

              <div className="space-y-12">
                {milestones.map((milestone, index) => (
                  <motion.div
                    key={milestone.year}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className={`relative flex flex-col md:flex-row gap-8 ${
                      index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                    }`}
                  >
                    {/* Timeline dot */}
                    <div className="absolute left-8 md:left-1/2 w-4 h-4 bg-accent rounded-full -translate-x-1/2 mt-6 z-10 ring-4 ring-background" />

                    {/* Content */}
                    <div className={`ml-16 md:ml-0 md:w-1/2 ${index % 2 === 0 ? "md:pr-16 md:text-right" : "md:pl-16"}`}>
                      <div className="bg-card rounded-xl p-6 shadow-card">
                        <div className={`flex items-center gap-3 mb-3 ${index % 2 === 0 ? "md:justify-end" : ""}`}>
                          <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                            <milestone.icon className="w-5 h-5 text-accent" />
                          </div>
                          <span className="font-display text-2xl font-bold text-accent">{milestone.year}</span>
                        </div>
                        <h3 className="font-display text-xl font-bold text-foreground mb-2">{milestone.title}</h3>
                        <p className="text-accent-dark font-medium mb-2">{milestone.description}</p>
                        <p className="text-muted-foreground text-sm leading-relaxed">{milestone.details}</p>
                      </div>
                    </div>

                    {/* Empty space for alternating layout */}
                    <div className="hidden md:block md:w-1/2" />
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Closing Statement */}
        <section className="section-padding bg-secondary">
          <div className="container-elegant">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="max-w-4xl mx-auto text-center mb-16"
            >
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
                Building for the Next 47 Years
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Nearly five decades later, Asyad's foundation remains unchanged: we build assets that last, 
                partner with the best, and operate with the governance discipline our stakeholders expect. 
                We are not trend-chasers. We are builders with 47-year horizons.
              </p>
            </motion.div>

            {/* Proof Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {proofStats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-card rounded-xl p-6 text-center shadow-card"
                >
                  <div className="font-display text-2xl md:text-3xl font-bold text-accent mb-1">
                    {stat.value}
                  </div>
                  <div className="text-xs font-semibold text-foreground uppercase tracking-wider">
                    {stat.label}
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">{stat.sublabel}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="section-padding bg-gradient-navy">
          <div className="container-elegant text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-8">
                Explore Our Governance Approach
              </h2>
              <Button
                size="lg"
                className="bg-accent hover:bg-accent-dark text-accent-foreground font-semibold px-8"
                asChild
              >
                <a href="/about/governance">
                  Learn About Governance
                  <ArrowRight className="ml-2 w-5 h-5" />
                </a>
              </Button>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
