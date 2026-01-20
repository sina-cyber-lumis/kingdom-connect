import { motion } from "framer-motion";
import { ArrowRight, Building2, Handshake, Plane, Zap, Hotel, Stethoscope, CheckCircle, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import heroImage from "@/assets/about/vision2030-hero.jpg";

const sectors = [
  {
    id: "infrastructure",
    title: "Infrastructure & Facility Management",
    icon: Building2,
    pillar: "Infrastructure Development | Economic Diversification",
    description: "Through Arabian Castles for General Contracting (ACGC) and Four Corners International (FCI), Asyad has delivered comprehensive infrastructure solutions.",
    contributions: [
      "Airport terminal construction and facility management",
      "BOOT-structured infrastructure projects for public and private sector clients",
      "Operations and maintenance services ensuring long-term asset performance"
    ],
    stats: [
      { value: "3,500+", label: "PROFESSIONALS", sublabel: "Employed (Saudization)" },
      { value: "40+", label: "YEARS", sublabel: "Experience Track Record" },
      { value: "ISO", label: "CERTIFIED", sublabel: "9001 & 45001 Operations" },
      { value: "BOOT", label: "CAPABILITY", sublabel: "Finance, Build, Own, Operate" }
    ],
    initiatives: [
      "National Infrastructure Development Program",
      "Public Investment Fund (PIF) infrastructure portfolio requirements",
      "Private sector-led construction and facility management"
    ]
  },
  {
    id: "ppp",
    title: "Public-Private Partnerships",
    icon: Handshake,
    pillar: "Private Sector Activation | Infrastructure Financing",
    description: "Since 2012, Asyad has been a first-mover in Saudi PPP execution with an exceptional track record.",
    contributions: [
      "SAR 2.75B Aramco Residential Compounds (2012)",
      "SAR 2B+ East-West Pipeline Residential (2021)",
      "SAR 2B+ Haradh & Wudayhi Compounds (2023)",
      "Abu Ali Residential Project (2023 - Financial Close)"
    ],
    stats: [
      { value: "SAR 2.75B+", label: "PPP PROJECTS", sublabel: "Executed" },
      { value: "10%+", label: "IRR HURDLE", sublabel: "Rate Maintained" },
      { value: "1,700+", label: "UNITS DELIVERED", sublabel: "East-West" },
      { value: "100%", label: "FINANCIAL CLOSE", sublabel: "Success Rate" }
    ],
    initiatives: [
      "National Center for Privatization and PPP (NCP) 200-project pipeline (SAR 50B+)",
      "Government mandate to deploy private capital for infrastructure",
      "Residential quality improvement for industrial and energy sector workforce"
    ]
  },
  {
    id: "aviation",
    title: "Aviation Support Services",
    icon: Plane,
    pillar: "Tourism & Hajj/Umrah Capacity Expansion",
    description: "Through partnerships with Swissport, Gate Gourmet, PETRONAS Aviation, and PrivatAir.",
    contributions: [
      "Ground Handling & Ramp Services at 5 major Saudi airports (Swissport)",
      "In-Flight Catering - Jeddah facility operational for Hajj/Umrah (Gate Gourmet)",
      "Into-plane Fueling at KKIA with PETRONAS standards (UFC)",
      "Business Aviation Fleet Management (PASA)"
    ],
    stats: [
      { value: "5", label: "MAJOR AIRPORTS", sublabel: "Swissport Ops" },
      { value: "200M+", label: "MEALS ANNUALLY", sublabel: "Gate Gourmet" },
      { value: "KKIA", label: "FUELING OPS", sublabel: "UFC/PETRONAS" },
      { value: "3.5 YEARS", label: "GACA CONCESSION", sublabel: "Experience" }
    ],
    initiatives: [
      "Matarat Holding / GACA airport expansion agenda",
      "Hajj/Umrah visitor target: 30 million annually",
      "Business aviation ecosystem development"
    ]
  },
  {
    id: "energy",
    title: "Energy & Technology",
    icon: Zap,
    pillar: "Energy Transformation | Digital Economy",
    description: "Driving energy retail modernization and digital economy development.",
    contributions: [
      "Shell Exclusive License: 500 Shell-branded fuel stations planned",
      "ATTS: Power and water treatment services across 4 branches",
      "SNC: Systems integration, cybersecurity, data centers (20+ years)",
      "Hakeem Care: Digital health platform for telemedicine access"
    ],
    stats: [
      { value: "500", label: "SHELL STATIONS", sublabel: "Planned" },
      { value: "4", label: "ATTS BRANCHES", sublabel: "Power & Water" },
      { value: "20+", label: "YEARS SNC", sublabel: "IT Services" },
      { value: "TELEMEDICINE", label: "PLATFORM", sublabel: "Operational" }
    ],
    initiatives: [
      "National Transformation Program (energy retail modernization)",
      "Digital economy development and cybersecurity infrastructure",
      "Healthcare accessibility through telemedicine"
    ]
  },
  {
    id: "realestate",
    title: "Real Estate & Hospitality",
    icon: Hotel,
    pillar: "Tourism Development | Quality of Life",
    description: "Transformed portfolio from land bank to active yield-generating assets.",
    contributions: [
      "M Hotel Makkah: 785 rooms serving Hajj/Umrah visitors",
      "Bulgari Hotel Paris: 76 rooms, 5-star luxury",
      "Sarah Village: 952 units (Al Khobar)",
      "Kings Road: SAR 190M+ commercial project (Jeddah)"
    ],
    stats: [
      { value: "785", label: "HOTEL ROOMS", sublabel: "M Hotel Makkah" },
      { value: "952", label: "RESIDENTIAL UNITS", sublabel: "Sarah Village" },
      { value: "SAR 600M+", label: "ACTIVE DEVELOPMENT", sublabel: "Pipeline" },
      { value: "90%", label: "YIELD-GENERATING", sublabel: "ASSETS" }
    ],
    initiatives: [
      "Tourism sector growth and hospitality capacity expansion",
      "Residential quality improvement and supply growth",
      "Commercial real estate diversification"
    ]
  },
  {
    id: "healthcare",
    title: "Healthcare & Pharmaceutical",
    icon: Stethoscope,
    pillar: "Healthcare Transformation | Quality of Life",
    description: "Comprehensive healthcare delivery through medical centers, pharmaceuticals, and digital health.",
    contributions: [
      "Multi-specialty care (neuroscience, orthopedics, oncology, cardiology)",
      "Deef Pharmaceutical: Manufacturing facility in Qassim, MENA distribution",
      "Swiss Lab: 8 labs + 12 collection centers planned across 8 cities",
      "Hakeem Care: Telemedicine platform integrated with medical centers"
    ],
    stats: [
      { value: "35+", label: "DOCTORS", sublabel: "Medical Centers" },
      { value: "24", label: "DAILY SURGERIES", sublabel: "MRC Cure" },
      { value: "3,000+", label: "PATIENTS SERVED", sublabel: "MRC Cure" },
      { value: "8 LABS + 12", label: "CENTERS", sublabel: "Planned Swiss Lab" }
    ],
    initiatives: [
      "Ministry of Health (MOH) healthcare accessibility objectives",
      "Pharmaceutical localization and supply chain resilience",
      "Healthcare digitization through telemedicine"
    ]
  }
];

const summaryStats = [
  { value: "6 SECTORS", label: "DIRECTLY SUPPORTING", sublabel: "Economic Diversification" },
  { value: "10+ MAJOR", label: "PROJECTS", sublabel: "Under Construction/Operation" },
  { value: "3,500+", label: "EMPLOYEES", sublabel: "(ACGC alone) + Growing" },
  { value: "5 FORTUNE 500", label: "PARTNERSHIPS", sublabel: "Established" }
];

export default function Vision2030Partnership() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="relative min-h-[70vh] flex items-center overflow-hidden">
          <div className="absolute inset-0">
            <img
              src={heroImage}
              alt="Vision 2030 Partnership"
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
                <Target className="w-4 h-4" />
                Vision 2030 Partnership
              </span>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight mb-6">
                Partners in{" "}
                <span className="text-accent-light">National Transformation</span>
              </h1>
              <p className="text-lg md:text-xl text-primary-foreground/80 max-w-2xl leading-relaxed">
                Since 2015, Asyad has strategically aligned its portfolio to support Saudi Arabia's Vision 2030 objectives. 
                Our investments are not incidental to the Kingdom's transformation—they are instrumental.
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
                From PPP infrastructure to aviation capacity expansion to healthcare accessibility, Asyad's operations 
                directly advance the pillars of economic diversification, private sector activation, and quality of life enhancement. 
                Our commitment to Vision 2030 is not rhetorical. It is operational.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Sector Tabs */}
        <section className="section-padding">
          <div className="container-elegant">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
                Vision 2030 Alignment by Sector
              </h2>
            </motion.div>

            <Tabs defaultValue="infrastructure" className="w-full">
              <TabsList className="flex flex-wrap justify-center gap-2 mb-8 bg-transparent h-auto">
                {sectors.map((sector) => (
                  <TabsTrigger
                    key={sector.id}
                    value={sector.id}
                    className="data-[state=active]:bg-accent data-[state=active]:text-accent-foreground px-4 py-2 rounded-lg border border-border"
                  >
                    <sector.icon className="w-4 h-4 mr-2" />
                    <span className="hidden sm:inline">{sector.title.split(' ')[0]}</span>
                    <span className="sm:hidden">{sector.title.split(' ')[0].slice(0, 4)}</span>
                  </TabsTrigger>
                ))}
              </TabsList>

              {sectors.map((sector) => (
                <TabsContent key={sector.id} value={sector.id}>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-card rounded-2xl p-8 shadow-card"
                  >
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center">
                        <sector.icon className="w-7 h-7 text-accent" />
                      </div>
                      <div>
                        <h3 className="font-display text-2xl font-bold text-foreground">
                          {sector.title}
                        </h3>
                        <p className="text-accent text-sm font-medium">{sector.pillar}</p>
                      </div>
                    </div>

                    <p className="text-muted-foreground mb-6 leading-relaxed">
                      {sector.description}
                    </p>

                    <div className="grid lg:grid-cols-2 gap-8 mb-8">
                      <div>
                        <h4 className="font-display font-bold text-foreground mb-4">
                          Asyad's Contribution
                        </h4>
                        <ul className="space-y-3">
                          {sector.contributions.map((item, i) => (
                            <li key={i} className="flex items-start gap-2 text-muted-foreground">
                              <CheckCircle className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="font-display font-bold text-foreground mb-4">
                          Strategic Initiatives Supported
                        </h4>
                        <ul className="space-y-3">
                          {sector.initiatives.map((item, i) => (
                            <li key={i} className="flex items-start gap-2 text-muted-foreground">
                              <ArrowRight className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6 border-t border-border">
                      {sector.stats.map((stat, i) => (
                        <div key={i} className="text-center">
                          <div className="font-display text-xl md:text-2xl font-bold text-accent">
                            {stat.value}
                          </div>
                          <div className="text-xs font-semibold text-foreground uppercase tracking-wider">
                            {stat.label}
                          </div>
                          <div className="text-xs text-muted-foreground mt-0.5">
                            {stat.sublabel}
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </TabsContent>
              ))}
            </Tabs>
          </div>
        </section>

        {/* Cross-Sector Summary */}
        <section className="section-padding bg-primary">
          <div className="container-elegant">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
                Total Vision 2030 Contribution
              </h2>
              <p className="text-xl text-accent-light">
                SAR Billions Committed to Vision 2030-Aligned Projects (Since 2015)
              </p>
            </motion.div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {summaryStats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-primary-foreground/10 backdrop-blur rounded-xl p-6 text-center"
                >
                  <div className="font-display text-2xl md:text-3xl font-bold text-accent-light mb-1">
                    {stat.value}
                  </div>
                  <div className="text-xs font-semibold text-primary-foreground uppercase tracking-wider">
                    {stat.label}
                  </div>
                  <div className="text-xs text-primary-foreground/60 mt-1">{stat.sublabel}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* The Proof is Operational */}
        <section className="section-padding">
          <div className="container-elegant">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="max-w-4xl mx-auto"
            >
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-8 text-center">
                The Proof is Operational
              </h2>

              <p className="text-lg text-muted-foreground text-center mb-12">
                We are not merely participants in Saudi Arabia's transformation—we are builders of it.
              </p>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { sector: "Infrastructure", proof: "3,500+ professionals employed. ISO-certified operations. BOOT capability deployed." },
                  { sector: "PPP", proof: "SAR 2.75B+ delivered. Financial close achieved on all active projects. 10%+ IRR maintained." },
                  { sector: "Aviation", proof: "5 airports served. Hajj/Umrah catering capacity operational. Business aviation support expanded." },
                  { sector: "Energy & Tech", proof: "500 Shell stations planned. 20+ years IT services. Healthcare digitization platform launched." },
                  { sector: "Real Estate", proof: "785 hotel rooms operational (Makkah). 952 residential units (Sarah Village). Portfolio shifted to 90% yield-generating." },
                  { sector: "Healthcare", proof: "35+ doctors. 24 daily surgeries. 8 labs + 12 centers planned. MENA pharmaceutical distribution." }
                ].map((item, index) => (
                  <motion.div
                    key={item.sector}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-card rounded-xl p-6 shadow-card"
                  >
                    <h3 className="font-display text-lg font-bold text-accent mb-2">
                      {item.sector}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {item.proof}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Closing Statement */}
        <section className="section-padding bg-gradient-navy">
          <div className="container-elegant">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="max-w-4xl mx-auto text-center"
            >
              <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-6">
                Less Talk, More Delivery
              </h2>
              <p className="text-lg text-primary-foreground/80 leading-relaxed mb-8">
                Vision 2030 is not a branding exercise for Asyad. It is our operational mandate. When the Kingdom 
                announced its transformation agenda, we did not release press statements. We executed projects. 
                We formed partnerships. We built infrastructure. We operated facilities. This is what quiet institutional 
                confidence looks like.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  size="lg"
                  className="bg-accent hover:bg-accent-dark text-accent-foreground font-semibold px-8"
                  asChild
                >
                  <a href="/sectors">
                    Explore Our Sectors
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </a>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-primary-foreground/30 bg-primary-foreground text-foreground hover:bg-primary-foreground/90"
                >
                  Download Vision 2030 Impact Report
                </Button>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
