import { motion } from "framer-motion";
import { Handshake, Building, Plane, FileCheck, TrendingUp, CheckCircle, ArrowRight, Users, Target, Shield, Clock, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import heroImage from "@/assets/sectors/ppp-hero.jpg";
import oxagonImage from "@/assets/ppp/oxagon.jpg";
import eastWestImage from "@/assets/ppp/east-west.png";
import abuAliImage from "@/assets/ppp/abu-ali.png";
import privateAviationImage from "@/assets/ppp/private-aviation.png";

const projectTimeline = [
  {
    year: "2012",
    value: "SAR 2.75B",
    title: "Aramco Residential Compounds",
    description: "Buy-and-lease-back structure. 15-year tenure. 50% ownership. Later divested Riyadh compound to Kuwait Sovereign Wealth Fund.",
    status: "completed",
    image: oxagonImage
  },
  {
    year: "2021",
    value: "SAR 2B+",
    title: "East-West Pipeline Residential",
    description: "6 compounds, 1,700+ units for Saudi Aramco. Construction finished, under operation and maintenance.",
    status: "operational",
    image: eastWestImage
  },
  {
    year: "2023",
    value: "SAR 2B+",
    title: "Haradh & Wudayhi Compounds",
    description: "1,330+ units expansion at Haradh. New compound at Wudayhi. Under construction.",
    status: "construction",
    image: eastWestImage
  },
  {
    year: "2023",
    value: "TBD",
    title: "Abu Ali Residential Project",
    description: "500 units for Abu Ali Island workers. Under financial close.",
    status: "financial-close",
    image: abuAliImage
  },
  {
    year: "2017",
    value: "USD 800M",
    title: "Taif Airport Development",
    description: "Financial close achieved. Project on hold pending GACA strategic review.",
    status: "hold",
    image: privateAviationImage
  }
];

const capabilities = [
  {
    icon: Target,
    title: "TARGETED BIDDING",
    description: "Selective pursuit of transactions meeting Asyad's criteria: preferred sectors, blue-chip clients, 10%+ IRR hurdle"
  },
  {
    icon: Users,
    title: "IN-HOUSE EXPERTISE",
    description: "Financial structuring, debt arranging, RFP response, transaction development from concept to financial close"
  },
  {
    icon: Clock,
    title: "FULL LIFECYCLE",
    description: "Pipeline identification → Structuring → Bid submission → Financial close → Construction → Operations → Exit"
  }
];

const financialCloseMetrics = [
  { year: "2012", project: "SAR 2.75B Aramco Compounds", status: "Financial Close ✓" },
  { year: "2021", project: "SAR 2B+ East-West Pipeline", status: "Financial Close ✓" },
  { year: "2023", project: "Haradh & Wudayhi", status: "Financial Close ✓" },
  { year: "2023", project: "Abu Ali Residential", status: "Financial Close (in progress)" },
  { year: "2017", project: "USD 800M Taif Airport", status: "Financial Close ✓ (on hold)" }
];

const futurePipeline = [
  { airport: "Abha Airport", icon: Plane },
  { airport: "Taif Airport (renewed RFP expected)", icon: Plane },
  { airport: "Qassim Airport", icon: Plane },
  { airport: "Hail Airport", icon: Plane }
];

const stats = [
  { value: "10%+", label: "IRR HURDLE", sublabel: "Rate Maintained" },
  { value: "100%", label: "FINANCIAL CLOSE", sublabel: "Success Rate" },
  { value: "SAR 2B+", label: "AVERAGE PROJECT", sublabel: "Size" },
  { value: "1,700+", label: "UNITS DELIVERED", sublabel: "East-West" }
];

const expansionSectors = [
  "Transport: Airports, rail, logistics hubs",
  "Utilities: Desalination, wastewater treatment, water reservoirs",
  "Tourism: Hotels, entertainment facilities, Hajj/Umrah support",
  "Social Infrastructure: Education, healthcare, government buildings",
  "Industrial Parks: Special economic zones, manufacturing clusters"
];

export default function PPP() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={oxagonImage} 
            alt="Public-Private Partnerships"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-primary/50" />
        </div>
        
        <div className="container-elegant relative z-10 text-center text-primary-foreground py-20">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-accent font-semibold tracking-wider uppercase text-sm mb-4"
          >
            Public-Private Partnerships
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
          >
            Executing Saudi Arabia's
            <br />Mega-Infrastructure Projects
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-primary-foreground/80 max-w-3xl mx-auto mb-8"
          >
            SAR 2.75 billion+ in delivered PPP projects. 10%+ IRR hurdle rate. Proven financial close capability.
          </motion.p>
          
          {/* Proof Anchors */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap justify-center gap-4 md:gap-8 text-sm"
          >
            {["SAR 2.75B+ DELIVERED", "10%+ IRR HURDLE", "100% FINANCIAL CLOSE", "ARAMCO PARTNER"].map((item) => (
              <span key={item} className="px-4 py-2 bg-primary-foreground/10 rounded-full backdrop-blur-sm">
                {item}
              </span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-8 lg:py-12 bg-background">
        <div className="container-elegant">
          <div className="max-w-4xl mx-auto">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-display text-3xl md:text-4xl font-bold text-foreground mb-8"
            >
              Overview & Strategic Positioning
            </motion.h2>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-lg text-muted-foreground mb-8"
            >
              Since 2012, Asyad has been a pioneering force in Saudi Arabia's public-private partnership landscape. We don't wait for PPP markets to mature—we help build them. Our track record includes some of the Kingdom's largest residential and aviation infrastructure projects, executed under BOOT (Build-Own-Operate-Transfer) and concession structures.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-accent/10 border border-accent/20 rounded-2xl p-8 mb-8"
            >
              <h3 className="font-display text-xl font-bold text-foreground mb-4">Our Competitive Advantage</h3>
              <p className="text-muted-foreground mb-4">
                <span className="text-foreground font-semibold">Proven financial close capability.</span> Many firms bid on PPP projects. Few can navigate the complexity of structuring, lender coordination, regulatory approvals, and shareholder commitment required to reach financial close on multi-billion-riyal projects. Asyad has done it repeatedly.
              </p>
              <div className="mt-6">
                <p className="text-foreground font-semibold mb-3">What financial close proves:</p>
                <div className="grid md:grid-cols-2 gap-3">
                  {["Lender due diligence approval", "Government regulatory sign-off", "Shareholder capital commitment", "Commercial viability validation", "Bankability and execution credibility"].map((item, i) => (
                    <div key={i} className="flex items-center gap-2 text-muted-foreground">
                      <CheckCircle className="w-4 h-4 text-accent" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <h3 className="font-display text-xl font-bold text-foreground mb-4">Market Context</h3>
              <p className="text-muted-foreground mb-4">
                The Saudi government has outlined a pipeline of <span className="text-foreground font-semibold">200+ PPP projects across 17 sectors</span>, representing over SAR 50 billion in investments, approved by the National Center for Privatization and PPP (NCP).
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Strategic Approach */}
      <section className="py-8 lg:py-12 bg-secondary/30">
        <div className="container-elegant">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-accent font-semibold tracking-wider uppercase text-sm">Our Approach</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-4">
              Strategic Approach
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {capabilities.map((cap, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card rounded-2xl p-8 shadow-card"
              >
                <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center mb-6">
                  <cap.icon className="w-7 h-7 text-accent" />
                </div>
                <h3 className="font-display text-lg font-bold text-foreground mb-3">{cap.title}</h3>
                <p className="text-muted-foreground">{cap.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Track Record */}
      <section className="py-8 lg:py-12 bg-background">
        <div className="container-elegant">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-accent font-semibold tracking-wider uppercase text-sm">Proven Delivery</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-4">
              Track Record & Key Projects
            </h2>
          </motion.div>

          <div className="space-y-6">
            {projectTimeline.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card rounded-2xl p-6 md:p-8 shadow-card border-l-4 border-accent"
              >
                <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-8">
                  <div className="md:w-56 flex-shrink-0">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-32 md:h-36 object-cover rounded-xl"
                      loading="lazy"
                    />
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-center min-w-[80px]">
                      <div className="font-display text-2xl font-bold text-accent">{project.year}</div>
                      <div className="text-xs text-muted-foreground uppercase">{project.value}</div>
                    </div>
                    <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                      project.status === 'completed' ? 'bg-blue-100 text-blue-700' :
                      project.status === 'operational' ? 'bg-green-100 text-green-700' :
                      project.status === 'construction' ? 'bg-amber-100 text-amber-700' :
                      project.status === 'financial-close' ? 'bg-purple-100 text-purple-700' :
                      'bg-gray-100 text-gray-700'
                    }`}>
                      {project.status === 'completed' ? 'Completed' :
                       project.status === 'operational' ? 'Operational' :
                       project.status === 'construction' ? 'Under Construction' :
                       project.status === 'financial-close' ? 'Financial Close' :
                       'On Hold'}
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display text-xl font-bold text-foreground mb-2">{project.title}</h3>
                    <p className="text-muted-foreground">{project.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Future Pipeline */}
      <section className="py-8 lg:py-12 bg-secondary/30">
        <div className="container-elegant">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-accent font-semibold tracking-wider uppercase text-sm">What's Next</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-4">
              Future Pipeline — Regional Airports
            </h2>
            <p className="text-lg text-muted-foreground mt-4 max-w-2xl mx-auto">
              GACA / Matarat Holding Airport Development Program
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {futurePipeline.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card rounded-2xl p-6 shadow-card text-center"
              >
                <div className="w-12 h-12 bg-sky-100 dark:bg-sky-900/30 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-6 h-6 text-sky-600" />
                </div>
                <h3 className="font-semibold text-foreground">{item.airport}</h3>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-card rounded-2xl p-8 shadow-card"
          >
            <h3 className="font-display text-xl font-bold text-foreground mb-6">Asyad Consortium Partners</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="p-4 bg-secondary/50 rounded-xl">
                <h4 className="font-semibold text-foreground mb-2">Asyad Holding Group</h4>
                <p className="text-sm text-muted-foreground">Lead investor, PPP execution, local market expertise</p>
              </div>
              <div className="p-4 bg-secondary/50 rounded-xl">
                <h4 className="font-semibold text-foreground mb-2">Vision International Investment</h4>
                <p className="text-sm text-muted-foreground">PPP structuring, financial engineering</p>
              </div>
              <div className="p-4 bg-black rounded-xl">
                <h4 className="font-semibold text-white mb-2">DAA International</h4>
                <p className="text-sm text-white/80">Airport operations, commercial management</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground mt-4 text-center">
              Term sheet signed (June 2023). Consortium positioning to pre-qualify and bid on each project.
            </p>
          </motion.div>
        </div>
      </section>

      {/* PPP Capabilities */}
      <section className="py-8 lg:py-12 bg-background">
        <div className="container-elegant">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-accent font-semibold tracking-wider uppercase text-sm">Our Edge</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-4">
              PPP Capacity & Capabilities
            </h2>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-card rounded-2xl p-8 shadow-card mb-8"
            >
              <h3 className="font-display text-xl font-bold text-foreground mb-6">Lender Confidence Track Record</h3>
              <div className="space-y-3">
                {financialCloseMetrics.map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-secondary/50 rounded-xl">
                    <div className="flex items-center gap-4">
                      <span className="font-display font-bold text-accent">{item.year}</span>
                      <span className="text-foreground">{item.project}</span>
                    </div>
                    <span className="text-sm font-medium text-accent">{item.status}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-card rounded-2xl p-8 shadow-card"
            >
              <h3 className="font-display text-xl font-bold text-foreground mb-6">Sectoral Expansion Capability</h3>
              <p className="text-muted-foreground mb-4">
                With this foundation, Asyad is well-positioned to expand PPP participation into new sectors:
              </p>
              <div className="grid md:grid-cols-2 gap-3">
                {expansionSectors.map((sector, i) => (
                  <div key={i} className="flex items-start gap-3 p-3 bg-secondary/50 rounded-lg">
                    <CheckCircle className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                    <span className="text-foreground text-sm">{sector}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Vision 2030 Alignment */}
      <section className="py-8 lg:py-12 bg-secondary/30">
        <div className="container-elegant">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-accent font-semibold tracking-wider uppercase text-sm">National Contribution</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-4">
              Vision 2030 Alignment
            </h2>
            <p className="text-lg text-muted-foreground mt-4">
              Private Sector Activation | Infrastructure Financing Mechanisms
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-accent text-black rounded-2xl p-8 mb-8"
          >
            <p className="text-center text-2xl font-display font-bold">
              SAR 2.75B+ IN EXECUTED PPP PROJECTS (2012-PRESENT)
            </p>
            <p className="text-center text-black/80 mt-2">
              Demonstrating private sector's capacity to finance and deliver infrastructure without full public sector capital deployment
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card rounded-2xl p-6 shadow-card text-center"
              >
                <div className="font-display text-2xl md:text-3xl font-bold text-accent">{stat.value}</div>
                <div className="text-xs text-muted-foreground uppercase tracking-wider mt-1">{stat.label}</div>
                <div className="text-xs text-muted-foreground">{stat.sublabel}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing Statement */}
      <section className="py-8 lg:py-12 bg-background">
        <div className="container-elegant">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
              Asyad does not simply bid on PPP projects—we deliver them.
            </h2>
            <p className="text-lg text-muted-foreground mb-4">
              From structuring to financial close to construction to operations, we have the governance, capital, and execution capability required to participate in Saudi Arabia's most strategic infrastructure priorities.
            </p>
            <p className="text-xl text-foreground font-semibold">
              Less talk. More delivery. This is what 50 years of operational discipline looks like.
            </p>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-8 lg:py-12 bg-black text-primary-foreground">
        <div className="container-elegant text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-8">
              Ready to Explore PPP Opportunities?
            </h2>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
                Discuss PPP Project Opportunities
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-primary-foreground/30 bg-primary-foreground text-foreground hover:bg-primary-foreground/90"
              >
                Download PPP Track Record Overview
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
