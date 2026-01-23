import { motion } from "framer-motion";
import { Building, Plane, Wrench, FileText, CheckCircle, MapPin, Shield, Award, ArrowRight, Users, Clock, BadgeCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import heroImage from "@/assets/sectors/infrastructure-hero.jpg";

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

const fciLocations = ["Riyadh", "Jeddah", "Makkah", "Medina", "Qassim"];

const deliverables = [
  {
    icon: Building,
    title: "CONSTRUCTION",
    items: ["Airport terminals", "Industrial facilities", "Residential compounds", "Commercial buildings", "Special-purpose infrastructure"]
  },
  {
    icon: Wrench,
    title: "OPERATIONS & MAINTENANCE",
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
            {["3,500+ PROFESSIONALS", "ISO 9001-2015 & 45001-2018", "BOOT CAPABILITY", "40+ YEARS"].map((item) => (
              <span key={item} className="px-4 py-2 bg-primary-foreground/10 rounded-full backdrop-blur-sm">
                {item}
              </span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="section-padding bg-background">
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
              Asyad's infrastructure division delivers end-to-end construction and facility management services across Saudi Arabia. From airport terminals and industrial facilities to residential compounds and commercial buildings, we handle every phase of the project lifecycle—concept development, design, engineering, construction, systems integration, operations, and maintenance.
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
              <p className="text-muted-foreground">
                Many contractors deliver projects and walk away. <span className="text-foreground font-semibold">Asyad stays.</span> We maintain what we build. We operate what we maintain. This long-term commitment differentiates us from short-term contractors and aligns with Vision 2030's emphasis on sustainable infrastructure.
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
                Saudi Arabia's Vision 2030 agenda includes 200+ PPP infrastructure projects valued at over SAR 50 billion, spanning airports, utilities, transport, and social infrastructure. With 40+ years of operational history and ISO-certified processes, Asyad is positioned to participate in this infrastructure expansion.
              </p>
              <div className="space-y-2">
                <p className="text-foreground font-semibold">Key opportunity areas:</p>
                {["Airport terminals and aviation infrastructure", "Industrial facilities and accommodation compounds", "Government and corporate buildings", "Special-purpose infrastructure", "Long-term O&M contracts for critical facilities"].map((item, i) => (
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
      <section className="section-padding bg-secondary/30">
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
            <div className="bg-gradient-to-r from-blue-600 to-blue-800 p-8 text-white">
              <h3 className="font-display text-2xl md:text-3xl font-bold mb-2">
                Arabian Castles for General Contracting (ACGC)
              </h3>
              <p className="text-blue-100">
                Premier construction, operations, and maintenance contractor in Saudi Arabia with over 40 years of experience. Headquartered in Al Khobar with operational offices in Riyadh, Jeddah, and Dhahran.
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

              <div className="grid md:grid-cols-2 gap-8 mb-8">
                <div>
                  <h4 className="font-display text-lg font-bold text-foreground mb-4">Hard Services</h4>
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
                  <h4 className="font-display text-lg font-bold text-foreground mb-4">Soft Services</h4>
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
                  ACGC brings the expertise required to finance, design, construct, own, and operate complex infrastructure ventures in partnership with the public sector. This capability has been deployed on multiple Aramco residential compound projects and airport infrastructure concessions.
                </p>
              </div>

              <h4 className="font-display text-lg font-bold text-foreground mb-4">Scale & Certifications</h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center p-4 bg-secondary/50 rounded-xl">
                    <div className="font-display text-xl font-bold text-accent">{stat.value}</div>
                    <div className="text-xs text-muted-foreground uppercase tracking-wider">{stat.label}</div>
                    <div className="text-xs text-muted-foreground">{stat.sublabel}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* FCI */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-card rounded-2xl shadow-card overflow-hidden"
          >
            <div className="bg-gradient-to-r from-emerald-600 to-emerald-800 p-8 text-white">
              <h3 className="font-display text-2xl md:text-3xl font-bold mb-2">
                Four Corners International (FCI)
              </h3>
              <p className="text-emerald-100">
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
                    {["Industrial facilities", "Commercial buildings", "Residential developments", "Hospitality projects"].map((item, i) => (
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
                    <p className="text-muted-foreground">
                      FCI holds the highest contractor classification in Saudi Arabia, providing access to both private and public sector bids. This classification reflects financial capacity, technical capability, and track record.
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
        </div>
      </section>

      {/* Operational Excellence */}
      <section className="section-padding bg-background">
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

          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-card rounded-2xl p-8 shadow-card"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center">
                  <BadgeCheck className="w-7 h-7 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-foreground">Quality Management</h3>
                  <p className="text-accent font-semibold">ISO 9001-2015 Certification</p>
                </div>
              </div>
              <ul className="space-y-3">
                {["Consistent quality delivery", "Customer satisfaction", "Continuous improvement processes", "Documented procedures and standards"].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-muted-foreground">
                    <CheckCircle className="w-5 h-5 text-blue-600 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-card rounded-2xl p-8 shadow-card"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center">
                  <Shield className="w-7 h-7 text-green-600" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-foreground">Health, Safety & Environment</h3>
                  <p className="text-accent font-semibold">ISO 45001-2018 Certification</p>
                </div>
              </div>
              <ul className="space-y-3">
                {["Zero-harm safety culture", "Hazard identification and risk assessment", "Incident investigation and corrective action", "Employee training and competency development", "Regulatory compliance monitoring"].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-muted-foreground">
                    <CheckCircle className="w-5 h-5 text-green-600 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Vision 2030 Alignment */}
      <section className="section-padding bg-secondary/30">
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
            className="bg-card rounded-2xl p-8 shadow-card mb-8"
          >
            <div className="flex items-center gap-4 mb-6">
              <Users className="w-10 h-10 text-accent" />
              <div>
                <h3 className="font-display text-xl font-bold text-foreground">Employment & Skill Development</h3>
              </div>
            </div>
            <div className="bg-primary/5 rounded-xl p-6">
              <p className="text-lg font-semibold text-foreground mb-2">3,500+ PROFESSIONALS EMPLOYED (ACGC)</p>
              <ul className="space-y-2 text-muted-foreground">
                <li>• Saudization programs and workforce localization initiatives</li>
                <li>• Technical training and professional development</li>
                <li>• Mandatory diversity standards monitored by group HR</li>
              </ul>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-card rounded-2xl p-8 shadow-card"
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
      <section className="section-padding bg-background">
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
      <section className="section-padding bg-primary text-primary-foreground">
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
              Whether you're a government entity seeking a reliable contractor, a corporate client requiring long-term O&M services, or an international partner exploring Saudi market entry, Asyad brings 40+ years of operational discipline and ISO-certified excellence.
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
