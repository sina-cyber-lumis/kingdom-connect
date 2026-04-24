import { motion } from "framer-motion";
import { Building, Plane, Wrench, FileText, CheckCircle, MapPin, Shield, Award, ArrowRight, Users, Clock, BadgeCheck, Network, Server, Lock, Phone, Stethoscope, ShieldCheck, Leaf, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import heroImage from "@/assets/sectors/infrastructure-hero.jpg";
import residentialCompoundImage from "@/assets/infrastructure/executive-residential-compound.jpg";
import industrialHangarImage from "@/assets/infrastructure/industrial-hangar.jpg";

const capabilities = [
  {
    icon: Plane,
    title: "Airport Terminals",
    description: "Construction of airport terminal facilities and aviation infrastructure"
  },
  {
    icon: Building,
    title: "Industrial Buildings",
    description: "Accommodation compounds, aircraft facilities, offices, warehouses, security gates, maintenance shops, plants"
  },
  {
    icon: Wrench,
    title: "Refurbishment",
    description: "Renovation and modernization of existing structures to extend lifecycle and improve performance"
  }
];

const facilityServices = {
  hard: [
    "Electrical systems and power distribution",
    "Mechanical systems and HVAC",
    "Communications and control systems",
    "Civil and architectural works",
    "Plumbing and water systems"
  ],
  soft: [
    "General cleaning and janitorial services",
    "Pest control and disinfection",
    "Landscaping and grounds maintenance",
    "Waste disposal and recycling management"
  ]
};

const stats = [
  { value: "3,500+", label: "PROFESSIONALS", sublabel: "Workforce" },
  { value: "ISO 9001-2015", label: "QUALITY MGMT", sublabel: "Certified" },
  { value: "ISO 45001-2018", label: "HEALTH & SAFETY", sublabel: "Certified" },
  { value: "4 OFFICES", label: "Al Khobar, Riyadh", sublabel: "Jeddah, Dhahran" }
];

const fciLocations = ["Riyadh", "Jeddah", "Makkah", "Medina"];

const deliverables = [
  {
    icon: Building,
    title: "CONSTRUCTION",
    items: ["Airport terminals", "Industrial facilities", "Residential compounds", "Commercial buildings", "Special-purpose infrastructure"]
  },
  {
    icon: Wrench,
    title: "FM",
    items: ["Hard services (electrical, mechanical, HVAC, civil works)", "Soft services (cleaning, pest control, landscaping, waste)"]
  },
  {
    icon: FileText,
    title: "BOOT PROJECTS",
    items: ["Finance, design, construct, own, and operate infrastructure in partnership with public sector"]
  }
];

const visionInitiatives = [
  "National Infrastructure Development Program",
  "Public Investment Fund (PIF) infrastructure requirements",
  "National Center for Privatization and PPP (NCP) project pipeline",
  "Saudization and workforce development objectives",
  "Private sector participation in infrastructure delivery"
];

const sncGeneralSolutions = [
  {
    icon: Network,
    title: "NETWORKING SOLUTIONS",
    items: ["Network design and architecture", "LAN/WAN deployment", "Wireless solutions", "SD-WAN and cloud connectivity"]
  },
  {
    icon: Server,
    title: "SYSTEMS & DATA CENTERS",
    items: ["Data center design and deployment", "Server infrastructure", "Storage systems", "Virtualization", "Disaster recovery"]
  },
  {
    icon: Lock,
    title: "CYBERSECURITY",
    items: ["Security assessment", "Threat detection", "Firewall and IDS/IPS", "Security operations center (SOC)", "Incident response"]
  }
];

const sncCommSolutions = [
  {
    icon: Phone,
    title: "IP COMMUNICATIONS",
    items: ["Voice over IP (VoIP) systems", "Unified communications", "Video conferencing", "Contact center solutions"]
  },
  {
    icon: BarChart3,
    title: "CONSULTANCY & SOLUTION DESIGN",
    items: ["IT strategy and roadmap", "Architecture design", "Technology assessment", "Vendor selection"]
  }
];

export default function Infrastructure() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={heroImage} 
            alt="Infrastructure and Facility Management"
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
            Infrastructure & Facility Management
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
          >
            Building and Maintaining
            <br />Saudi Arabia's Infrastructure
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-primary-foreground/80 max-w-3xl mx-auto mb-8"
          >
            Four decades of construction excellence and facility management expertise.
          </motion.p>
          
          {/* Proof Anchors */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap justify-center gap-4 md:gap-8 text-sm"
          >
            {["3,500+ PROFESSIONALS", "40+ YEARS OPERATIONS", "ISO 9001 & 45001 & 14001 CERTIFIED", "TECHNOLOGY INFRASTRUCTURE"].map((item) => (
              <span key={item} className="px-4 py-2 bg-primary-foreground/10 rounded-full backdrop-blur-sm">
                {item}
              </span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Overview Section */}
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
              Asyad's infrastructure division delivers end-to-end construction and facility management services across Saudi Arabia. From airport terminals, military airbases and industrial facilities to residential compounds and commercial buildings, we handle every phase of the project lifecycle—concept development, design, engineering, construction, systems integration, operations, and maintenance.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-secondary/50 rounded-2xl p-8 mb-8"
            >
              <h3 className="font-display text-xl font-bold text-foreground mb-4">Our Competitive Advantage</h3>
              <p className="text-muted-foreground mb-4">
                We don't just build—we operate. Our BOOT (Build-Own-Operate-Transfer) capabilities enable us to finance, construct, and manage complex infrastructure projects in partnership with government and corporate clients. This operational depth gives us credibility on Saudi Arabia's most demanding projects.
              </p>
              <p className="text-muted-foreground mb-4">
                Many contractors deliver projects and walk away. <span className="text-foreground font-semibold">Asyad stays.</span> This end-to-end capability sets us apart in the region and positions us as a strategic enabler for Saudi Arabia's most critical developments.
              </p>
              <p className="text-muted-foreground">
                Unlike conventional contractors who disengage after handover, Asyad remains fully invested throughout the asset lifecycle. We maintain what we build. We operate what we maintain. This long-term commitment differentiates us from short-term contractors and aligns with Vision 2030's emphasis on sustainable infrastructure.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <h3 className="font-display text-xl font-bold text-foreground mb-4">Market Context</h3>
              <p className="text-muted-foreground mb-4">
                Saudi Arabia's Vision 2030 agenda includes 200+ PPP infrastructure projects valued at over SAR 50 billion, spanning airports, military and airbase facilities, utilities, transport, and social infrastructure. With more than 40 years of operational history and mature ISO-certified management systems, Asyad is positioned to support its growth and participate in this infrastructure expansion across construction, Integrated Facilities Management, and BOOT structures, enabling us to serve as a long-term partner for national infrastructure development.
              </p>
              <div className="space-y-2">
                <p className="text-foreground font-semibold">Key opportunity areas:</p>
                {[
                  "Airport terminals and aviation infrastructure",
                  "Industrial facilities and residential compounds",
                  "Government and corporate buildings",
                  "Special-purpose infrastructure (military and airbase facilities, security gates, maintenance shops, warehouses)",
                  "Long-term FM contracts for critical facilities"
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3 text-muted-foreground">
                    <CheckCircle className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Portfolio Companies */}
      <section className="py-12 lg:py-16 bg-secondary/30">
        <div className="container-elegant">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-accent font-semibold tracking-wider uppercase text-sm">Our Companies</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-4">
              Portfolio Companies
            </h2>
          </motion.div>

          {/* ACGC */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-card rounded-2xl shadow-card overflow-hidden mb-12"
          >
            <div className="bg-accent p-8 text-black">
              <h3 className="font-display text-2xl md:text-3xl font-bold mb-2">
                Arabian Castles for General Contracting (ACGC)
              </h3>
              <p className="text-black/80">
                Premier construction and, facilities management operations, and maintenance contractor in Saudi Arabia with over 40 years of experience. Headquartered in Al Khobar with operational offices in Riyadh, Jeddah, and Dhahran.
              </p>
            </div>
            
            <div className="p-8">
              <h4 className="font-display text-xl font-bold text-foreground mb-6">Construction Services</h4>
              <div className="grid md:grid-cols-3 gap-6 mb-8">
                {capabilities.map((cap, index) => (
                  <div key={index} className="bg-secondary/50 rounded-xl p-6">
                    <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mb-4">
                      <cap.icon className="w-6 h-6 text-accent" />
                    </div>
                    <h5 className="font-semibold text-foreground mb-2">{cap.title}</h5>
                    <p className="text-sm text-muted-foreground">{cap.description}</p>
                  </div>
                ))}
              </div>

              <h4 className="font-display text-xl font-bold text-foreground mb-6">Facility Management & Operations</h4>
              <div className="grid md:grid-cols-2 gap-8 mb-8">
                <div>
                  <h5 className="font-display text-lg font-bold text-foreground mb-4">Hard Services</h5>
                  <div className="space-y-2">
                    {facilityServices.hard.map((item, i) => (
                      <div key={i} className="flex items-center gap-2 text-muted-foreground">
                        <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h5 className="font-display text-lg font-bold text-foreground mb-4">Soft Services</h5>
                  <div className="space-y-2">
                    {facilityServices.soft.map((item, i) => (
                      <div key={i} className="flex items-center gap-2 text-muted-foreground">
                        <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="bg-primary/5 rounded-xl p-6 mb-8">
                <h4 className="font-display text-lg font-bold text-foreground mb-3">BOOT Project Capability</h4>
                <p className="text-muted-foreground">
                  ACGC provides the expertise required to finance, design, construct, own, and operate complex infrastructure ventures in partnership with the public sector. Our portfolios include multiple Aramco residential compound projects and airport infrastructure concessions.
                </p>
              </div>

              <h4 className="font-display text-lg font-bold text-foreground mb-4">Scale & Certifications</h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center p-4 bg-secondary/50 rounded-xl">
                    <div className="font-display text-xl font-bold text-accent">{stat.value}</div>
                    <div className="text-xs text-muted-foreground uppercase tracking-wider">{stat.label}</div>
                    <div className="text-xs text-muted-foreground">{stat.sublabel}</div>
                  </div>
                ))}
              </div>
              <div className="space-y-2 mb-8">
                {[
                  "ISO 14001:2015: Environmental Management System",
                  "Cyber Security Compliance",
                  "MOMRA Classification A – C&R and O&M",
                  "Saudi Contractors Authority Membership"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-muted-foreground text-sm">
                    <CheckCircle className="w-4 h-4 text-accent shrink-0" />
                    {item}
                  </div>
                ))}
              </div>

              <div className="bg-secondary/50 rounded-xl p-6">
                <h4 className="font-display text-lg font-bold text-foreground mb-3">Track Record</h4>
                <p className="text-muted-foreground">
                  With over 40 years delivering Construction & Refurbishment and Facilities Management and infrastructure projects for government entities, BAE Systems, Royal Saudi Air Force, Royal Saudi Navy, Saudi Aramco, GACA, and private sector clients across the Kingdom.
                </p>
              </div>
            </div>
          </motion.div>

          {/* FCI */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-card rounded-2xl shadow-card overflow-hidden mb-12"
          >
            <div className="bg-accent p-8 text-black">
              <h3 className="font-display text-2xl md:text-3xl font-bold mb-2">
                Four Corners International (FCI)
              </h3>
              <p className="text-black/80">
                Turnkey structural, architectural, and electro-mechanical construction contractor operating since 1987.
              </p>
            </div>
            
            <div className="p-8">
              <div className="grid md:grid-cols-2 gap-8 mb-8">
                <div>
                  <h4 className="font-display text-lg font-bold text-foreground mb-4">Turnkey Construction</h4>
                  <div className="space-y-2">
                    {["Structural engineering and construction", "Architectural design-build services", "Electro-mechanical systems installation", "Project management and delivery"].map((item, i) => (
                      <div key={i} className="flex items-center gap-2 text-muted-foreground">
                        <CheckCircle className="w-4 h-4 text-accent" />
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="font-display text-lg font-bold text-foreground mb-4">Sector Experience</h4>
                  <div className="space-y-2">
                    {["Industrial facilities", "Commercial buildings", "Residential developments", "Hospitality projects", "Medical projects"].map((item, i) => (
                      <div key={i} className="flex items-center gap-2 text-muted-foreground">
                        <CheckCircle className="w-4 h-4 text-accent" />
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="bg-accent/10 rounded-xl p-6 mb-8">
                <div className="flex items-start gap-4">
                  <Award className="w-8 h-8 text-accent shrink-0" />
                  <div>
                    <h4 className="font-display text-lg font-bold text-foreground mb-2">Class "1" Contractor Classification</h4>
                    <p className="text-muted-foreground mb-3">
                      FCI holds the highest contractor classification in Saudi Arabia, providing access to both private and public sector bids. This classification reflects financial capacity, technical capability, and track record.
                    </p>
                    <p className="text-muted-foreground">
                      <span className="font-semibold text-foreground">Local Market Expertise:</span> Strong knowledge of Saudi market dynamics, regulations, and employment practices. FCI works with leading local companies and recruitment agencies to source professional and skilled Saudi and foreign national workforces.
                    </p>
                  </div>
                </div>
              </div>

              <h4 className="font-display text-lg font-bold text-foreground mb-4">Geographic Footprint</h4>
              <div className="flex flex-wrap gap-3">
                {fciLocations.map((loc, i) => (
                  <div key={i} className="flex items-center gap-2 px-4 py-2 bg-secondary rounded-full">
                    <MapPin className="w-4 h-4 text-accent" />
                    <span className="text-foreground">{loc}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* SNC */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-card rounded-2xl shadow-card overflow-hidden"
          >
            <div className="bg-accent p-8 text-black">
              <h3 className="font-display text-2xl md:text-3xl font-bold mb-2">
                Systems Networks Company (SNC)
              </h3>
              <p className="text-black/80">
                Established: 2000 | Product-independent systems integrator serving government, defense, healthcare, and enterprise sectors with 20+ years continuous operations.
              </p>
            </div>
            
            <div className="p-8">
              <div className="bg-secondary/50 rounded-xl p-6 mb-8">
                <h4 className="font-display text-lg font-bold text-foreground mb-3">About SNC</h4>
                <p className="text-muted-foreground mb-4">
                  Systems Networks Company is Asyad's technology infrastructure arm, providing comprehensive IT solutions that support facility operations, healthcare delivery, and business systems across the portfolio. With 20+ years of experience, SNC bridges infrastructure and technology—delivering networking, cybersecurity, data centers, and integrated systems for smart facilities and operational excellence.
                </p>
                <p className="text-muted-foreground">
                  <span className="font-semibold text-foreground">Strategic Role:</span> SNC enables Asyad's infrastructure and healthcare sectors to operate with modern technology platforms. From hospital IT systems to building automation, SNC ensures facilities are digitally enabled and operationally efficient.
                </p>
              </div>

              <h4 className="font-display text-xl font-bold text-foreground mb-6">General Solutions</h4>
              <div className="grid md:grid-cols-3 gap-6 mb-8">
                {sncGeneralSolutions.map((sol, index) => (
                  <div key={index} className="bg-secondary/50 rounded-xl p-6">
                    <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mb-4">
                      <sol.icon className="w-6 h-6 text-accent" />
                    </div>
                    <h5 className="font-semibold text-foreground mb-3">{sol.title}</h5>
                    <div className="space-y-1.5">
                      {sol.items.map((item, i) => (
                        <div key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0" />
                          {item}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-8">
                {sncCommSolutions.map((sol, index) => (
                  <div key={index} className="bg-secondary/50 rounded-xl p-6">
                    <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mb-4">
                      <sol.icon className="w-6 h-6 text-accent" />
                    </div>
                    <h5 className="font-semibold text-foreground mb-3">{sol.title}</h5>
                    <div className="space-y-1.5">
                      {sol.items.map((item, i) => (
                        <div key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0" />
                          {item}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Healthcare IT */}
              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div className="bg-primary/5 rounded-xl p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Stethoscope className="w-6 h-6 text-accent" />
                    <h4 className="font-display text-lg font-bold text-foreground">Healthcare-Specific Solutions</h4>
                  </div>
                  <div className="space-y-2">
                    {[
                      "Disease registry systems",
                      "HIS (Hospital Information Systems) device integration",
                      "Digital pathology platforms",
                      "Infection control systems",
                      "Telemedicine infrastructure"
                    ].map((item, i) => (
                      <div key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0" />
                        {item}
                      </div>
                    ))}
                    <p className="text-sm text-muted-foreground mt-3 pt-3 border-t border-border">
                      <span className="font-semibold text-foreground">Integration with Asyad Healthcare:</span> SNC provides IT infrastructure for EMC (European Medical Center) and Swiss Lab diagnostic systems.
                    </p>
                  </div>
                </div>

                <div className="bg-primary/5 rounded-xl p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <ShieldCheck className="w-6 h-6 text-accent" />
                    <h4 className="font-display text-lg font-bold text-foreground">Defense-Specific Solutions</h4>
                  </div>
                  <div className="space-y-2">
                    {[
                      "CONOPS (Concept of Operations) development",
                      "Consultancy services for defense systems",
                      "C4I/C2 solutions (Command, Control, Communications, Computers, Intelligence)",
                      "Electronic warfare systems integration",
                      "Radars and navigation equipment installation support",
                      "Simulator implementation support",
                      "Mission planning systems"
                    ].map((item, i) => (
                      <div key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0" />
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Service Model & Competitive Advantage */}
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-secondary/50 rounded-xl p-6">
                  <h4 className="font-display text-lg font-bold text-foreground mb-3">Service Model</h4>
                  <p className="text-sm text-muted-foreground mb-3">Three Inter-Related Areas:</p>
                  <div className="space-y-2">
                    {[
                      "Service: Ongoing support, maintenance, managed services",
                      "Cloud: Cloud infrastructure, migration, hybrid solutions",
                      "SSL: Security protocols, encryption, secure communications"
                    ].map((item, i) => (
                      <div key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="bg-secondary/50 rounded-xl p-6">
                  <h4 className="font-display text-lg font-bold text-foreground mb-3">Competitive Advantage</h4>
                  <p className="text-sm text-muted-foreground mb-3"><span className="font-semibold text-foreground">Product-Independent Approach:</span> SNC is not locked into specific vendors—we select best-of-breed solutions for each client requirement.</p>
                  <div className="space-y-2">
                    {[
                      "No vendor bias or lock-in",
                      "Objective technology recommendations",
                      "Multi-vendor integration capability",
                      "20+ years serving Saudi government and defense entities"
                    ].map((item, i) => (
                      <div key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Track Record & Key Projects */}
      <section className="py-12 lg:py-16 bg-background">
        <div className="container-elegant">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-accent font-semibold tracking-wider uppercase text-sm">Project Experience</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-4">
              Track Record & Key Projects
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Airport Infrastructure */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-card rounded-2xl p-8 shadow-card"
            >
              <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center mb-6">
                <Plane className="w-7 h-7 text-accent" />
              </div>
              <h3 className="font-display text-xl font-bold text-foreground mb-4">Airport Infrastructure</h3>
              <p className="text-sm text-muted-foreground mb-4 font-semibold">GACA Airport Terminal Projects</p>
              <div className="space-y-2">
                {[
                  "Demolition works",
                  "Construction and refurbishment of terminal facilities",
                  "Systems integration for aviation infrastructure",
                  "Ongoing operations and maintenance contracts",
                  "Passenger terminal buildings",
                  "Aviation support facilities",
                  "Ground support equipment buildings",
                  "Control tower infrastructure"
                ].map((item, i) => (
                  <div key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Aramco Compounds */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-card rounded-2xl p-8 shadow-card"
            >
              <img
                src={residentialCompoundImage}
                alt="Aramco residential compound aerial view"
                className="w-full h-48 object-cover rounded-xl mb-6"
                loading="lazy"
              />
              <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center mb-6">
                <Building className="w-7 h-7 text-accent" />
              </div>
              <h3 className="font-display text-xl font-bold text-foreground mb-4">Aramco Residential Compounds</h3>
              <p className="text-sm text-muted-foreground mb-4 font-semibold">Employee Housing Compounds (BOOT Structure)</p>
              <div className="space-y-2 mb-4">
                {[
                  "Construction of large-scale residential compounds for Saudi Aramco workforce",
                  "Full site development: grading, paving, utilities, landscaping",
                  "Recreational and community center facilities",
                  "Long-term facilities management O&M services"
                ].map((item, i) => (
                  <div key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
              <div className="bg-secondary/50 rounded-lg p-4">
                <p className="text-sm font-semibold text-foreground mb-2">Scale:</p>
                <div className="space-y-1 text-sm text-muted-foreground">
                  <p>• 1,700+ units delivered (East-West Pipeline project)</p>
                  <p>• 1,330+ units under construction (Haradh expansion)</p>
                  <p>• 500+ units in pipeline (Abu Ali project)</p>
                </div>
              </div>
            </motion.div>

            {/* Industrial & Commercial */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-card rounded-2xl p-8 shadow-card"
            >
              <img
                src={industrialHangarImage}
                alt="Industrial hangar facility interior"
                className="w-full h-48 object-cover rounded-xl mb-6"
                loading="lazy"
              />
              <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center mb-6">
                <Wrench className="w-7 h-7 text-accent" />
              </div>
              <h3 className="font-display text-xl font-bold text-foreground mb-4">Industrial & Commercial Facilities</h3>
              <p className="text-sm text-muted-foreground mb-4 font-semibold">Delivered Projects:</p>
              <div className="space-y-2 mb-4">
                {[
                  "Warehouses and distribution centers",
                  "Corporate office buildings",
                  "Maintenance shops and technical facilities",
                  "Security gates and access control buildings",
                  "Industrial plants and processing facilities"
                ].map((item, i) => (
                  <div key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
              <div className="bg-secondary/50 rounded-lg p-4">
                <p className="text-sm font-semibold text-foreground mb-2">Client Base:</p>
                <div className="space-y-1 text-sm text-muted-foreground">
                  <p>• Saudi Aramco</p>
                  <p>• Government ministries and agencies</p>
                  <p>• Private sector industrial companies</p>
                  <p>• International corporations operating in Saudi Arabia</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Operational Excellence */}
      <section className="py-12 lg:py-16 bg-secondary/30">
        <div className="container-elegant">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-accent font-semibold tracking-wider uppercase text-sm">Standards</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-4">
              Operational Excellence
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 mb-8">
            {/* Quality Management */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-card rounded-2xl p-8 shadow-card"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center">
                  <BadgeCheck className="w-7 h-7 text-accent" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-foreground">Quality Management</h3>
                  <p className="text-accent font-semibold">ISO 9001-2015 Certification</p>
                </div>
              </div>
              <ul className="space-y-3">
                {[
                  "Consistent quality delivery and reliable project execution",
                  "Customer satisfaction, supported by structured feedback and continuous monitoring",
                  "Continuous improvement processes and reduced operational risks",
                  "Documented policies, procedures and standards"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-muted-foreground">
                    <CheckCircle className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Health & Safety */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-card rounded-2xl p-8 shadow-card"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center">
                  <Shield className="w-7 h-7 text-accent" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-foreground">Occupational Health & Safety</h3>
                  <p className="text-accent font-semibold">ISO 45001-2018 Certification</p>
                </div>
              </div>
              <ul className="space-y-3">
                {[
                  "Zero-harm safety culture prioritizing accident prevention",
                  "Systematic hazard identification and risk assessment",
                  "Incident reporting, investigation, root cause analysis and corrective action",
                  "HSE consultation and participation",
                  "Emergency preparedness and response",
                  "Employee training, competency development, and safety awareness campaigns",
                  "Proactive HSE compliance monitoring aligned with Saudi regulations and global best practices"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-muted-foreground">
                    <CheckCircle className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="bg-secondary/50 rounded-lg p-4 mt-6">
                <p className="text-sm font-semibold text-foreground mb-2">Safety Track Record:</p>
                <div className="space-y-1 text-sm text-muted-foreground">
                  <p>• 40+ years of operations without major safety incidents</p>
                  <p>• Continuous safety performance monitoring</p>
                  <p>• Regular internal and external safety audits and inspections</p>
                  <p>• Comprehensive employee safety training programs</p>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Environmental Management */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-card rounded-2xl p-8 shadow-card"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center">
                  <Leaf className="w-7 h-7 text-accent" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-foreground">Environmental Management</h3>
                  <p className="text-accent font-semibold">ISO 14001-2015 Certification</p>
                </div>
              </div>
              <ul className="space-y-3">
                {[
                  "Systematic environmental impact identification and mitigation",
                  "Waste management and resource-efficiency programs",
                  "Energy, water, and emissions monitoring to support sustainable operations",
                  "Alignment with Vision 2030's environmental sustainability goals"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-muted-foreground">
                    <CheckCircle className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Local Content */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-card rounded-2xl p-8 shadow-card"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center">
                  <BarChart3 className="w-7 h-7 text-accent" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-foreground">Local Content</h3>
                  <p className="text-accent font-semibold">Score of 52%</p>
                </div>
              </div>
              <p className="text-muted-foreground mb-4">
                Actively contributes to the Kingdom's localization agenda and workforce development. Our current local content performance and frameworks include:
              </p>
              <ul className="space-y-3">
                {[
                  "Score of 52% signifies retention of value creation inside the Kingdom",
                  "Goods & Services (Local Procurement)",
                  "Compensation (Workforce)",
                  "Assets / Depreciation",
                  "Capacity Building – Research & development and Supplier Development"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-muted-foreground">
                    <CheckCircle className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Vision 2030 Alignment */}
      <section className="py-12 lg:py-16 bg-background">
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
            <p className="text-lg text-muted-foreground mt-4 max-w-2xl mx-auto">
              Infrastructure Development | Economic Diversification
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto space-y-6 mb-8"
          >
            <div className="bg-secondary/50 rounded-xl p-6">
              <h4 className="font-display text-lg font-bold text-foreground mb-3">Construction of Critical Infrastructure</h4>
              <p className="text-muted-foreground mb-4">Through ACGC and FCI, Asyad delivers infrastructure that supports Vision 2030 objectives:</p>
              <div className="space-y-2">
                {[
                  "Airport terminals enabling tourism and Hajj/Umrah capacity expansion",
                  "Industrial facilities supporting manufacturing and economic diversification",
                  "Residential compounds improving quality of life for Saudi workforce",
                  "Government buildings advancing public sector efficiency",
                  "Military, airbase and naval base facilities for highly secure, mission critical infrastructure supporting operational readiness and strategic capabilities of the Kingdom's defense and security institutions"
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-2 text-muted-foreground text-sm">
                    <CheckCircle className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-card rounded-2xl p-8 shadow-card">
              <div className="flex items-center gap-4 mb-6">
                <Users className="w-10 h-10 text-accent" />
                <h3 className="font-display text-xl font-bold text-foreground">Employment & Skill Development</h3>
              </div>
              <div className="bg-primary/5 rounded-xl p-6">
                <p className="text-lg font-semibold text-foreground mb-2">3,500+ PROFESSIONALS EMPLOYED (ACGC)</p>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Saudization programs and workforce localization initiatives</li>
                  <li>• Technical training and professional development</li>
                  <li>• Mandatory diversity standards monitored by group HR</li>
                </ul>
              </div>
            </div>

            <div className="bg-secondary/50 rounded-xl p-6">
              <h4 className="font-display text-lg font-bold text-foreground mb-3">Private Capital Participation</h4>
              <div className="space-y-2">
                {[
                  "BOOT capability enabling government infrastructure priorities without full public financing",
                  "PPP project execution advancing National Center for Privatization objectives",
                  "Long-term O&M contracts ensuring sustainable asset performance"
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-2 text-muted-foreground text-sm">
                    <CheckCircle className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-secondary/50 rounded-xl p-6">
              <h4 className="font-display text-lg font-bold text-foreground mb-3">International Best Practices</h4>
              <div className="space-y-2">
                {[
                  "ISO standards certifications ensuring quality, occupational health & safety, and environmental standards",
                  "Technology adoption in project delivery and facility management",
                  "Environmental compliance and sustainability initiatives",
                  "Environmental, Social, and Governance (ESG) responsibility into the full lifecycle of the project"
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-2 text-muted-foreground text-sm">
                    <CheckCircle className="w-4 h-4 text-accent shrink-0 mt-0.5" />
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
            transition={{ delay: 0.1 }}
            className="bg-card rounded-2xl p-8 shadow-card max-w-4xl mx-auto"
          >
            <h3 className="font-display text-xl font-bold text-foreground mb-6">Strategic Initiatives Supported</h3>
            <div className="grid md:grid-cols-2 gap-4">
              {visionInitiatives.map((initiative, i) => (
                <div key={i} className="flex items-center gap-3 p-4 bg-secondary/50 rounded-xl">
                  <CheckCircle className="w-5 h-5 text-accent shrink-0" />
                  <span className="text-foreground">{initiative}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Capabilities Summary */}
      <section className="py-12 lg:py-16 bg-secondary/30">
        <div className="container-elegant">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-accent font-semibold tracking-wider uppercase text-sm">What We Offer</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-4">
              Capabilities Summary
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {deliverables.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card rounded-2xl p-8 shadow-card"
              >
                <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center mb-6">
                  <item.icon className="w-7 h-7 text-accent" />
                </div>
                <h3 className="font-display text-xl font-bold text-foreground mb-4">{item.title}</h3>
                <ul className="space-y-2">
                  {item.items.map((subitem, i) => (
                    <li key={i} className="text-muted-foreground text-sm flex items-start gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                      {subitem}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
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
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-6">
              Ready to Discuss Infrastructure Opportunities?
            </h2>
            <p className="text-xl text-primary-foreground/80 max-w-3xl mx-auto mb-8">
              Whether you're a government entity seeking a reliable contractor, a corporate client requiring long-term FM services, or an international partner exploring Saudi market entry, Asyad brings 40+ years of operational discipline and ISO-certified excellence.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
                Discuss Infrastructure Opportunities
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-primary-foreground/30 bg-primary-foreground text-foreground hover:bg-primary-foreground/90"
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
