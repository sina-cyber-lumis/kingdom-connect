import { motion } from "framer-motion";
import { Plane, Utensils, Fuel, Settings, CheckCircle, ArrowRight, Users, Globe, Shield, Building } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import heroImage from "@/assets/sectors/aviation-hero.jpg";
import swissportLogo from "@/assets/partners/swissport.png";

const partners = [
  {
    name: "Swissport Saudi Arabia (SSA)",
    logo: swissportLogo,
    structure: "51% Swissport International AG / 49% Asyad Holding Group",
    founded: "2016",
    footprint: "5 major Saudi airports",
    color: "from-red-600 to-red-800",
    services: [
      { title: "Passenger Handling", items: ["Check-in services", "Boarding & arrival", "Passenger assistance", "Special needs support", "VIP services"] },
      { title: "Ramp Services", items: ["Aircraft marshalling", "Baggage handling", "Aircraft pushback", "Ground support equipment", "Refueling coordination"] },
      { title: "Air Cargo Handling", items: ["Cargo warehouse management", "Import/export processing", "E-commerce logistics", "Customs coordination"] }
    ],
    highlights: ["44 countries across six continents", "300 airports worldwide", "Sustained partnership since 2016"]
  }
];

const gateGourmetServices = [
  { title: "Scheduled Flight Catering", items: ["Economy class meals", "Business class service", "First class dining", "Regional cuisine options", "Beverage service"] },
  { title: "Special Meal Programs", items: ["Religious meal requirements (halal, kosher)", "Dietary restrictions (vegetarian, allergies)", "Premium and luxury dining"] }
];

const ufcCapabilities = [
  { icon: Fuel, title: "Aircraft Refueling", description: "Jet A-1 fuel supply to commercial and private aircraft, into-plane fueling operations, 24/7 service availability" },
  { icon: Building, title: "Infrastructure Management", description: "Fuel storage facilities at airport locations, quality control and fuel testing, inventory management and logistics" }
];

const pasaServices = [
  { title: "Turn-Key Airplane Operation Management", items: ["Crew recruitment, training, and management", "Scheduling and dispatch coordination", "Regulatory compliance and licensing", "Insurance and risk management"] },
  { title: "Maintenance & Engineering", items: ["Scheduled maintenance coordination", "Airworthiness compliance", "Technical support and troubleshooting", "MRO management"] },
  { title: "Flight Planning & Dispatch", items: ["Route optimization", "Permit acquisition and clearances", "Fuel planning and cost optimization", "Weather monitoring"] },
  { title: "Advisory & Transactions", items: ["Aircraft purchase consulting", "Sales and brokerage", "VIP cabin outfitting", "Import/export coordination"] }
];

const visionContributions = [
  {
    title: "Ground Handling & Ramp Services (Swissport)",
    content: "5 MAJOR AIRPORTS SERVED. Supporting increased flight volumes and passenger throughput. Air cargo handling enabling logistics and e-commerce growth."
  },
  {
    title: "In-Flight Catering (Gate Gourmet)",
    content: "JEDDAH FACILITY OPERATIONAL (2024). Peak Hajj/Umrah catering capacity supporting 30M visitor target. 200M+ meals annually (global capacity)."
  },
  {
    title: "Fueling Services (UFC)",
    content: "KKIA RIYADH INTO-PLANE FUELING OPERATIONAL. Expansion plans to additional airports. PETRONAS safety and environmental standards."
  },
  {
    title: "Aircraft Management (PASA)",
    content: "BUSINESS AVIATION SERVICES SUPPORTING PRIVATE SECTOR MOBILITY. VIP transport solutions. 10+ years operational track record."
  }
];

const stats = [
  { value: "5", label: "MAJOR AIRPORTS", sublabel: "Swissport Ops" },
  { value: "200M+", label: "MEALS ANNUALLY", sublabel: "Gate Gourmet Global" },
  { value: "KKIA", label: "FUELING OPS", sublabel: "UFC/PETRONAS" },
  { value: "10+", label: "YEARS", sublabel: "PASA Aviation" }
];

const valueChain = [
  { step: "Aircraft Lands", service: "" },
  { step: "Ground Handling", service: "(Swissport)" },
  { step: "Passenger Lounge", service: "(Swissport)" },
  { step: "In-Flight Catering", service: "(Gate Gourmet)" },
  { step: "Refueling", service: "(UFC)" },
  { step: "Aircraft Departs", service: "" }
];

export default function Aviation() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={heroImage} 
            alt="Aviation Support Services"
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
            Aviation Support Services
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
          >
            Powering Saudi Arabia's
            <br />Aviation Expansion
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-primary-foreground/80 max-w-3xl mx-auto mb-8"
          >
            Ground handling. In-flight catering. Fueling. Aircraft management. Comprehensive aviation support services across five major airports.
          </motion.p>
          
          {/* Proof Anchors */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap justify-center gap-4 md:gap-8 text-sm"
          >
            {["51% SWISSPORT JV", "5 MAJOR AIRPORTS", "200M+ MEALS/YEAR", "PETRONAS PARTNER"].map((item) => (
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
              Asyad is strategically positioned to lead in the aviation support services sector, providing comprehensive solutions across airport management, fueling, ground handling, catering, and aircraft management. With Vision 2030's ambitious targets—30 million Hajj/Umrah visitors annually and business aviation ecosystem expansion—Asyad's aviation portfolio is aligned with the Kingdom's fastest-growing sector.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-sky-50 dark:bg-sky-950/30 border border-sky-200 dark:border-sky-900 rounded-2xl p-8 mb-8"
            >
              <h3 className="font-display text-xl font-bold text-foreground mb-4">Our Competitive Advantage</h3>
              <p className="text-muted-foreground mb-4">
                <span className="text-foreground font-semibold">We are the partner of choice for international aviation leaders entering Saudi Arabia.</span>
              </p>
              <p className="text-muted-foreground mb-4">
                Swissport, Gate Gourmet, and PETRONAS selected Asyad not for financial investment alone, but for our ability to:
              </p>
              <div className="grid md:grid-cols-2 gap-3">
                {["Navigate Saudi regulatory frameworks (GACA, customs, aviation security)", "Recruit and train local workforces (Saudization compliance)", "Operate with governance standards global brands require", "Execute complex infrastructure projects on tight timelines"].map((item, i) => (
                  <div key={i} className="flex items-start gap-2 text-muted-foreground">
                    <CheckCircle className="w-5 h-5 text-sky-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Swissport Section */}
      <section className="section-padding bg-secondary/30">
        <div className="container-elegant">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-accent font-semibold tracking-wider uppercase text-sm">Ground Handling Partner</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-4">
              Swissport Saudi Arabia (SSA)
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-card rounded-2xl shadow-card overflow-hidden"
          >
            <div className="bg-gradient-to-r from-red-600 to-red-800 p-8 text-white">
              <div className="flex flex-col md:flex-row md:items-center gap-6">
                <img src={swissportLogo} alt="Swissport" className="h-16 object-contain bg-white rounded-lg p-2" />
                <div>
                  <p className="text-red-100 mb-1">Joint Venture: 51% Swissport International AG / 49% Asyad Holding Group</p>
                  <p className="text-red-100">Founded: 2016 | Operational Footprint: 5 major Saudi airports</p>
                </div>
              </div>
            </div>
            
            <div className="p-8">
              <h3 className="font-display text-xl font-bold text-foreground mb-6">Ground Handling & Ramp Services</h3>
              <div className="grid md:grid-cols-3 gap-6 mb-8">
                {partners[0].services.map((service, index) => (
                  <div key={index} className="bg-secondary/50 rounded-xl p-6">
                    <h4 className="font-semibold text-foreground mb-4">{service.title}</h4>
                    <ul className="space-y-2">
                      {service.items.map((item, i) => (
                        <li key={i} className="text-sm text-muted-foreground flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-red-600" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="bg-primary/5 rounded-xl p-6">
                <h4 className="font-display text-lg font-bold text-foreground mb-4">About Swissport International AG</h4>
                <div className="grid md:grid-cols-3 gap-4">
                  {partners[0].highlights.map((highlight, i) => (
                    <div key={i} className="flex items-center gap-2 text-muted-foreground">
                      <Globe className="w-5 h-5 text-accent" />
                      {highlight}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Gate Gourmet Section */}
      <section className="section-padding bg-background">
        <div className="container-elegant">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-accent font-semibold tracking-wider uppercase text-sm">In-Flight Catering Partner</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-4">
              Gate Gourmet Al Saudia (GGS)
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-card rounded-2xl shadow-card overflow-hidden"
          >
            <div className="bg-gradient-to-r from-green-600 to-green-800 p-8 text-white">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h3 className="font-display text-2xl font-bold mb-2">Gate Gourmet Al Saudia</h3>
                  <p className="text-green-100">Supported by Gate Gourmet Group (Switzerland) | Established: Late 2023 | Operations Launch: 2024</p>
                </div>
                <Utensils className="w-16 h-16 text-green-200" />
              </div>
            </div>
            
            <div className="p-8">
              <div className="bg-green-50 dark:bg-green-950/30 rounded-xl p-6 mb-8">
                <h4 className="font-display text-lg font-bold text-foreground mb-3">GGS Jeddah Facility</h4>
                <p className="text-muted-foreground">
                  <span className="text-foreground font-semibold">State-of-the-art catering facility</span> near King Abdulaziz International Airport. Launched 2024 on schedule. Designed to serve peak Hajj/Umrah demand periods (millions of meals during pilgrimage seasons).
                </p>
              </div>

              <h3 className="font-display text-xl font-bold text-foreground mb-6">Airline Catering Services</h3>
              <div className="grid md:grid-cols-2 gap-6 mb-8">
                {gateGourmetServices.map((service, index) => (
                  <div key={index} className="bg-secondary/50 rounded-xl p-6">
                    <h4 className="font-semibold text-foreground mb-4">{service.title}</h4>
                    <ul className="space-y-2">
                      {service.items.map((item, i) => (
                        <li key={i} className="text-sm text-muted-foreground flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-green-600" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-4 p-4 bg-accent/10 rounded-xl">
                <div className="text-center">
                  <div className="font-display text-3xl font-bold text-accent">200M+</div>
                  <div className="text-xs text-muted-foreground">meals annually (global)</div>
                </div>
                <div className="h-12 w-px bg-border" />
                <div className="text-center">
                  <div className="font-display text-3xl font-bold text-accent">100+</div>
                  <div className="text-xs text-muted-foreground">flight kitchens worldwide</div>
                </div>
                <div className="h-12 w-px bg-border" />
                <div className="text-center">
                  <div className="font-display text-3xl font-bold text-accent">270</div>
                  <div className="text-xs text-muted-foreground">airlines served</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* UFC Section */}
      <section className="section-padding bg-secondary/30">
        <div className="container-elegant">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-accent font-semibold tracking-wider uppercase text-sm">Fueling Partner</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-4">
              United Fuel Company Limited (UFC)
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-card rounded-2xl shadow-card overflow-hidden"
          >
            <div className="bg-gradient-to-r from-amber-600 to-amber-800 p-8 text-white">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h3 className="font-display text-2xl font-bold mb-2">United Fuel Company</h3>
                  <p className="text-amber-100">Strategic Partnership with PETRONAS Aviation | Established: 2013 | Operations: King Khalid International Airport (Riyadh)</p>
                </div>
                <Fuel className="w-16 h-16 text-amber-200" />
              </div>
            </div>
            
            <div className="p-8">
              <div className="grid md:grid-cols-2 gap-6 mb-8">
                {ufcCapabilities.map((cap, index) => (
                  <div key={index} className="bg-secondary/50 rounded-xl p-6">
                    <div className="w-12 h-12 bg-amber-100 dark:bg-amber-900/30 rounded-xl flex items-center justify-center mb-4">
                      <cap.icon className="w-6 h-6 text-amber-600" />
                    </div>
                    <h4 className="font-semibold text-foreground mb-2">{cap.title}</h4>
                    <p className="text-sm text-muted-foreground">{cap.description}</p>
                  </div>
                ))}
              </div>

              <div className="bg-primary/5 rounded-xl p-6">
                <h4 className="font-display text-lg font-bold text-foreground mb-4 flex items-center gap-2">
                  <Shield className="w-5 h-5 text-accent" />
                  PETRONAS Technical Partnership Ensures
                </h4>
                <div className="grid md:grid-cols-2 gap-3">
                  {["International safety protocols (IATA, IOSA standards)", "Environmental compliance (spill prevention, emissions control)", "Quality assurance (fuel testing, contamination prevention)", "Equipment maintenance and inspection", "Operational efficiency and turnaround time", "Employee training and certification"].map((item, i) => (
                    <div key={i} className="flex items-center gap-2 text-muted-foreground">
                      <CheckCircle className="w-4 h-4 text-amber-600" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* PASA Section */}
      <section className="section-padding bg-background">
        <div className="container-elegant">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-accent font-semibold tracking-wider uppercase text-sm">Aircraft Management</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-4">
              PrivatAir Saudi Arabia (PASA)
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-card rounded-2xl shadow-card overflow-hidden"
          >
            <div className="bg-gradient-to-r from-violet-600 to-violet-800 p-8 text-white">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h3 className="font-display text-2xl font-bold mb-2">PrivatAir Saudi Arabia</h3>
                  <p className="text-violet-100">Established: 2011 | Full-scale business aviation company | Third-party aircraft management and ancillary services</p>
                </div>
                <Settings className="w-16 h-16 text-violet-200" />
              </div>
            </div>
            
            <div className="p-8">
              <div className="grid md:grid-cols-2 gap-6">
                {pasaServices.map((service, index) => (
                  <div key={index} className="bg-secondary/50 rounded-xl p-6">
                    <h4 className="font-semibold text-foreground mb-4">{service.title}</h4>
                    <ul className="space-y-2">
                      {service.items.map((item, i) => (
                        <li key={i} className="text-sm text-muted-foreground flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-violet-600" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Integrated Platform */}
      <section className="section-padding bg-secondary/30">
        <div className="container-elegant">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-accent font-semibold tracking-wider uppercase text-sm">Full Value Chain</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-4">
              Integrated Aviation Platform
            </h2>
            <p className="text-lg text-muted-foreground mt-4 max-w-2xl mx-auto">
              From Arrival to Departure: Full Aviation Value Chain
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-card rounded-2xl p-8 shadow-card"
          >
            <div className="flex flex-wrap justify-center items-center gap-2 md:gap-4">
              {valueChain.map((item, index) => (
                <div key={index} className="flex items-center">
                  <div className="text-center px-4 py-3 bg-secondary rounded-xl">
                    <div className="font-semibold text-foreground text-sm">{item.step}</div>
                    {item.service && <div className="text-xs text-accent">{item.service}</div>}
                  </div>
                  {index < valueChain.length - 1 && (
                    <ArrowRight className="w-5 h-5 text-muted-foreground mx-2" />
                  )}
                </div>
              ))}
            </div>
            <p className="text-center text-muted-foreground mt-8">
              This integrated approach enables cross-selling opportunities, operational synergies, and comprehensive service offerings to airline customers.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Vision 2030 Alignment */}
      <section className="section-padding bg-background">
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
              Tourism & Hajj/Umrah Capacity Expansion | Economic Diversification
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {visionContributions.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card rounded-2xl p-6 shadow-card"
              >
                <h3 className="font-display text-lg font-bold text-foreground mb-3">{item.title}</h3>
                <p className="text-muted-foreground">{item.content}</p>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-sky-600 text-white rounded-2xl p-6 text-center"
              >
                <div className="font-display text-2xl md:text-3xl font-bold">{stat.value}</div>
                <div className="text-xs uppercase tracking-wider mt-1 text-sky-100">{stat.label}</div>
                <div className="text-xs text-sky-200">{stat.sublabel}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing Statement */}
      <section className="section-padding bg-secondary/30">
        <div className="container-elegant">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
              This is what quiet institutional confidence looks like
            </h2>
            <p className="text-lg text-muted-foreground mb-4">
              From the moment an aircraft lands (ground handling by Swissport) to passenger experience (lounges) to in-flight service (catering by Gate Gourmet) to refueling (UFC/PETRONAS) to private aircraft management (PASA), we cover the full value chain.
            </p>
            <p className="text-xl text-foreground font-semibold">
              Global partners. Proven operations. Sustained execution.
            </p>
          </motion.div>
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
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-8">
              Ready to Explore Aviation Opportunities?
            </h2>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
                Discuss Aviation Partnership Opportunities
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-primary-foreground/30 bg-primary-foreground text-foreground hover:bg-primary-foreground/90"
              >
                Download Aviation Portfolio Overview
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
