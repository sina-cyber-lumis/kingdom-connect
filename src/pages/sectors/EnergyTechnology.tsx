import { motion } from "framer-motion";
import { ArrowRight, Zap, Fuel, Shield, Building, Settings, Wrench, MapPin, ShoppingCart, Coffee, TrendingUp, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import heroImage from "@/assets/sectors/energy-tech-hero.jpg";
import shellStationImage from "@/assets/energy/shell-station.jpg";
import shellCafeImage from "@/assets/energy/shell-cafe.jpg";
import shellLogoImage from "@/assets/energy/shell-logo-photo.jpg";

const proofAnchors = [
  { value: "500", label: "Shell Stations", sublabel: "Planned Nationwide" },
  { value: "Shell", label: "Exclusive Licensee", sublabel: "Wafi Energy" },
  { value: "Power", label: "& Water Services", sublabel: "ATTS Operations" },
  { value: "4", label: "ATTS Branches", sublabel: "Kingdom-wide" },
];

const shellStandards = [
  { label: "Fuel Quality", desc: "Rigorous testing and quality control" },
  { label: "Safety Protocols", desc: "Fire safety, spill prevention, emergency response. Mandatory training for all staff and contractors. Incident reporting and learning systems. Audits and inspections to ensure compliance. Emergency response plans for potential crises." },
  { label: "Environmental Compliance", desc: "Emissions control, waste management, sustainability" },
  { label: "Customer Service", desc: "Training programs, service excellence metrics" },
  { label: "Brand Standards", desc: "Ensured through Retail on Brand tool covering MVI, Mobility Fuels, Global Mobility Standard Uniform, Shell SELECT Gen 5 Store & Shell Café, Brand Partner Alliances" },
];

const attsPowerServices = [
  "Inspection and overhaul of power plants",
  "Sale of OEM (Original Equipment Manufacturer) spare parts",
  "Generation issue solutions and troubleshooting",
  "Major and minor overhauls",
  "Life assessments and equipment evaluation",
  "Repair and refurbishment services"
];

const attsDieselServices = [
  "Diesel engine repair and maintenance",
  "Emergency response and troubleshooting",
  "Preventive maintenance programs",
  "Performance optimization"
];

const attsSpecialtyServices = [
  "Specialty chemicals for power generation",
  "Fuel additives and treatment solutions",
  "Water treatment for power and utility applications"
];

const attsClients = [
  "Industrial facilities",
  "Residential developments",
  "Vision 2030 mega-projects (NEOM, Red Sea Project, Qiddiya)",
  "Government infrastructure",
  "Private sector operations"
];

export default function EnergyTechnology() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={shellStationImage}
            alt="Energy Infrastructure"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-primary/60" />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-transparent to-transparent" />
        </div>

        <div className="relative z-10 container-elegant pt-32 pb-20">
          <div className="max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/20 text-accent-light text-sm font-medium mb-6">
                <Zap className="w-4 h-4" />
                Energy
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight mb-6"
            >
              Modernizing Saudi Arabia's{" "}
              <span className="text-accent-light">Energy Retail Infrastructure</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl text-primary-foreground/80 max-w-2xl mb-10 leading-relaxed"
            >
              500 Shell-branded fuel stations planned. Power and water infrastructure services. 
              Advancing the Kingdom's energy sector transformation.
            </motion.p>
          </div>

          {/* Proof Anchors */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-10 py-10 border-t border-primary-foreground/20"
          >
            {proofAnchors.map((anchor, index) => (
              <div key={index} className="text-center md:text-left">
                <div className="font-display text-2xl lg:text-3xl font-bold text-accent-light">
                  {anchor.value}
                </div>
                <div className="text-sm font-semibold text-primary-foreground uppercase tracking-wider mt-1">
                  {anchor.label}
                </div>
                <div className="text-xs text-primary-foreground/60 mt-1">
                  {anchor.sublabel}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Overview & Strategic Positioning */}
      <section className="py-12 lg:py-16 bg-background">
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
              Asyad's Energy sector spans fuel retail modernization, and power & water infrastructure services. 
              This portfolio reflects Vision 2030's dual focus: transforming traditional energy sectors while 
              accelerating the economy's development.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-accent/10 border border-accent/20 rounded-2xl p-8 mb-8"
            >
              <h3 className="font-display text-xl font-bold text-foreground mb-4">Our Competitive Advantage</h3>
              <p className="text-foreground font-semibold mb-3">
                We bring global brands and best practices to Saudi Arabia's energy markets.
              </p>
              <div className="flex items-start gap-2 mb-4">
                <CheckCircle2 className="w-5 h-5 text-accent mt-0.5 shrink-0" />
                <span className="text-muted-foreground">
                  <strong className="text-foreground">Shell</strong> chose Asyad as its exclusive fuel station licensee (500 stations planned)
                </span>
              </div>
              <p className="text-muted-foreground mb-3">
                <strong className="text-foreground">Why this matters:</strong> International energy leaders cannot replicate Asyad's combination of:
              </p>
              <div className="grid md:grid-cols-2 gap-3">
                {[
                  "47 years of Saudi market knowledge",
                  "Regulatory navigation capability (Ministry of Energy, CITC, MOH)",
                  "Workforce recruitment and Saudization compliance",
                  "Operational discipline meeting global brand standards"
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-2 text-muted-foreground">
                    <CheckCircle2 className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════ */}
      {/* WAFI ENERGY / SHELL */}
      {/* ═══════════════════════════════════════════════════════ */}
      <section className="py-12 lg:py-16 bg-secondary/30">
        <div className="container-elegant">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
              <Fuel className="w-4 h-4" />
              Energy Division
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
              Wafi Energy Company | Shell Licensee
            </h2>
          </motion.div>

          {/* Image Gallery */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-4 mb-12"
          >
            <img
              src={shellStationImage}
              alt="Shell-branded fuel station in Saudi Arabia"
              className="w-full h-56 object-cover rounded-xl shadow-card"
              loading="lazy"
            />
            <img
              src={shellCafeImage}
              alt="Shell Café convenience retail at fuel station"
              className="w-full h-56 object-cover rounded-xl shadow-card"
              loading="lazy"
            />
            <img
              src={shellLogoImage}
              alt="Shell brand emblem"
              className="w-full h-56 object-cover rounded-xl shadow-card"
              loading="lazy"
            />
          </motion.div>

          {/* Partnership Overview */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-card rounded-2xl shadow-card overflow-hidden mb-12"
          >
            <div className="bg-accent p-8">
              <h3 className="font-display text-2xl font-bold text-foreground mb-2">Partnership Overview</h3>
              <p className="text-foreground">Exclusive Licensing Agreement with Shell Brands International AG</p>
            </div>
            <div className="p-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h4 className="font-semibold text-foreground mb-4">Exclusive Licensing Agreement</h4>
                  <ul className="space-y-3 text-muted-foreground">
                    <li><strong className="text-foreground">Licensor:</strong> Shell Brands International AG</li>
                    <li><strong className="text-foreground">Licensee:</strong> Wafi Energy Company LLC (Asyad subsidiary)</li>
                    <li><strong className="text-foreground">Scope:</strong> Exclusive rights to represent Shell brand for fuel stations across Saudi Arabia</li>
                    <li><strong className="text-foreground">Target:</strong> 500 Shell-branded fuel stations</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-4">About Shell</h4>
                  <p className="text-muted-foreground mb-3">Global Energy Leader:</p>
                  <ul className="space-y-3 text-muted-foreground">
                    <li><strong className="text-foreground">Footprint:</strong> 44,000+ service stations globally across 99+ countries. 40,000+ Shell branded locations worldwide, 88,000 public charge points for EVs in 80+ markets</li>
                    <li><strong className="text-foreground">Scale:</strong> One of the world's largest energy companies</li>
                    <li><strong className="text-foreground">Diversification:</strong> Prominent player in LNG, renewable energy (wind, solar, hydrogen)</li>
                    <li><strong className="text-foreground">Brand Equity:</strong> Recognized globally for quality, innovation, operational excellence</li>
                  </ul>
                  <p className="text-muted-foreground mt-3">
                    <strong className="text-foreground">Why Shell chose Asyad:</strong> Local market mastery, retail infrastructure development capability, workforce recruitment, long-term commitment to building network
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Strategic Goals */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <h3 className="font-display text-2xl font-bold text-foreground mb-8">Wafi Strategic Goals</h3>
            <div className="grid md:grid-cols-3 gap-8">
              {/* 1. Network Expansion */}
              <div className="bg-card rounded-xl p-6 shadow-card">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                  <MapPin className="w-6 h-6 text-accent" />
                </div>
                <h4 className="font-display text-xl font-bold text-foreground mb-4">1. Network Expansion</h4>
                <p className="text-muted-foreground mb-4">
                  Establish network of ~500 Shell-branded fuel stations throughout Saudi Arabia
                </p>
                <p className="text-sm text-accent font-semibold uppercase tracking-wider mb-3">Phased Rollout:</p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li><strong className="text-foreground">Phase 1:</strong> Major urban centers (Riyadh, Jeddah, Dammam, Makkah, Medina)</li>
                  <li><strong className="text-foreground">Phase 2:</strong> Secondary cities and provincial capitals</li>
                  <li><strong className="text-foreground">Phase 3:</strong> Highway corridors and intercity routes</li>
                  <li><strong className="text-foreground">Phase 4:</strong> Rural and emerging areas</li>
                </ul>
                <p className="text-xs text-muted-foreground mt-3">Timeline: Multi-year phased deployment aligned with site acquisition and construction capacity</p>
              </div>

              {/* 2. Customer-Centric Services */}
              <div className="bg-card rounded-xl p-6 shadow-card">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                  <ShoppingCart className="w-6 h-6 text-accent" />
                </div>
                <h4 className="font-display text-xl font-bold text-foreground mb-4">2. Customer-Centric Services</h4>
                <p className="text-muted-foreground mb-4">
                  Position Shell gas stations as the preferred destination for motorists and passengers
                </p>
                <div className="space-y-4">
                  <div className="bg-secondary/50 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Fuel className="w-4 h-4 text-accent" />
                      <span className="font-semibold text-foreground text-sm">Fuel Retail</span>
                    </div>
                    <ul className="text-xs text-muted-foreground space-y-1">
                      <li>» Premium fuel grades</li>
                      <li>» Diesel and alternative fuels</li>
                      <li>» Loyalty programs</li>
                    </ul>
                  </div>
                  <div className="bg-secondary/50 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <ShoppingCart className="w-4 h-4 text-accent" />
                      <span className="font-semibold text-foreground text-sm">Convenience Retail</span>
                    </div>
                    <ul className="text-xs text-muted-foreground space-y-1">
                      <li>» Convenience store</li>
                      <li>» Snacks and provisions</li>
                      <li>» Automotive products</li>
                      <li>» Payment solutions</li>
                    </ul>
                  </div>
                  <div className="bg-secondary/50 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Coffee className="w-4 h-4 text-accent" />
                      <span className="font-semibold text-foreground text-sm">Food & Beverage</span>
                    </div>
                    <ul className="text-xs text-muted-foreground space-y-1">
                      <li>» Coffee and beverages</li>
                      <li>» Quick-service food</li>
                      <li>» Dining areas</li>
                    </ul>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground mt-3">Focus: Simplicity, value, and convenience to meet evolving consumer needs</p>
              </div>

              {/* 3. Market Leadership */}
              <div className="bg-card rounded-xl p-6 shadow-card">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                  <TrendingUp className="w-6 h-6 text-accent" />
                </div>
                <h4 className="font-display text-xl font-bold text-foreground mb-4">3. Market Leadership & Expertise</h4>
                <p className="text-muted-foreground mb-4">
                  Become the leading brand in Saudi Arabia's retail fuel sector
                </p>
                <p className="text-sm text-accent font-semibold uppercase tracking-wider mb-3">Differentiation:</p>
                <ul className="space-y-3 text-sm text-muted-foreground">
                  <li>
                    <strong className="text-foreground">Technological Innovation:</strong> Digital payment systems, mobile app integration, loyalty programs
                  </li>
                  <li>
                    <strong className="text-foreground">Operational Excellence:</strong> Shell global standards for fuel quality, safety, customer service
                  </li>
                  <li>
                    <strong className="text-foreground">Brand Recognition:</strong> Leveraging Shell's global brand equity in Saudi market
                  </li>
                  <li>
                    <strong className="text-foreground">Reliable Partnerships:</strong> Trust and consistency with stakeholders and customers
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>

          {/* Operational Standards */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-card rounded-2xl p-8 shadow-card"
          >
            <h3 className="font-display text-xl font-bold text-foreground mb-6">
              Operational Standards – Shell Global Standards Applied
            </h3>
            <div className="space-y-4">
              {shellStandards.map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-accent mt-0.5 shrink-0" />
                  <div>
                    <span className="text-foreground font-semibold">{item.label}:</span>{" "}
                    <span className="text-muted-foreground">{item.desc}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════ */}
      {/* ATTS */}
      {/* ═══════════════════════════════════════════════════════ */}
      <section className="py-12 lg:py-16 bg-background">
        <div className="container-elegant">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-accent font-semibold tracking-wider uppercase text-sm">Power & Water Infrastructure</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-4">
              Advanced Triad Turbine Services (ATTS)
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-card rounded-2xl shadow-card overflow-hidden"
          >
            <div className="bg-accent p-8">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h3 className="font-display text-2xl font-bold text-foreground mb-2">ATTS</h3>
                  <p className="text-foreground mb-1">Established: 2005 | Integrated Facilities Solutions for power and water treatment sectors</p>
                  <p className="text-foreground">Headquarters: Saudi Arabia | Operational Footprint: 4 strategically located branches</p>
                </div>
                <Building className="w-16 h-16 text-foreground" />
              </div>
            </div>

            <div className="p-8">
              {/* Core Services */}
              <h3 className="font-display text-xl font-bold text-foreground mb-6">Core Services</h3>
              <div className="grid md:grid-cols-3 gap-6 mb-8">
                <div className="bg-secondary/50 rounded-xl p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Building className="w-6 h-6 text-accent" />
                    <h5 className="font-semibold text-foreground">Power Plant Operations & Maintenance</h5>
                  </div>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    {attsPowerServices.map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-secondary/50 rounded-xl p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Settings className="w-6 h-6 text-accent" />
                    <h5 className="font-semibold text-foreground">Diesel Engine Services</h5>
                  </div>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    {attsDieselServices.map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-secondary/50 rounded-xl p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Wrench className="w-6 h-6 text-accent" />
                    <h5 className="font-semibold text-foreground">Specialty Services</h5>
                  </div>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    {attsSpecialtyServices.map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Strategic Positioning */}
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-primary/5 rounded-xl p-6">
                  <h4 className="font-display text-lg font-bold text-foreground mb-4">Supporting Critical Utilities</h4>
                  <p className="text-muted-foreground mb-3">ATTS provides services supporting utilities that power and sustain Saudi Arabia's:</p>
                  <ul className="space-y-2">
                    {attsClients.map((item, i) => (
                      <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-primary/5 rounded-xl p-6">
                  <h4 className="font-display text-lg font-bold text-foreground mb-4">Operational Footprint</h4>
                  <p className="text-muted-foreground mb-3">4 strategically located branches ensure:</p>
                  <ul className="space-y-2">
                    {[
                      "Localized expertise and rapid response",
                      "Regional coverage across the Kingdom",
                      "24/7 emergency service capability",
                      "Client proximity and relationship management"
                    ].map((item, i) => (
                      <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════ */}
      {/* VISION 2030 ALIGNMENT */}
      {/* ═══════════════════════════════════════════════════════ */}
      <section className="py-12 lg:py-16 bg-secondary/30">
        <div className="container-elegant">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-accent font-semibold tracking-wider uppercase text-sm">National Contribution</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-4">
              Vision 2030 Alignment
            </h2>
            <p className="text-lg text-muted-foreground mt-4">
              Pillar: Energy Sector Transformation | Quality of Life
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6 mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-card rounded-2xl p-6 shadow-card border-l-4 border-accent"
            >
              <h3 className="font-display text-lg font-bold text-foreground mb-3">500 Shell-Branded Stations Planned Nationwide</h3>
              <p className="text-muted-foreground">
                Elevating customer experience, operational standards, convenience retail sector growth. 
                Private sector participation in fuel retail. Employment and Saudization across station network.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-card rounded-2xl p-6 shadow-card border-l-4 border-accent"
            >
              <h3 className="font-display text-lg font-bold text-foreground mb-3">ATTS Power & Water Services (4 Branches)</h3>
              <p className="text-muted-foreground">
                Supporting utilities for Vision 2030 mega-projects. Infrastructure reliability enabling 
                industrial and residential growth.
              </p>
            </motion.div>
          </div>

          {/* Measurable Impact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <h3 className="font-display text-xl font-bold text-foreground text-center mb-8">Measurable Impact</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { value: "500", label: "Shell Stations", sublabel: "Planned" },
                { value: "4", label: "ATTS Branches", sublabel: "Power & Water" },
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-accent rounded-2xl p-6 text-center"
                >
                  <div className="font-display text-2xl md:text-3xl font-bold text-foreground">{stat.value}</div>
                  <div className="text-xs uppercase tracking-wider mt-1 text-foreground">{stat.label}</div>
                  <div className="text-xs text-foreground/80">{stat.sublabel}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Strategic Initiatives */}
          <div className="space-y-3">
            <h3 className="font-display text-xl font-bold text-foreground mb-4">Strategic Initiatives Supported</h3>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-accent mt-0.5 shrink-0" />
              <div>
                <span className="text-foreground font-semibold">National Transformation Program:</span>{" "}
                <span className="text-muted-foreground">Energy retail modernization and upgraded customer experience</span>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-accent mt-0.5 shrink-0" />
              <div>
                <span className="text-foreground font-semibold">Infrastructure Reliability:</span>{" "}
                <span className="text-muted-foreground">Power and water services supporting Vision 2030 mega-projects</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════ */}
      {/* CLOSING STATEMENT */}
      {/* ═══════════════════════════════════════════════════════ */}
      <section className="py-12 lg:py-16 bg-background">
        <div className="container-elegant">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
              Closing Statement
            </h2>
            <p className="text-lg text-muted-foreground mb-4 leading-relaxed">
              Asyad's Energy portfolio bridges Saudi Arabia's traditional strengths (energy infrastructure) 
              with its future ambitions.
            </p>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Whether deploying Shell's global brand across 500 fuel stations, Asyad is operationally engaged 
              in Vision 2030's most transformative sectors.
            </p>
            <p className="text-xl font-semibold text-foreground italic">
              We don't just talk about transformation. We build it.
            </p>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 lg:py-16 bg-black text-primary-foreground">
        <div className="container-elegant text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-8">
              Ready to Explore Energy Opportunities?
            </h2>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-accent text-foreground hover:bg-accent/90 font-semibold">
                Discuss Energy Opportunities
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-primary-foreground/30 bg-primary-foreground text-foreground hover:bg-primary-foreground/90 font-semibold"
              >
                Download Sector Overview
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
