import { motion } from "framer-motion";
import { 
  MapPin, Building, Users, Award, Shield, Clock, Handshake, Plane, 
  BadgeCheck, TrendingUp, Globe, Fuel, ChefHat, CheckCircle, ArrowRight,
  Link as LinkIcon, Scale, Target, FileText, Zap, Heart, Building2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

// Import partner logos
import shellLogo from "@/assets/partners/shell.png";
import shellWhiteLogo from "@/assets/partners/shell-white-hero.png";
import swissportLogo from "@/assets/partners/swissport.png";
import gateGourmetLogo from "@/assets/partners/gate-gourmet.svg";
import petronasLogo from "@/assets/partners/petronas.png";
import aramcoLogo from "@/assets/partners/aramco.png";
import ortegaLogo from "@/assets/partners/ortega-family.jpg";

const proofAnchors = [
  { value: "5", label: "FORTUNE 500", sublabel: "Partnerships" },
  { value: "51%", label: "SWISSPORT JV", sublabel: "Stake" },
  { value: "500", label: "SHELL STATIONS", sublabel: "Planned" },
  { value: "47", label: "YEARS LOCAL", sublabel: "Expertise" }
];

const partnerLogos = [
  { name: "Shell", logo: shellWhiteLogo },
  { name: "Swissport", logo: swissportLogo },
  { name: "Gate Gourmet", logo: gateGourmetLogo },
  { name: "PETRONAS", logo: petronasLogo },
  { name: "Aramco", logo: aramcoLogo }
];

const whyAsyadReasons = [
  {
    icon: MapPin,
    title: "Deep knowledge of Saudi regulatory frameworks",
    description: "GACA, MOH, Ministry of Energy, CITC, CMA"
  },
  {
    icon: Handshake,
    title: "Established government and corporate relationships",
    description: "Aramco, GACA, ministries"
  },
  {
    icon: Users,
    title: "Proven Saudization and workforce recruitment capability",
    description: ""
  },
  {
    icon: Award,
    title: "Governance standards that meet international audit requirements",
    description: ""
  },
  {
    icon: CheckCircle,
    title: "Track record of delivering complex projects on time and on budget",
    description: ""
  },
  {
    icon: Clock,
    title: "Long-term commitment aligned with partner objectives",
    description: "Not short-term financial exits"
  }
];

const shellReasons = [
  {
    icon: MapPin,
    title: "LOCAL MARKET MASTERY",
    description: "47 years navigating Saudi regulatory environment, government relationships, cultural context. Understanding of regional fuel retail dynamics and consumer preferences."
  },
  {
    icon: Building,
    title: "INFRASTRUCTURE DEVELOPMENT CAPABILITY",
    description: "ACGC construction expertise (3,500+ professionals, 40+ years) enables rollout of 500 stations. Proven track record building complex infrastructure on time and on budget."
  },
  {
    icon: Users,
    title: "WORKFORCE RECRUITMENT & SAUDIZATION",
    description: "Established recruitment networks, training programs, and Saudization compliance ensuring station staffing meets regulatory requirements and brand standards."
  },
  {
    icon: Award,
    title: "OPERATIONAL STANDARDS",
    description: "ISO certifications (9001, 45001) demonstrate commitment to quality, safety, and operational excellence required by global brands."
  },
  {
    icon: Clock,
    title: "LONG-TERM COMMITMENT",
    description: "Patient capital, multi-decade horizons, founder-led stability. Aligned with Shell's objective of building lasting presence in Saudi market."
  }
];

const swissportReasons = [
  {
    icon: Plane,
    title: "AVIATION SECTOR EXPERIENCE",
    description: "PrivatAir Saudi Arabia (established 2011) and GACA airport concessions (2016-2020) gave Asyad credibility in aviation services. Swissport saw proven capability."
  },
  {
    icon: Shield,
    title: "REGULATORY NAVIGATION",
    description: "GACA (General Authority of Civil Aviation) regulations, customs, aviation security requirements. Asyad's established relationships and compliance track record reduce regulatory friction."
  },
  {
    icon: Users,
    title: "WORKFORCE RECRUITMENT",
    description: "Aviation ground handling requires large, trained workforces. Asyad's recruitment networks and Saudization expertise enable staffing at scale across 5 airports."
  },
  {
    icon: Handshake,
    title: "GOVERNMENT & CORPORATE RELATIONSHIPS",
    description: "Relationships with GACA, airlines, airport authorities. Asyad facilitates contract negotiations and operational coordination."
  },
  {
    icon: TrendingUp,
    title: "MARKET GROWTH ALIGNMENT",
    description: "Vision 2030 aviation expansion (30M Hajj/Umrah visitors, new airports, business aviation). Asyad positioned for long-term growth alongside Swissport."
  }
];

const gateGourmetReasons = [
  {
    icon: Building,
    title: "INFRASTRUCTURE DEVELOPMENT CAPABILITY",
    description: "ACGC construction expertise enabled timely delivery of state-of-the-art catering facility. Complex industrial kitchen, cold chain, food safety systems—built on time."
  },
  {
    icon: Award,
    title: "REGULATORY NAVIGATION",
    description: "Saudi Food & Drug Authority (SFDA) compliance, GACA coordination, customs for imported ingredients. Asyad navigated regulatory approvals for facility and operations."
  },
  {
    icon: Users,
    title: "WORKFORCE RECRUITMENT",
    description: "Industrial kitchen operations require trained chefs, food handlers, logistics staff. Asyad's recruitment networks and training programs enabled rapid workforce onboarding."
  },
  {
    icon: Plane,
    title: "AVIATION SECTOR INTEGRATION",
    description: "Existing relationships with airlines (through Swissport partnership and PrivatAir operations) provided customer introductions and contract facilitation."
  },
  {
    icon: MapPin,
    title: "STRATEGIC LOCATION IN JEDDAH",
    description: "Jeddah is the gateway for Hajj/Umrah visitors. Proximity to King Abdulaziz International Airport critical. Asyad secured location and navigated zoning/approvals."
  }
];

const petronasReasons = [
  {
    icon: Shield,
    title: "SAFETY & OPERATIONAL STANDARDS",
    description: "ISO 45001-2018 (health & safety) certification demonstrates commitment to safety culture required for aviation fueling operations. Zero-tolerance for safety incidents."
  },
  {
    icon: Award,
    title: "REGULATORY RELATIONSHIPS",
    description: "GACA coordination, airport authority relationships, customs for fuel imports. Asyad's established relationships facilitate smooth operations and regulatory compliance."
  },
  {
    icon: Plane,
    title: "AVIATION SECTOR CREDIBILITY",
    description: "PrivatAir operations (2011 founding), GACA concessions (2016-2020), Swissport partnership (2016-present). Proven track record in aviation services."
  },
  {
    icon: Building,
    title: "INFRASTRUCTURE CAPABILITY",
    description: "Fuel storage facilities, inventory management systems, into-plane fueling equipment. ACGC infrastructure expertise enables facility development and maintenance."
  },
  {
    icon: TrendingUp,
    title: "EXPANSION ALIGNMENT",
    description: "Vision 2030 aviation growth (new airports, expanded capacity). PETRONAS sees long-term partnership potential as Saudi aviation sector expands."
  }
];

const wisayahReasons = [
  {
    icon: CheckCircle,
    title: "PROVEN EXECUTION TRACK RECORD",
    description: "2012 Aramco compounds delivered successfully. Operational performance met expectations. Exit executed professionally (Riyadh divestment). Al Khobar compound retained and operating well."
  },
  {
    icon: TrendingUp,
    title: "FINANCIAL CLOSE CAPABILITY",
    description: "Consistent achievement of financial close on mega-projects (SAR 2.75B, SAR 2B+). Lender confidence. Shareholder capital commitment. Bankability proven repeatedly."
  },
  {
    icon: Award,
    title: "GOVERNANCE & TRANSPARENCY",
    description: "ISO certifications, financial reporting, audit compliance. Governance standards meet Aramco's stringent requirements for partners and co-investors."
  },
  {
    icon: Building,
    title: "OPERATIONAL EXCELLENCE",
    description: "ACGC construction expertise (3,500+ professionals, ISO certified). Facility management capability ensuring long-term asset performance. O&M contracts executed reliably."
  },
  {
    icon: Clock,
    title: "LONG-TERM PARTNERSHIP ALIGNMENT",
    description: "Multi-decade horizons. Patient capital. Commitment to Saudi Arabia. Aligned with Aramco's objective of reliable, long-term partners for critical infrastructure."
  }
];

const ortegaReasons = [
  {
    icon: Building2,
    title: "REAL ESTATE EXPERTISE",
    description: "Asyad's portfolio transformation (60% land → 90% operational) demonstrates disciplined capital allocation and asset management capability. Operational focus over speculation."
  },
  {
    icon: Globe,
    title: "INTERNATIONAL CAPABILITY",
    description: "Bulgari Hotel Paris, Sienna Views Dubai. Asyad's ability to operate premium assets in competitive international markets demonstrates sophistication and operational excellence."
  },
  {
    icon: Clock,
    title: "PATIENT CAPITAL ALIGNMENT",
    description: "Multi-decade horizons. Founder-led. No short-term exit pressure. Aligned with Ortega family's long-term value creation philosophy."
  },
  {
    icon: MapPin,
    title: "SAUDI MARKET ACCESS",
    description: "47 years Saudi operational history. Regulatory navigation. Local market knowledge. Asyad provides Ortega family with trusted entry point for Saudi real estate opportunities."
  },
  {
    icon: Award,
    title: "GOVERNANCE & TRANSPARENCY",
    description: "Governance standards meeting international investor requirements. Financial reporting transparency. Aligned incentive structures."
  }
];

const consortiumReasons = [
  {
    icon: CheckCircle,
    title: "PPP EXECUTION TRACK RECORD",
    description: "SAR 2.75B+ delivered PPP projects. 100% financial close success rate. Proven capability structuring, financing, and executing mega-projects. Taif Airport (USD 800M) financial close achieved."
  },
  {
    icon: Shield,
    title: "GACA RELATIONSHIPS & AVIATION CREDIBILITY",
    description: "GACA concessions operated (2016-2020). Swissport partnership (2016-present). Gate Gourmet facility delivered (2024). GACA knows Asyad and trusts us."
  },
  {
    icon: TrendingUp,
    title: "FINANCIAL CAPACITY",
    description: "Shareholder capital. Diversified cash flows across 6 sectors. Lender relationships. Ability to commit equity for airport PPP projects (hundreds of millions of riyals per airport)."
  },
  {
    icon: Building,
    title: "INFRASTRUCTURE DEVELOPMENT CAPABILITY",
    description: "ACGC (3,500+ professionals, 40+ years, ISO certified). Proven capability delivering complex construction projects on time and on budget. Critical for airport terminal development."
  },
  {
    icon: Clock,
    title: "LONG-TERM OPERATIONAL COMMITMENT",
    description: "Airport concessions are 20+ year commitments. Munich Airport and DAA need partners who will be around for decades. Asyad's 47-year history and founder-led stability provide confidence."
  }
];

const partnerPattern = [
  { name: "SHELL", scale: "99+ countries, 44,000+ stations" },
  { name: "SWISSPORT", scale: "300 airports, 44 countries" },
  { name: "GATE GOURMET", scale: "100+ kitchens, 25+ countries" },
  { name: "PETRONAS", scale: "100+ countries, global energy" },
  { name: "WISAYAH/ARAMCO", scale: "world's largest oil co." },
  { name: "ORTEGA FAMILY", scale: "world's wealthiest" },
  { name: "MUNICH AIRPORT", scale: "Europe's best" },
  { name: "DAA INTERNATIONAL", scale: "15 countries" }
];

const asyadDifference = [
  {
    icon: Clock,
    title: "47 YEARS OF OPERATIONAL DISCIPLINE",
    description: "We are not financial engineers. We are operators who have built expertise sector by sector over nearly five decades."
  },
  {
    icon: Handshake,
    title: "GLOBAL PARTNERS, LOCAL EXECUTION",
    description: "Shell, Swissport, Gate Gourmet, PETRONAS chose Asyad for our ability to navigate Saudi's regulatory environment and operate with international standards."
  },
  {
    icon: Award,
    title: "GOVERNANCE & TRANSPARENCY",
    description: "ISO certifications, financial close track record, blue-chip partnerships. We operate with the governance discipline global partners and lenders require."
  },
  {
    icon: Target,
    title: "ALIGNED WITH NATIONAL PRIORITIES",
    description: "Every sector advances Vision 2030 objectives. We positioned our portfolio strategically (2015) before Vision 2030 was officially launched (2016)."
  },
  {
    icon: Scale,
    title: "DIVERSIFIED CASH FLOWS",
    description: "Multiple revenue streams across sectors reduce concentration risk and provide portfolio resilience through economic cycles."
  },
  {
    icon: Clock,
    title: "PATIENT CAPITAL, MULTI-DECADE HORIZONS",
    description: "No short-term exit pressure. Founder-led. Aligned with partner long-term objectives."
  }
];

export default function GlobalPartners() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/95 to-primary/80" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0djItSDI0di0yaDEyek0zNiAzMHYtMkgyNHYyaDEyeiIvPjwvZz48L2c+PC9zdmc+')] opacity-30" />
        
        <div className="container-elegant relative z-10 text-center text-primary-foreground py-20">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
          >
            Trusted by Global Leaders.
            <br />Anchored in Saudi Arabia.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-primary-foreground/80 max-w-4xl mx-auto mb-10"
          >
            Shell. Swissport. Gate Gourmet. PETRONAS. Wisayah. When the world's most recognized brands enter Saudi Arabia, they choose partners who can navigate complexity, operate with discipline, and deliver on commitments. They choose Asyad.
          </motion.p>
          
          {/* Partner Logos */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap justify-center items-center gap-8 md:gap-12 mb-12"
          >
            {partnerLogos.map((partner) => (
              <img
                key={partner.name}
                src={partner.logo}
                alt={partner.name}
                className="h-8 md:h-12 w-auto brightness-0 invert opacity-80 hover:opacity-100 transition-opacity"
              />
            ))}
          </motion.div>
          
          {/* Metrics Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto"
          >
            {proofAnchors.map((anchor, index) => (
              <div key={index} className="text-center p-4 bg-primary-foreground/10 rounded-xl backdrop-blur-sm">
                <div className="font-display text-3xl md:text-4xl font-bold text-accent">{anchor.value}</div>
                <div className="text-sm text-primary-foreground/70 uppercase tracking-wider">{anchor.label}</div>
                <div className="text-xs text-primary-foreground/50">{anchor.sublabel}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Why Global Leaders Partner With Asyad */}
      <section className="section-padding bg-background">
        <div className="container-elegant">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-8">
              Why Global Leaders Partner With Asyad
            </h2>
            
            <p className="text-lg text-muted-foreground mb-6">
              International corporations face distinct challenges when entering Saudi Arabia: regulatory complexity, cultural context, workforce recruitment, government relationships, and operational standards that meet both local requirements and global brand expectations.
            </p>
            
            <p className="text-xl font-semibold text-foreground mb-8">
              Asyad solves this.
            </p>
            
            <p className="text-lg text-muted-foreground mb-8">
              Our 47 years of operational history provide what international partners cannot replicate:
            </p>
            
            <div className="grid md:grid-cols-2 gap-4 mb-12">
              {whyAsyadReasons.map((reason, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="flex items-start gap-4 p-4 bg-secondary/50 rounded-xl"
                >
                  <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center shrink-0">
                    <reason.icon className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{reason.title}</p>
                    {reason.description && (
                      <p className="text-sm text-muted-foreground">{reason.description}</p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="bg-primary/5 rounded-2xl p-8 border-l-4 border-accent">
              <h3 className="font-display text-xl font-bold text-foreground mb-4">
                What Partnership With Asyad Proves
              </h3>
              <p className="text-muted-foreground">
                When Shell grants exclusive fuel station rights, when Swissport forms a 51% partnership, when Gate Gourmet selects us for their Saudi entry, when PETRONAS trusts us with aviation fueling—these are votes of confidence in our execution capability, governance standards, and operational discipline.
              </p>
              <p className="text-foreground font-medium mt-4">
                Global leaders do not partner with unreliable operators. They conduct extensive due diligence. They evaluate alternatives. They assess risk. And they choose Asyad.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Partner 1: Shell */}
      <section className="section-padding bg-secondary/30">
        <div className="container-elegant">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-accent font-semibold tracking-wider uppercase text-sm">Partner 1</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-4">
              Shell
            </h2>
          </motion.div>

          <div className="max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-card rounded-2xl shadow-card overflow-hidden mb-8"
            >
              <div className="bg-gradient-to-r from-yellow-500 to-red-600 p-8 flex items-center gap-6">
                <img src={shellLogo} alt="Shell" className="h-16 w-auto" />
                <div className="text-white">
                  <h3 className="font-display text-2xl font-bold">Shell Brands International AG</h3>
                  <p className="text-white/80">Global Energy Leader</p>
                </div>
              </div>
              
              <div className="p-8">
                <div className="grid md:grid-cols-2 gap-8 mb-8">
                  <div>
                    <h4 className="font-display text-lg font-bold text-foreground mb-4">Global Scale</h4>
                    <div className="space-y-2 text-muted-foreground">
                      <p>• 44,000+ service stations across 99+ countries</p>
                      <p>• One of the world's largest integrated energy companies</p>
                      <p>• Operations spanning oil and gas exploration, refining, distribution, marketing</p>
                      <p>• Prominent player in LNG and renewable energy</p>
                      <p>• Brand equity recognized globally for quality, innovation, operational excellence</p>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-display text-lg font-bold text-foreground mb-4">Partnership with Asyad</h4>
                    <div className="bg-accent/10 rounded-xl p-4">
                      <p className="font-semibold text-foreground mb-2">EXCLUSIVE LICENSING AGREEMENT</p>
                      <p className="text-sm text-muted-foreground mb-2"><strong>Licensor:</strong> Shell Brands International AG</p>
                      <p className="text-sm text-muted-foreground mb-2"><strong>Licensee:</strong> Wafi Energy Company LLC (Asyad subsidiary)</p>
                      <p className="text-sm text-muted-foreground mb-2"><strong>Rights:</strong> Exclusive license to represent Shell brand for fuel stations across Saudi Arabia</p>
                      <p className="text-sm text-muted-foreground"><strong>Scope:</strong> Target rollout of 500 Shell-branded fuel stations nationwide</p>
                    </div>
                  </div>
                </div>

                <div className="bg-primary/5 rounded-xl p-6 mb-8">
                  <h4 className="font-display text-lg font-bold text-foreground mb-3">What This Partnership Represents</h4>
                  <p className="text-muted-foreground mb-4">
                    Shell did not grant these rights to other Saudi firms. Not to international petroleum companies already operating in the Kingdom. Not to well-capitalized competitors. <span className="text-foreground font-semibold">To Asyad.</span>
                  </p>
                  <p className="text-muted-foreground">
                    What this required: Demonstration of financial capacity to develop 500 stations, retail infrastructure development expertise, regulatory navigation capability, workforce recruitment and Saudization compliance, ability to meet Shell's global operational and brand standards, and long-term commitment to building network.
                  </p>
                </div>

                <h4 className="font-display text-lg font-bold text-foreground mb-6">Why Shell Chose Asyad</h4>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {shellReasons.map((reason, index) => (
                    <div key={index} className="bg-secondary/50 rounded-xl p-5">
                      <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center mb-3">
                        <reason.icon className="w-5 h-5 text-accent" />
                      </div>
                      <h5 className="font-semibold text-foreground mb-2 text-sm">{reason.title}</h5>
                      <p className="text-xs text-muted-foreground">{reason.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Partner 2: Swissport */}
      <section className="section-padding bg-background">
        <div className="container-elegant">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-accent font-semibold tracking-wider uppercase text-sm">Partner 2</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-4">
              Swissport
            </h2>
          </motion.div>

          <div className="max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-card rounded-2xl shadow-card overflow-hidden mb-8"
            >
              <div className="bg-gradient-to-r from-red-600 to-red-800 p-8 flex items-center gap-6">
                <img src={swissportLogo} alt="Swissport" className="h-12 w-auto brightness-0 invert" />
                <div className="text-white">
                  <h3 className="font-display text-2xl font-bold">Swissport International AG</h3>
                  <p className="text-white/80">Global Leader in Aviation Ground Services</p>
                </div>
              </div>
              
              <div className="p-8">
                <div className="grid md:grid-cols-2 gap-8 mb-8">
                  <div>
                    <h4 className="font-display text-lg font-bold text-foreground mb-4">Global Scale</h4>
                    <div className="space-y-2 text-muted-foreground">
                      <p>• Operations: 44 countries across six continents</p>
                      <p>• Footprint: 300 airports worldwide</p>
                      <p>• Services: Ground handling, cargo handling, lounge hospitality, executive services</p>
                      <p>• Founded: 1996 (Switzerland)</p>
                      <p>• Annual Handling: Millions of passengers and tonnes of cargo globally</p>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-display text-lg font-bold text-foreground mb-4">Joint Venture Structure</h4>
                    <div className="bg-accent/10 rounded-xl p-4">
                      <p className="font-semibold text-foreground mb-2">Swissport Saudi Arabia (SSA)</p>
                      <p className="text-sm text-muted-foreground mb-2"><strong>Ownership:</strong> 51% Swissport / 49% Asyad</p>
                      <p className="text-sm text-muted-foreground mb-2"><strong>Established:</strong> 2016</p>
                      <p className="text-sm text-muted-foreground mb-2"><strong>Duration:</strong> Partnership sustained for 8+ years</p>
                      <p className="text-sm text-muted-foreground"><strong>Operations:</strong> 5 major Saudi airports</p>
                    </div>
                  </div>
                </div>

                <div className="bg-primary/5 rounded-xl p-6 mb-8">
                  <h4 className="font-display text-lg font-bold text-foreground mb-3">51% Swissport Ownership Sustained Since 2016</h4>
                  <p className="text-muted-foreground">
                    Swissport is the global leader. They operate across 300 airports in 44 countries. They have access to capital and expertise. They could have entered Saudi Arabia independently, selected a different Saudi partner, or reduced their stake over time if dissatisfied with performance.
                  </p>
                  <p className="text-foreground font-semibold mt-4">
                    They have done none of these things. Swissport maintains 51% ownership eight years later—a clear signal of satisfaction with partnership performance.
                  </p>
                </div>

                <h4 className="font-display text-lg font-bold text-foreground mb-6">Why Swissport Chose Asyad</h4>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {swissportReasons.map((reason, index) => (
                    <div key={index} className="bg-secondary/50 rounded-xl p-5">
                      <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center mb-3">
                        <reason.icon className="w-5 h-5 text-accent" />
                      </div>
                      <h5 className="font-semibold text-foreground mb-2 text-sm">{reason.title}</h5>
                      <p className="text-xs text-muted-foreground">{reason.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Partner 3: Gate Gourmet */}
      <section className="section-padding bg-secondary/30">
        <div className="container-elegant">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-accent font-semibold tracking-wider uppercase text-sm">Partner 3</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-4">
              Gate Gourmet
            </h2>
          </motion.div>

          <div className="max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-card rounded-2xl shadow-card overflow-hidden mb-8"
            >
              <div className="bg-gradient-to-r from-blue-700 to-blue-900 p-8 flex items-center gap-6">
                <img src={gateGourmetLogo} alt="Gate Gourmet" className="h-12 w-auto brightness-0 invert" />
                <div className="text-white">
                  <h3 className="font-display text-2xl font-bold">Gate Gourmet (gategroup)</h3>
                  <p className="text-white/80">Global Leader in In-Flight Catering</p>
                </div>
              </div>
              
              <div className="p-8">
                <div className="grid md:grid-cols-2 gap-8 mb-8">
                  <div>
                    <h4 className="font-display text-lg font-bold text-foreground mb-4">Global Scale</h4>
                    <div className="space-y-2 text-muted-foreground">
                      <p>• Scale: 200 million meals annually</p>
                      <p>• Footprint: 100+ flight kitchens across 25+ countries</p>
                      <p>• Clients: ~270 airlines worldwide</p>
                      <p>• Founded: 1992 (as part of Swissair)</p>
                      <p>• Headquarters: Switzerland</p>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-display text-lg font-bold text-foreground mb-4">Joint Venture for Saudi Operations</h4>
                    <div className="bg-accent/10 rounded-xl p-4">
                      <p className="font-semibold text-foreground mb-2">Gate Gourmet AlSaudia (GGS)</p>
                      <p className="text-sm text-muted-foreground mb-2"><strong>Established:</strong> Late 2023</p>
                      <p className="text-sm text-muted-foreground mb-2"><strong>Operations Launch:</strong> 2024</p>
                      <p className="text-sm text-muted-foreground mb-2"><strong>Location:</strong> Jeddah (proximity to King Abdulaziz International Airport)</p>
                      <p className="text-sm text-muted-foreground"><strong>Capacity:</strong> Designed for peak Hajj/Umrah demand periods</p>
                    </div>
                  </div>
                </div>

                <div className="bg-primary/5 rounded-xl p-6 mb-8">
                  <h4 className="font-display text-lg font-bold text-foreground mb-3">Gate Gourmet's Saudi Entry Partner</h4>
                  <p className="text-muted-foreground">
                    Gate Gourmet serves 270 airlines globally. They operate 100+ kitchens. They have deep relationships with international airlines and airport authorities. They could have partnered with other Saudi firms, entered through acquisition of existing catering operation, or delayed Saudi entry until market matured.
                  </p>
                  <p className="text-foreground font-semibold mt-4">
                    They chose Asyad. And we delivered the Jeddah facility on schedule in 2024—operational in time to serve Hajj/Umrah peak seasons.
                  </p>
                </div>

                <h4 className="font-display text-lg font-bold text-foreground mb-6">Why Gate Gourmet Chose Asyad</h4>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {gateGourmetReasons.map((reason, index) => (
                    <div key={index} className="bg-secondary/50 rounded-xl p-5">
                      <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center mb-3">
                        <reason.icon className="w-5 h-5 text-accent" />
                      </div>
                      <h5 className="font-semibold text-foreground mb-2 text-sm">{reason.title}</h5>
                      <p className="text-xs text-muted-foreground">{reason.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Partner 4: PETRONAS */}
      <section className="section-padding bg-background">
        <div className="container-elegant">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-accent font-semibold tracking-wider uppercase text-sm">Partner 4</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-4">
              PETRONAS
            </h2>
          </motion.div>

          <div className="max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-card rounded-2xl shadow-card overflow-hidden mb-8"
            >
              <div className="bg-gradient-to-r from-teal-600 to-teal-800 p-8 flex items-center gap-6">
                <img src={petronasLogo} alt="PETRONAS" className="h-12 w-auto" />
                <div className="text-white">
                  <h3 className="font-display text-2xl font-bold">PETRONAS (Petroliam Nasional Berhad)</h3>
                  <p className="text-white/80">Global Energy Leader</p>
                </div>
              </div>
              
              <div className="p-8">
                <div className="grid md:grid-cols-2 gap-8 mb-8">
                  <div>
                    <h4 className="font-display text-lg font-bold text-foreground mb-4">Global Scale</h4>
                    <div className="space-y-2 text-muted-foreground">
                      <p>• Headquarters: Kuala Lumpur, Malaysia</p>
                      <p>• Operations: 100+ countries across full oil and gas value chain</p>
                      <p>• Business Lines: Exploration, production, refining, distribution, petrochemicals, LNG</p>
                      <p>• Aviation Division: PETRONAS Aviation provides fueling services at airports globally</p>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-display text-lg font-bold text-foreground mb-4">United Fuel Company Limited (UFC)</h4>
                    <div className="bg-accent/10 rounded-xl p-4">
                      <p className="font-semibold text-foreground mb-2">Aviation Fueling Partnership</p>
                      <p className="text-sm text-muted-foreground mb-2"><strong>Partnership:</strong> PETRONAS Aviation as strategic shareholder and technical partner</p>
                      <p className="text-sm text-muted-foreground mb-2"><strong>Established:</strong> 2013</p>
                      <p className="text-sm text-muted-foreground mb-2"><strong>Operations:</strong> Into-plane fueling services at King Khalid International Airport (Riyadh)</p>
                      <p className="text-sm text-muted-foreground"><strong>Duration:</strong> Partnership sustained 11+ years</p>
                    </div>
                  </div>
                </div>

                <div className="bg-primary/5 rounded-xl p-6 mb-8">
                  <h4 className="font-display text-lg font-bold text-foreground mb-3">PETRONAS Doesn't Lend Its Name to Unreliable Operators</h4>
                  <p className="text-muted-foreground">
                    PETRONAS operates in 100+ countries. They have built their reputation over decades through operational excellence and safety. Their brand equity is valuable. They protect it. When PETRONAS partners with a local operator for aviation fueling, they conduct extensive due diligence.
                  </p>
                  <p className="text-foreground font-semibold mt-4">
                    PETRONAS chose Asyad for UFC. Their technical standards are applied. Their name is associated with operations. This is a vote of confidence in our governance, safety culture, and operational discipline.
                  </p>
                </div>

                <h4 className="font-display text-lg font-bold text-foreground mb-6">Why PETRONAS Chose Asyad</h4>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {petronasReasons.map((reason, index) => (
                    <div key={index} className="bg-secondary/50 rounded-xl p-5">
                      <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center mb-3">
                        <reason.icon className="w-5 h-5 text-accent" />
                      </div>
                      <h5 className="font-semibold text-foreground mb-2 text-sm">{reason.title}</h5>
                      <p className="text-xs text-muted-foreground">{reason.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Partner 5: Wisayah (Aramco) */}
      <section className="section-padding bg-secondary/30">
        <div className="container-elegant">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-accent font-semibold tracking-wider uppercase text-sm">Partner 5</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-4">
              Wisayah (Aramco Subsidiary)
            </h2>
          </motion.div>

          <div className="max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-card rounded-2xl shadow-card overflow-hidden mb-8"
            >
              <div className="bg-gradient-to-r from-green-700 to-green-900 p-8 flex items-center gap-6">
                <img src={aramcoLogo} alt="Aramco" className="h-12 w-auto" />
                <div className="text-white">
                  <h3 className="font-display text-2xl font-bold">Wisayah Investment Company</h3>
                  <p className="text-white/80">Aramco's Investment Arm</p>
                </div>
              </div>
              
              <div className="p-8">
                <div className="grid md:grid-cols-2 gap-8 mb-8">
                  <div>
                    <h4 className="font-display text-lg font-bold text-foreground mb-4">About Wisayah</h4>
                    <div className="space-y-2 text-muted-foreground">
                      <p>• Parent: Saudi Aramco (world's most valuable company, largest oil producer)</p>
                      <p>• Function: Investment and asset management subsidiary of Aramco</p>
                      <p>• Focus: Strategic investments supporting Aramco's operations and Saudi economic objectives</p>
                      <p>• Reputation: Blue-chip investment entity backed by Aramco's financial strength and governance standards</p>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-display text-lg font-bold text-foreground mb-4">PPP Project Co-Investment</h4>
                    <div className="bg-accent/10 rounded-xl p-4">
                      <p className="font-semibold text-foreground mb-2">Significance of Repeat Investment</p>
                      <p className="text-sm text-muted-foreground mb-1">• 2012: Aramco Compounds (SAR 2.75B) — Wisayah as client</p>
                      <p className="text-sm text-muted-foreground mb-1">• 2021: East-West Pipeline (SAR 2B+) — Wisayah co-investor</p>
                      <p className="text-sm text-muted-foreground mb-1">• 2023: Haradh & Wudayhi — Wisayah co-investor</p>
                      <p className="text-sm text-muted-foreground">• 2023: Abu Ali — Wisayah engagement</p>
                    </div>
                  </div>
                </div>

                <div className="bg-primary/5 rounded-xl p-6 mb-8">
                  <h4 className="font-display text-lg font-bold text-foreground mb-3">Aramco Does Not Partner With Unreliable Operators</h4>
                  <p className="text-muted-foreground">
                    Saudi Aramco is one of the world's most rigorous organizations when it comes to financial due diligence, operational standards, safety and environmental compliance, governance and transparency, and execution capability.
                  </p>
                  <p className="text-foreground font-semibold mt-4">
                    Aramco has access to global capital and the world's best operators. They could partner with anyone. They continue to choose Asyad across multiple billion-riyal projects.
                  </p>
                </div>

                <h4 className="font-display text-lg font-bold text-foreground mb-6">Why Wisayah/Aramco Chose Asyad</h4>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {wisayahReasons.map((reason, index) => (
                    <div key={index} className="bg-secondary/50 rounded-xl p-5">
                      <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center mb-3">
                        <reason.icon className="w-5 h-5 text-accent" />
                      </div>
                      <h5 className="font-semibold text-foreground mb-2 text-sm">{reason.title}</h5>
                      <p className="text-xs text-muted-foreground">{reason.description}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-8 p-6 bg-green-50 dark:bg-green-950/30 rounded-xl border border-green-200 dark:border-green-800">
                  <p className="text-foreground font-semibold text-center">
                    The Ultimate Validation: Aramco does not need to work with us. They choose to. Across multiple projects. Over 12+ years. This is the strongest endorsement of operational discipline and governance standards a Saudi private sector firm can receive.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Partner 6: Ortega Family */}
      <section className="section-padding bg-background">
        <div className="container-elegant">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-accent font-semibold tracking-wider uppercase text-sm">Partner 6</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-4">
              Ortega Family (Inditex Founder)
            </h2>
          </motion.div>

          <div className="max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-card rounded-2xl shadow-card overflow-hidden mb-8"
            >
              <div className="bg-gradient-to-r from-slate-700 to-slate-900 p-8 flex items-center gap-6">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
                  <Building2 className="w-8 h-8 text-slate-700" />
                </div>
                <div className="text-white">
                  <h3 className="font-display text-2xl font-bold">Pontegadea Inversiones (Ortega Family Office)</h3>
                  <p className="text-white/80">World-Class Entrepreneurial Capital</p>
                </div>
              </div>
              
              <div className="p-8">
                <div className="grid md:grid-cols-2 gap-8 mb-8">
                  <div>
                    <h4 className="font-display text-lg font-bold text-foreground mb-4">Profile</h4>
                    <div className="space-y-2 text-muted-foreground">
                      <p>• Founder: Amancio Ortega (founder of Inditex, parent company of Zara)</p>
                      <p>• Net Worth: Among world's wealthiest individuals</p>
                      <p>• Investment Focus: Real estate, infrastructure, energy, strategic investments globally</p>
                      <p>• Reputation: Sophisticated, patient capital; long-term value creation; disciplined investment approach</p>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-display text-lg font-bold text-foreground mb-4">Inditex Context</h4>
                    <div className="bg-accent/10 rounded-xl p-4">
                      <p className="font-semibold text-foreground mb-2">World's Largest Fashion Retailer</p>
                      <p className="text-sm text-muted-foreground mb-2">Brands: Zara, Massimo Dutti, Pull&Bear, Bershka, etc.</p>
                      <p className="text-sm text-muted-foreground mb-2">Global Footprint: 7,000+ stores in 200+ markets</p>
                      <p className="text-sm text-muted-foreground">Entrepreneurial Legacy: Built from single store to global retail empire</p>
                    </div>
                  </div>
                </div>

                <div className="bg-primary/5 rounded-xl p-6 mb-8">
                  <h4 className="font-display text-lg font-bold text-foreground mb-3">Validation From World-Class Entrepreneurial Capital</h4>
                  <p className="text-muted-foreground">
                    The Ortega family built one of the world's most successful retail empires through operational discipline, long-term strategic thinking, value creation (not financial engineering), international expansion expertise, and capital allocation discipline.
                  </p>
                  <p className="text-foreground font-semibold mt-4">
                    When they select co-investment partners, they look for operators who share these values. They chose Asyad.
                  </p>
                </div>

                <h4 className="font-display text-lg font-bold text-foreground mb-6">Why Ortega Family Chose Asyad</h4>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {ortegaReasons.map((reason, index) => (
                    <div key={index} className="bg-secondary/50 rounded-xl p-5">
                      <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center mb-3">
                        <reason.icon className="w-5 h-5 text-accent" />
                      </div>
                      <h5 className="font-semibold text-foreground mb-2 text-sm">{reason.title}</h5>
                      <p className="text-xs text-muted-foreground">{reason.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Partner 7 & 8: Munich Airport & DAA */}
      <section className="section-padding bg-secondary/30">
        <div className="container-elegant">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-accent font-semibold tracking-wider uppercase text-sm">Partners 7 & 8</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-4">
              Munich Airport & DAA International
            </h2>
          </motion.div>

          <div className="max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-card rounded-2xl shadow-card overflow-hidden mb-8"
            >
              <div className="bg-gradient-to-r from-sky-600 to-sky-800 p-8">
                <div className="flex flex-wrap items-center gap-8 text-white">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center">
                      <Plane className="w-7 h-7 text-sky-700" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-bold">Munich Airport</h3>
                      <p className="text-white/80 text-sm">Germany's Second-Busiest Airport</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center">
                      <Globe className="w-7 h-7 text-sky-700" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-bold">DAA International</h3>
                      <p className="text-white/80 text-sm">15 Countries Operations</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="p-8">
                <div className="grid md:grid-cols-2 gap-8 mb-8">
                  <div>
                    <h4 className="font-display text-lg font-bold text-foreground mb-4">Munich Airport</h4>
                    <div className="space-y-2 text-muted-foreground text-sm">
                      <p>• Location: Munich, Germany (second-busiest airport in Germany)</p>
                      <p>• Expertise: Airport development, operations, commercial management</p>
                      <p>• Global Consulting: Airport advisory services worldwide</p>
                      <p>• Reputation: Consistently ranked among Europe's best airports</p>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-display text-lg font-bold text-foreground mb-4">DAA International</h4>
                    <div className="space-y-2 text-muted-foreground text-sm">
                      <p>• Parent: DAA (formerly Dublin Airport Authority)</p>
                      <p>• Operations: Dublin and Cork airports (Ireland)</p>
                      <p>• Geographic Reach: 15 countries through consultancy and operations contracts</p>
                      <p>• Current Saudi Operations: Terminal 5 KKIA, Jeddah, Red Sea Airport</p>
                    </div>
                  </div>
                </div>

                <div className="bg-accent/10 rounded-xl p-6 mb-8">
                  <h4 className="font-display text-lg font-bold text-foreground mb-4">Regional Airports Development Consortium</h4>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <p className="font-semibold text-foreground mb-2">Consortium Structure</p>
                      <div className="space-y-1 text-sm text-muted-foreground">
                        <p>• <strong>Lead Investor:</strong> Asyad Holding Group</p>
                        <p>• <strong>PPP Structuring:</strong> Vision International Investment Company</p>
                        <p>• <strong>Airport Operations:</strong> DAA International</p>
                        <p>• <strong>Construction/Engineering:</strong> Munich Airport</p>
                      </div>
                    </div>
                    <div>
                      <p className="font-semibold text-foreground mb-2">Target Projects</p>
                      <div className="space-y-1 text-sm text-muted-foreground">
                        <p>✈ Abha Airport</p>
                        <p>✈ Taif Airport (renewed RFP expected)</p>
                        <p>✈ Qassim Airport</p>
                        <p>✈ Hail Airport</p>
                      </div>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mt-4">
                    <strong>Term Sheet Signed:</strong> June 2023
                  </p>
                </div>

                <div className="bg-primary/5 rounded-xl p-6 mb-8">
                  <h4 className="font-display text-lg font-bold text-foreground mb-3">Pre-Qualification for Saudi Mega-Projects</h4>
                  <p className="text-muted-foreground">
                    Munich Airport and DAA don't form consortiums casually. They evaluate co-investor financial capacity, PPP execution track record, local regulatory navigation, and long-term operational commitment.
                  </p>
                  <p className="text-foreground font-semibold mt-4">
                    They selected Asyad as consortium lead investor. Not other Saudi firms. Not international private equity. Asyad.
                  </p>
                </div>

                <h4 className="font-display text-lg font-bold text-foreground mb-6">Why Munich Airport & DAA Chose Asyad</h4>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {consortiumReasons.map((reason, index) => (
                    <div key={index} className="bg-secondary/50 rounded-xl p-5">
                      <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center mb-3">
                        <reason.icon className="w-5 h-5 text-accent" />
                      </div>
                      <h5 className="font-semibold text-foreground mb-2 text-sm">{reason.title}</h5>
                      <p className="text-xs text-muted-foreground">{reason.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* What These Partnerships Collectively Prove */}
      <section className="section-padding bg-primary text-primary-foreground">
        <div className="container-elegant">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-6">
              What These Partnerships Collectively Prove
            </h2>
            <p className="text-xl text-primary-foreground/80">The Pattern Is Clear</p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-primary-foreground/10 rounded-2xl p-8 mb-12"
            >
              <div className="grid md:grid-cols-2 gap-4">
                {partnerPattern.map((partner, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 bg-primary-foreground/5 rounded-lg">
                    <ArrowRight className="w-5 h-5 text-accent shrink-0" />
                    <div>
                      <span className="font-semibold">{partner.name}</span>
                      <span className="text-primary-foreground/60 text-sm ml-2">({partner.scale})</span>
                      <span className="text-accent ml-2">→ Chose Asyad</span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <p className="text-lg text-primary-foreground/80 mb-4">
                These are not small local players. These are globally recognized leaders in their industries.
              </p>
              <p className="text-lg text-primary-foreground/80 mb-4">
                When you operate in 44 countries, when you serve 270 airlines, when you manage billions in global real estate, when you are the investment arm of Saudi Aramco—<span className="text-accent font-semibold">you have choices.</span>
              </p>
              <p className="text-xl text-primary-foreground font-semibold">
                They all chose Asyad.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="font-display text-2xl font-bold text-center mb-8">What They Saw in Us</h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {asyadDifference.map((item, index) => (
                  <div key={index} className="bg-primary-foreground/10 rounded-xl p-5">
                    <div className="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center mb-3">
                      <item.icon className="w-5 h-5 text-accent" />
                    </div>
                    <h4 className="font-semibold text-primary-foreground mb-2 text-sm">{item.title}</h4>
                    <p className="text-xs text-primary-foreground/70">{item.description}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* What We Don't Do */}
      <section className="section-padding bg-background">
        <div className="container-elegant">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-8">
                What We Don't Do
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                We don't chase headlines. We don't issue press releases about "strategic partnerships" that exist only on paper. We don't claim capabilities we haven't proven.
              </p>
              <p className="text-lg text-muted-foreground mb-6">
                We operate. Shell stations will open. Swissport serves flights daily. Gate Gourmet meals are prepared. PETRONAS fuels aircraft. Aramco compounds house employees. Real estate generates yield. Airports will be built.
              </p>
              <p className="text-xl font-semibold text-foreground mb-4">
                Actions over announcements. Delivery over declarations. Track record over talking points.
              </p>
              <p className="text-lg text-accent font-medium">
                This is what quiet institutional confidence looks like when validated by the world's best operators.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-secondary/30">
        <div className="container-elegant">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
                Partner With Asyad
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Whether you are a global corporation seeking Saudi market entry, an international investor evaluating opportunities, or a government entity exploring partnerships, Asyad brings what global leaders value:
              </p>
              <div className="flex flex-wrap justify-center gap-4 mb-12">
                {[
                  "47 years Saudi operational history",
                  "Proven execution across 6 strategic sectors",
                  "Governance meeting international standards",
                  "Track record validated by global partners",
                  "Long-term commitment and patient capital"
                ].map((item, index) => (
                  <span key={index} className="flex items-center gap-2 px-4 py-2 bg-accent/10 rounded-full text-foreground">
                    <CheckCircle className="w-4 h-4 text-accent" />
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="grid md:grid-cols-2 gap-8"
            >
              <div className="bg-card rounded-2xl p-8 shadow-card text-center">
                <h3 className="font-display text-xl font-bold text-foreground mb-4">
                  Discuss Partnership Opportunities
                </h3>
                <p className="text-muted-foreground mb-6">
                  Connect with our team to explore joint ventures, market entry, or investment opportunities.
                </p>
                <Button className="bg-accent hover:bg-accent/90 text-black font-semibold w-full">
                  Contact Us
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
              
              <div className="bg-card rounded-2xl p-8 shadow-card text-center">
                <h3 className="font-display text-xl font-bold text-foreground mb-4">
                  Download Company Profile
                </h3>
                <p className="text-muted-foreground mb-6">
                  Get comprehensive overview of Asyad's portfolio, track record, partnerships, and strategic positioning.
                </p>
                <Button variant="outline" className="border-accent text-accent hover:bg-accent hover:text-black w-full">
                  <FileText className="w-4 h-4 mr-2" />
                  Download PDF
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
