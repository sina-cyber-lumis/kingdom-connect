import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { 
  Building, Handshake, Plane, Zap, Home, Heart, 
  Scale, TrendingUp, Target, Users, DollarSign, Award,
  Link as LinkIcon, Shield, Calendar, MapPin, Clock, BadgeCheck,
  ArrowRight, CheckCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

// Import sector hero images
import infrastructureHero from "@/assets/sectors/infrastructure-hero.jpg";
import pppHero from "@/assets/sectors/ppp-hero.jpg";
import aviationHero from "@/assets/sectors/aviation-hero.jpg";
import energyHero from "@/assets/sectors/energy-tech-hero.jpg";
import realestateHero from "@/assets/sectors/realestate-hero.jpg";
import healthcareHero from "@/assets/sectors/healthcare-hero.jpg";

const stats = [
  { value: "6", label: "STRATEGIC SECTORS" },
  { value: "SAR 2.75B+", label: "INVESTED" },
  { value: "3,500+", label: "EMPLOYEES" },
  { value: "5", label: "FORTUNE 500 PARTNERS" }
];

const strategicRationale = [
  {
    icon: Scale,
    title: "RISK EQUILIBRIUM",
    description: "Diversification across sectors with different economic cycles and risk profiles ensures portfolio resilience."
  },
  {
    icon: TrendingUp,
    title: "GROWTH POTENTIAL",
    description: "Positioned in sectors experiencing structural growth (tourism, aviation, healthcare, digitization)."
  },
  {
    icon: Target,
    title: "NATIONAL ALIGNMENT",
    description: "Every sector directly supports Vision 2030 pillars: infrastructure development, tourism, healthcare, energy."
  },
  {
    icon: Handshake,
    title: "PARTNERSHIP POTENTIAL",
    description: "Opportunities to collaborate with global leaders entering Saudi Arabia (Shell, Swissport, PETRONAS)."
  },
  {
    icon: DollarSign,
    title: "CASH FLOW DIVERSIFICATION",
    description: "Multiple revenue streams (O&M contracts, hotel revenues, rental income, PPP cash flows) reduce concentration."
  },
  {
    icon: Award,
    title: "OPERATIONAL EXPERTISE",
    description: "50 years accumulated expertise in each sector enables active ownership and value creation."
  }
];

const sectors = [
  {
    icon: Building,
    title: "Infrastructure & Facility Management",
    tagline: "Building and maintaining Saudi Arabia's critical infrastructure for over 40 years.",
    href: "/sectors/infrastructure",
    image: infrastructureHero,
    entities: ["Arabian Castles (ACGC)", "Four Corners International (FCI)"],
    scale: ["3,500+ professionals", "ISO 9001-2015 & 45001-2018 certified", "BOOT capability deployed", "40+ years continuous operations"],
    capabilities: "Construction (airport terminals, industrial facilities) • Operations & Maintenance • BOOT Projects",
    vision2030: "Infrastructure development, employment (3,500+ professionals), private capital participation through BOOT"
  },
  {
    icon: Handshake,
    title: "Public-Private Partnerships",
    tagline: "Executing Saudi Arabia's mega-infrastructure projects. Proven financial close capability.",
    href: "/sectors/ppp",
    image: pppHero,
    trackRecord: ["SAR 2.75B+ delivered PPP projects", "10%+ IRR hurdle rate maintained", "100% financial close success rate", "Aramco strategic partner"],
    projects: "2012: Aramco Compounds (SAR 2.75B) • 2021: East-West Pipeline (SAR 2B+, 1,700+ units) • 2023: Haradh & Wudayhi (1,330+ units)",
    vision2030: "Private sector infrastructure financing, NCP pipeline support, 1,700+ units delivered, employment & economic impact"
  },
  {
    icon: Plane,
    title: "Aviation Support Services",
    tagline: "Powering Saudi Arabia's aviation expansion through ground handling, catering, fueling, and aircraft management.",
    href: "/sectors/aviation",
    image: aviationHero,
    partnerships: ["Swissport Saudi Arabia (51% JV)", "Gate Gourmet AlSaudia", "United Fuel Company (PETRONAS partner)", "PrivatAir Saudi Arabia"],
    scale: ["5 major airports (ground handling)", "200M+ meals annually (Gate Gourmet global capacity)", "KKIA Riyadh fueling operations", "10+ years aircraft management"],
    vision2030: "Supporting 30M Hajj/Umrah visitor target, airport capacity expansion, business aviation ecosystem, tourism infrastructure"
  },
  {
    icon: Zap,
    title: "Energy & Technology",
    tagline: "Powering Saudi Arabia. Digitizing the future. Shell fuel retail. Cybersecurity. Health tech innovation.",
    href: "/sectors/energy-technology",
    image: energyHero,
    energyDivision: ["Wafi Energy (Shell exclusive licensee, 500 stations planned)", "ATTS (power & water infrastructure, 4 branches)"],
    techDivision: ["SNC (systems integration, cybersecurity, 20+ years)", "Hakeem Care (telemedicine platform operational)"],
    vision2030: "Energy retail modernization, digital economy infrastructure, cybersecurity, healthcare digitization, employment"
  },
  {
    icon: Home,
    title: "Real Estate & Hospitality",
    tagline: "Building value. Generating yield. From 60% land bank to 90% yield-generating assets.",
    href: "/sectors/real-estate",
    image: realestateHero,
    transformation: "2008: 60% land / 40% operational → 2024: 10% land / 90% operational",
    keyAssets: ["M Hotel Makkah (785 rooms, 5-star, operational since 2016)", "Sarah Village (952 residential units, Al Khobar)", "Bulgari Hotel Paris (76 rooms, ultra-luxury)", "Kings Road Commercial (SAR 190M+, under construction)", "Yamamah Project (200+ units, SAR 400M, Jeddah)"],
    vision2030: "Tourism infrastructure (785 hotel rooms Makkah), quality housing (952 units), commercial diversification, skills development facilities"
  },
  {
    icon: Heart,
    title: "Healthcare & Pharmaceutical",
    tagline: "Advancing healthcare access and quality. Medical centers, pharmaceutical manufacturing, diagnostics, health tech.",
    href: "/sectors/healthcare",
    image: healthcareHero,
    medicalCenters: ["European Medical Center (EMC)", "Al-Manar Specialized Medical Center", "Medical Reference Center (MRC Cure)"],
    pharmaDiagnostics: ["Deef Pharmaceutical (Qassim manufacturing, MENA distribution)", "Swiss Lab (8 labs + 12 centers planned, 5-year expansion)"],
    digitalHealth: "Hakeem Care (telemedicine platform, integrated with medical centers)",
    vision2030: "Healthcare accessibility, pharmaceutical localization, private sector delivery, digitization, employment"
  }
];

const synergies = [
  {
    icon: LinkIcon,
    title: "INFRASTRUCTURE + PPP",
    description: "ACGC's construction expertise enables PPP project execution. Example: East-West Pipeline residential compounds built by ACGC, financed and operated through Asyad's PPP structure."
  },
  {
    icon: LinkIcon,
    title: "AVIATION + REAL ESTATE",
    description: "M Hotel Makkah (785 rooms) serves aviation passengers arriving for Hajj/Umrah. Gate Gourmet provides in-flight catering. Swissport handles ground services. Integrated tourism value chain."
  },
  {
    icon: LinkIcon,
    title: "HEALTHCARE + TECHNOLOGY",
    description: "SNC provides IT infrastructure for Asyad medical centers (EMC, Al-Manar, MRC Cure). Hakeem Care digital platform integrated with all medical centers. Swiss Lab diagnostic services embedded in patient journey."
  },
  {
    icon: LinkIcon,
    title: "REAL ESTATE + INFRASTRUCTURE",
    description: "ACGC provides facility management services for Asyad's real estate portfolio (Sarah Village, M Hotel Makkah, commercial buildings). In-house O&M capability ensures quality and cost control."
  }
];

const diversificationBenefits = [
  {
    icon: Shield,
    title: "ECONOMIC CYCLE DIVERSIFICATION",
    items: ["Infrastructure (stable)", "Aviation (cyclical)", "Real estate (cyclical)", "Healthcare (defensive)"]
  },
  {
    icon: Calendar,
    title: "CASH FLOW TIMING DIVERSIFICATION",
    items: ["PPP (long-term leases)", "Aviation (operational contracts)", "Real estate (rental income)", "Healthcare (recurring)"]
  },
  {
    icon: MapPin,
    title: "GEOGRAPHIC DIVERSIFICATION",
    items: ["Saudi Arabia (primary)", "International (Paris, Dubai real estate)", "MENA (pharmaceutical distribution)"]
  }
];

const asyadDifference = [
  { icon: Clock, title: "50 YEARS OF OPERATIONAL DISCIPLINE", description: "We are not financial engineers. We are operators who have built expertise sector by sector over nearly five decades." },
  { icon: Handshake, title: "GLOBAL PARTNERS, LOCAL EXECUTION", description: "Shell, Swissport, Gate Gourmet, PETRONAS chose Asyad for our ability to navigate Saudi's regulatory environment and operate with international standards." },
  { icon: BadgeCheck, title: "GOVERNANCE & TRANSPARENCY", description: "ISO certifications, financial close track record, blue-chip partnerships. We operate with the governance discipline global partners and lenders require." },
  { icon: Target, title: "ALIGNED WITH NATIONAL PRIORITIES", description: "Every sector advances Vision 2030 objectives. We positioned our portfolio strategically (2015) before Vision 2030 was officially launched (2016)." },
  { icon: DollarSign, title: "DIVERSIFIED CASH FLOWS", description: "Multiple revenue streams across sectors reduce concentration risk and provide portfolio resilience through economic cycles." },
  { icon: Award, title: "PATIENT CAPITAL, MULTI-DECADE HORIZONS", description: "No short-term exit pressure. Founder-led. Aligned with partner long-term objectives." }
];

const aggregateMetrics = [
  { value: "6", label: "STRATEGIC SECTORS" },
  { value: "SAR 2.75B+", label: "PPP PROJECTS DELIVERED" },
  { value: "3,500+", label: "EMPLOYEES (ACGC alone)" },
  { value: "5", label: "FORTUNE 500 PARTNERSHIPS" },
  { value: "5", label: "MAJOR AIRPORTS" },
  { value: "785", label: "HOTEL ROOMS" },
  { value: "952", label: "RESIDENTIAL UNITS" },
  { value: "500", label: "SHELL STATIONS PLANNED" },
  { value: "35+", label: "DOCTORS" },
  { value: "24", label: "DAILY SURGERIES" },
  { value: "8 LABS +", label: "12 CENTERS PLANNED" },
  { value: "20+", label: "YEARS IT SERVICES" }
];

export default function Sectors() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden bg-primary">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/95 to-primary/80" />
          {/* Sector images collage effect */}
          <div className="absolute inset-0 grid grid-cols-3 grid-rows-2 opacity-20">
            {sectors.map((sector, index) => (
              <div key={index} className="relative overflow-hidden">
                <img 
                  src={sector.image} 
                  alt={sector.title}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
        
        <div className="container-elegant relative z-10 text-center text-primary-foreground py-20">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-accent font-semibold tracking-wider uppercase text-sm mb-4"
          >
            Our Business Sectors
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
          >
            Six Strategic Sectors.
            <br />One Integrated Platform.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-primary-foreground/80 max-w-4xl mx-auto mb-8"
          >
            For 50 years, Asyad has systematically built a diversified portfolio across infrastructure, public-private partnerships, aviation, energy, technology, real estate, and healthcare. Each sector advances Saudi Arabia's Vision 2030 objectives. Together, they create a resilient, family owned holding group.
          </motion.p>
          
          {/* Proof Anchors */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto mt-12"
          >
            {stats.map((stat, index) => (
              <div key={index} className="text-center p-4 bg-primary-foreground/10 rounded-lg backdrop-blur-sm">
                <div className="text-2xl md:text-3xl font-bold text-accent mb-1">{stat.value}</div>
                <div className="text-xs text-primary-foreground/70 uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Multi-Sector Approach */}
      <section className="py-20 bg-background">
        <div className="container-elegant">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-6">
              Our Multi-Sector Approach
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Asyad is not a conglomerate that acquires opportunistically. We are strategic builders operating in sectors where we have operational expertise, can partner with global best-in-class operators, align with Vision 2030 priorities, and generate stable, diversified cash flows.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mb-12"
          >
            <h3 className="text-xl font-display font-semibold text-foreground text-center mb-8">
              Why These Six Sectors?
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {strategicRationale.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-secondary/30 rounded-xl p-6 border border-border"
                >
                  <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                    <item.icon className="w-6 h-6 text-accent" />
                  </div>
                  <h4 className="font-semibold text-foreground mb-2">{item.title}</h4>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Six Business Sectors Grid */}
      <section className="py-20 bg-secondary/20">
        <div className="container-elegant">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
              Our Six Business Sectors
            </h2>
            <p className="text-muted-foreground">Click on any sector to explore in detail</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {sectors.map((sector, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <Link to={sector.href} className="block">
                  <div className="bg-card rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-border h-full">
                    {/* Image */}
                    <div className="relative h-48 overflow-hidden">
                      <img 
                        src={sector.image} 
                        alt={sector.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent" />
                      <div className="absolute bottom-4 left-4">
                        <div className="w-12 h-12 rounded-lg bg-accent/90 flex items-center justify-center">
                          <sector.icon className="w-6 h-6 text-black" />
                        </div>
                      </div>
                    </div>
                    
                    {/* Content */}
                    <div className="p-6">
                      <h3 className="text-xl font-display font-bold text-foreground mb-2 group-hover:text-accent transition-colors">
                        {sector.title}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        {sector.tagline}
                      </p>
                      
                      <div className="border-t border-border pt-4 mt-4">
                        {sector.entities && (
                          <div className="mb-3">
                            <p className="text-xs font-semibold text-foreground uppercase tracking-wider mb-1">Key Entities:</p>
                            <p className="text-xs text-muted-foreground">{sector.entities.join(" • ")}</p>
                          </div>
                        )}
                        {sector.partnerships && (
                          <div className="mb-3">
                            <p className="text-xs font-semibold text-foreground uppercase tracking-wider mb-1">Key Partnerships:</p>
                            <p className="text-xs text-muted-foreground">{sector.partnerships.join(" • ")}</p>
                          </div>
                        )}
                        {sector.trackRecord && (
                          <div className="mb-3">
                            <p className="text-xs font-semibold text-foreground uppercase tracking-wider mb-1">Track Record:</p>
                            <p className="text-xs text-muted-foreground">{sector.trackRecord.slice(0, 2).join(" • ")}</p>
                          </div>
                        )}
                        {sector.keyAssets && (
                          <div className="mb-3">
                            <p className="text-xs font-semibold text-foreground uppercase tracking-wider mb-1">Key Assets:</p>
                            <p className="text-xs text-muted-foreground">{sector.keyAssets.slice(0, 2).join(" • ")}</p>
                          </div>
                        )}
                        {sector.medicalCenters && (
                          <div className="mb-3">
                            <p className="text-xs font-semibold text-foreground uppercase tracking-wider mb-1">Medical Centers:</p>
                            <p className="text-xs text-muted-foreground">{sector.medicalCenters.join(" • ")}</p>
                          </div>
                        )}
                        {sector.energyDivision && (
                          <div className="mb-3">
                            <p className="text-xs font-semibold text-foreground uppercase tracking-wider mb-1">Energy Division:</p>
                            <p className="text-xs text-muted-foreground">{sector.energyDivision[0]}</p>
                          </div>
                        )}
                        
                        <div className="mt-4">
                          <p className="text-xs font-semibold text-foreground uppercase tracking-wider mb-1">Vision 2030 Contribution:</p>
                          <p className="text-xs text-muted-foreground line-clamp-2">{sector.vision2030}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2 text-accent mt-4 group-hover:gap-3 transition-all">
                        <span className="text-sm font-semibold">Explore {sector.title.split(" ")[0]}</span>
                        <ArrowRight className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Synergies */}
      <section className="py-20 bg-background">
        <div className="container-elegant">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
              Portfolio Synergies
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Our six sectors are not operating in isolation. Asyad's integrated platform enables portfolio companies to leverage shared capabilities, infrastructure, and expertise across sectors. Construction capacity built in one sector supports project execution in another. Technology platforms developed for healthcare serve multiple business units. Facility management expertise transfers across real estate and infrastructure assets. This deliberate integration reduces costs, accelerates project delivery, and creates competitive advantages that standalone entities cannot replicate.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {synergies.map((synergy, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-secondary/30 rounded-xl p-6 border border-border"
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <synergy.icon className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">{synergy.title}</h4>
                    <p className="text-sm text-muted-foreground">{synergy.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Diversification Benefits */}
      <section className="py-20 bg-secondary/20">
        <div className="container-elegant">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
              Diversification Benefits
            </h2>
            <p className="text-lg text-muted-foreground">
              Risk Management Through Sector Balance
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {diversificationBenefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card rounded-xl p-6 border border-border"
              >
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                  <benefit.icon className="w-6 h-6 text-accent" />
                </div>
                <h4 className="font-semibold text-foreground mb-4">{benefit.title}</h4>
                <ul className="space-y-2">
                  {benefit.items.map((item, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CheckCircle className="w-4 h-4 text-accent flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="mt-12 bg-primary/5 rounded-xl p-8 border border-primary/10"
          >
            <h4 className="font-display font-semibold text-foreground text-lg mb-4">Why Diversification Matters</h4>
            <div className="grid md:grid-cols-2 gap-4 text-sm text-muted-foreground">
              <p><strong className="text-foreground">During economic downturns:</strong> Healthcare remains resilient (defensive sector), PPP contracts provide stable cash flows (long-term government/Aramco guarantees)</p>
              <p><strong className="text-foreground">During growth periods:</strong> Aviation expands rapidly (tourism boom), real estate appreciates, infrastructure development accelerates</p>
              <p><strong className="text-foreground">During sector-specific disruptions:</strong> If aviation faces headwinds, infrastructure O&M contracts, healthcare services, and real estate rental income continue</p>
              <p><strong className="text-foreground">For long-term sustainability:</strong> No single sector drives majority of cash flow. Portfolio resilience through balance.</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Aggregate Metrics */}
      <section className="py-20 bg-background">
        <div className="container-elegant">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
              Sector Performance Highlights
            </h2>
            <p className="text-muted-foreground">Aggregate Portfolio Metrics</p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {aggregateMetrics.map((metric, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="bg-secondary/30 rounded-xl p-4 text-center border border-border"
              >
                <div className="text-xl md:text-2xl font-bold text-accent mb-1">{metric.value}</div>
                <div className="text-xs text-muted-foreground uppercase tracking-wider">{metric.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* The Asyad Difference */}
      <section className="py-20 bg-secondary/20">
        <div className="container-elegant">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
              The Asyad Difference
            </h2>
            <p className="text-lg text-muted-foreground">
              What Sets Our Multi-Sector Platform Apart
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {asyadDifference.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card rounded-xl p-6 border border-border"
              >
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                  <item.icon className="w-6 h-6 text-accent" />
                </div>
                <h4 className="font-semibold text-foreground mb-2">{item.title}</h4>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing Statement */}
      <section className="py-20 bg-background">
        <div className="container-elegant">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-8">
              Closing Statement
            </h2>
            <p className="text-lg text-muted-foreground mb-6">
              Asyad's six business sectors are not a collection of unrelated investments. They are a deliberately constructed platform where each sector has operational depth and credibility, global partnerships validate our execution capability, Vision 2030 alignment ensures national relevance, diversification provides resilience, and integration creates value.
            </p>
            <p className="text-lg text-muted-foreground mb-8">
              From infrastructure that powers the Kingdom to aviation that connects it, from healthcare that serves its people to energy that fuels its mobility, from real estate that houses its workforce to technology that secures its future—Asyad operates across the sectors that define Saudi Arabia's transformation.
            </p>
            <p className="text-xl font-display font-semibold text-accent">
              This is what 50 years of disciplined, strategic building looks like.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Financial Close Track Record */}
      <section className="py-20 bg-background">
        <div className="container-elegant">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Financial Close Track Record
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Few private sector firms in Saudi Arabia can demonstrate this track record across multiple SAR 2B+ projects.
            </p>
          </motion.div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-4 px-4 font-display font-bold text-foreground">Year</th>
                  <th className="text-left py-4 px-4 font-display font-bold text-foreground">Value</th>
                  <th className="text-left py-4 px-4 font-display font-bold text-foreground">Project</th>
                  <th className="text-left py-4 px-4 font-display font-bold text-foreground">Status</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { year: "2012", value: "SAR 2.75B", project: "Aramco Residential Compounds", status: "Achieved" },
                  { year: "2021", value: "SAR 2B+", project: "East-West Pipeline Project", status: "Achieved" },
                  { year: "2023", value: "SAR 2B+", project: "Haradh & Wudayhi Compounds", status: "Achieved" },
                  { year: "2023", value: "TBD", project: "Abu Ali Residential Project", status: "In Progress" },
                  { year: "2017", value: "USD 800M", project: "Taif Airport Development", status: "Achieved (On Hold)" }
                ].map((row, index) => (
                  <motion.tr
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="border-b border-border"
                  >
                    <td className="py-4 px-4 font-bold text-accent">{row.year}</td>
                    <td className="py-4 px-4 font-display font-bold text-foreground">{row.value}</td>
                    <td className="py-4 px-4 text-muted-foreground">{row.project}</td>
                    <td className="py-4 px-4">
                      <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${
                        row.status === "Achieved" 
                          ? "bg-green-100 text-green-700" 
                          : row.status === "In Progress"
                          ? "bg-blue-100 text-blue-700"
                          : "bg-amber-100 text-amber-700"
                      }`}>
                        {row.status}
                      </span>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container-elegant">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
              Explore Our Sectors
            </h2>
            <p className="text-xl text-primary-foreground/80 mb-8">
              Navigate to individual sector pages for detailed information on capabilities, track record, and Vision 2030 contributions.
            </p>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
              {sectors.map((sector, index) => (
                <Link 
                  key={index}
                  to={sector.href}
                  className="bg-primary-foreground/10 hover:bg-primary-foreground/20 rounded-lg p-4 transition-all text-sm font-medium flex items-center justify-center gap-2 group"
                >
                  <sector.icon className="w-4 h-4" />
                  <span>{sector.title.split(" & ")[0]}</span>
                  <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              ))}
            </div>
            
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-black font-semibold">
              Download Portfolio Overview
            </Button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
