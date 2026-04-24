import { motion } from "framer-motion";
import { Plane, Utensils, Fuel, Settings, CheckCircle, ArrowRight, Users, Globe, Shield, Building, Wrench, FileText, Calculator, Handshake, Sofa } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import heroImage from "@/assets/sectors/aviation-hero.jpg";
import swissportLogo from "@/assets/partners/swissport.png";
import swissportOperatorImg from "@/assets/aviation/swissport-operator.jpg";
import ggFacilityDay from "@/assets/aviation/gategourmet-facility-day.jpg";
import ggFacilityNight from "@/assets/aviation/gategourmet-facility-night.jpg";
import ggDish1 from "@/assets/aviation/gategourmet-dish-1.png";
import ggDish2 from "@/assets/aviation/gategourmet-dish-2.png";
import ggDish3 from "@/assets/aviation/gategourmet-dish-3.jpeg";
import ufcFuelTruck from "@/assets/aviation/ufc-fuel-truck.jpg";
import ufcOperatorRefueling from "@/assets/aviation/ufc-operator-refueling.jpg";

const swissportServices = [
  { title: "Passenger Handling", items: ["Check-in services", "Boarding & arrival", "Passenger assistance", "Special needs support", "VIP services"] },
  { title: "Ramp Services", items: ["Aircraft marshalling", "Baggage handling", "Aircraft pushback", "Ground support equipment", "Refueling coordination"] },
  { title: "Air Cargo Handling", items: ["Cargo warehouse management", "Import/export processing", "E-commerce logistics", "Customs coordination"] }
];

const gateGourmetServices = [
  { title: "Scheduled Flight Catering", items: ["Economy class meals", "Business class service", "First class dining", "Regional cuisine options", "Beverage service"] },
  { title: "Special Meal Programs", items: ["Religious meal requirements (halal, kosher)", "Dietary restrictions (vegetarian, allergies)", "Premium and luxury dining"] }
];

const ufcFuelingServices = [
  "Jet A-1 fuel supply to commercial and private aircraft",
  "Into-plane fueling operations",
  "24/7 service availability",
  "Prompt and secure fueling operations",
  "Optimized aircraft turnaround times",
  "Real-time inventory management"
];

const ufcStorageServices = [
  "Fuel storage facilities at airport locations",
  "Quality control and fuel testing",
  "Inventory management and logistics",
  "Regulatory compliance (GACA, Saudi Standards)",
  "Secure storage and handling protocols",
  "Environmental and safety protocols"
];

const ufcStandards = [
  "International safety protocols (IATA, IOSA standards)",
  "Environmental compliance (spill prevention, emissions control)",
  "Quality assurance (fuel testing, contamination prevention)",
  "Equipment maintenance and inspection programs",
  "Operational efficiency and turnaround time optimization",
  "Employee training and certification",
  "Zero-tolerance safety culture"
];

const pasaServices = [
  { icon: Plane, title: "Turn-Key Airplane Operation Management", items: ["Crew recruitment, training, and management", "Scheduling and dispatch coordination", "Regulatory compliance and licensing", "Insurance and risk management", "Performance monitoring and reporting"] },
  { icon: Wrench, title: "Maintenance & Engineering Services", items: ["Scheduled maintenance coordination", "Airworthiness compliance", "Technical support and troubleshooting", "Vendor and MRO management"] },
  { icon: FileText, title: "Flight Planning & Dispatch", items: ["Flight planning and route optimization", "Permit acquisition and overflight clearances", "Fuel planning and cost optimization", "Weather monitoring and flight safety coordination"] },
  { icon: Calculator, title: "Financial Reporting & Administration", items: ["Operating cost tracking and budgeting", "Expense management and invoice processing", "Financial reporting to aircraft owners", "Tax and regulatory compliance"] }
];

const pasaAdvisory = [
  { icon: Handshake, title: "Aircraft Transactions", items: ["Aircraft purchase consulting and due diligence", "Aircraft sales and brokerage", "Import/export coordination and customs clearance", "Registration and airworthiness certification"] },
  { icon: Sofa, title: "VIP Cabin Outfitting", items: ["VIP cabin design and program management", "Interior refurbishment and upgrades", "Certification and regulatory compliance", "Vendor coordination and quality control"] }
];

const valueChain = [
  { step: "Aircraft Lands", service: "" },
  { step: "Ground Handling", service: "(Swissport)" },
  { step: "Passenger Lounge", service: "(Swissport)" },
  { step: "In-Flight Catering", service: "(Gate Gourmet)" },
  { step: "Refueling", service: "(UFC)" },
  { step: "Private Aviation", service: "(PASA)" },
  { step: "Aircraft Departs", service: "" }
];

const stats = [
  { value: "51%", label: "SWISSPORT JV", sublabel: "Joint Venture" },
  { value: "5", label: "MAJOR AIRPORTS", sublabel: "Operational Footprint" },
  { value: "200M+", label: "MEALS/YEAR", sublabel: "Gate Gourmet Global" },
];

const marketExpansion = [
  "King Salman International Airport – KSIA",
  "Red Sea Airport",
  "NEOM Bay Airport",
  "Expanded capacity at Jeddah, Riyadh, Dammam",
  "Regional airport upgrades (Abha, Taif, Qassim, Hail)"
];

const gateGourmetExpansion = [
  { location: "Riyadh (King Khalid International Airport)", date: "Expected Q3 2026" },
  { location: "Medina (Prince Mohammad Bin Abdulaziz International Airport)", date: "Expected Q4 2026" },
  { location: "Dammam (King Fahad International Airport)", date: "Expected Q1 2027" }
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
            ASYAD AVIATION – Sector Investments Portfolio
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
            className="text-xl text-primary-foreground/80 max-w-3xl mx-auto mb-4"
          >
            Ground Handling Services · In-Flight Catering · Jet Fueling · Aircraft Management
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="text-lg text-primary-foreground/70 max-w-2xl mx-auto mb-10"
          >
            One stop shop – Comprehensive aviation logistic services across KSA.
          </motion.p>

          {/* Proof Anchors */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap justify-center gap-6 md:gap-10"
          >
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="font-display text-2xl md:text-3xl font-bold text-accent-light">{stat.value}</div>
                <div className="text-xs uppercase tracking-wider text-primary-foreground/80">{stat.label}</div>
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
              Asyad is strategically positioned through a diversified aviation investment portfolio, providing comprehensive solutions across airport management, jet fueling, ground handling services, in-flight catering, and aircraft management. With Vision 2030's ambitious target of 280 million passengers annually — Asyad's aviation portfolio is aligned with the Kingdom's fastest-growing sector.
            </motion.p>

            {/* Competitive Advantage */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-accent/10 border border-accent/20 rounded-2xl p-8 mb-8"
            >
              <h3 className="font-display text-xl font-bold text-foreground mb-4">Our Competitive Advantage</h3>
              <p className="text-foreground font-semibold mb-3">
                We are the partner of choice for international aviation leaders entering Saudi Arabia.
              </p>
              <p className="text-muted-foreground">
                Asyad's more than 50-year track record with governance and operational discipline make us the ideal partner.
              </p>
            </motion.div>

            {/* Market Context */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="bg-secondary/50 rounded-2xl p-8"
            >
              <h3 className="font-display text-xl font-bold text-foreground mb-6">Market Context</h3>
              <p className="text-muted-foreground mb-6">Saudi Arabia's aviation sector is undergoing rapid expansion:</p>
              
              <div className="grid md:grid-cols-3 gap-6">
                <div>
                  <h4 className="font-semibold text-foreground mb-3">Passengers Growth</h4>
                  <p className="text-sm text-muted-foreground">Target: <span className="text-foreground font-semibold">280 Million</span> passengers annually by 2030</p>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-3">Airport Expansion</h4>
                  <ul className="space-y-1.5">
                    {marketExpansion.map((item, i) => (
                      <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-3">Business Aviation</h4>
                  <ul className="space-y-1.5">
                    <li className="text-sm text-muted-foreground flex items-start gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0" />
                      Increased private sector mobility
                    </li>
                    <li className="text-sm text-muted-foreground flex items-start gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0" />
                      VIP transport supporting government and corporate travel
                    </li>
                  </ul>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════ */}
      {/* SWISSPORT SAUDI ARABIA (SSA) */}
      {/* ═══════════════════════════════════════════════════════ */}
      <section className="py-12 lg:py-16 bg-secondary/30">
        <div className="container-elegant">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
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
            {/* Header */}
            <div className="bg-accent p-8">
              <div className="flex flex-col md:flex-row md:items-center gap-6">
                <img src={swissportLogo} alt="Swissport" className="h-16 object-contain rounded-lg p-2 brightness-0" />
                <div className="flex-1">
                  <p className="text-foreground font-semibold mb-1">Partnership Structure: Joint Venture</p>
                  <p className="text-foreground mb-1">Founded: 2016</p>
                  <p className="text-foreground">Operational Footprint: 4 Major International Airports (JED – KAIA, RUH – KKIA, DMM – KFIA, MED – PMIA) + 13 Regional Saudi airports</p>
                </div>
                <img
                  src={swissportOperatorImg}
                  alt="Swissport ground services operator in safety gear"
                  loading="lazy"
                  className="hidden md:block w-32 h-40 object-cover object-top rounded-xl shadow-card"
                />
              </div>
            </div>
            
            <div className="p-8">
              {/* About Swissport International */}
              <div className="bg-primary/5 rounded-xl p-6 mb-8">
                <h4 className="font-display text-lg font-bold text-foreground mb-4">About Swissport International AG</h4>
                <p className="text-muted-foreground mb-3">Global Leader in Aviation Ground Services:</p>
                <div className="grid md:grid-cols-4 gap-4">
                  {[
                    { label: "Founded", value: "1996" },
                    { label: "Operations", value: "44 countries across six continents" },
                    { label: "Footprint", value: "300 airports worldwide" },
                    { label: "Services", value: "Ground handling, cargo handling, lounge hospitality" }
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-2 text-muted-foreground">
                      <Globe className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                      <div>
                        <span className="text-foreground font-semibold">{item.label}:</span> {item.value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Ground Handling & Ramp Services */}
              <h3 className="font-display text-xl font-bold text-foreground mb-6">Swissport Saudi Arabia Capabilities</h3>
              <p className="text-accent font-semibold tracking-wider uppercase text-sm mb-4">Ground Handling & Ramp Services</p>
              <div className="grid md:grid-cols-3 gap-6 mb-8">
                {swissportServices.map((service, index) => (
                  <div key={index} className="bg-secondary/50 rounded-xl p-6">
                    <h4 className="font-semibold text-foreground mb-4">{service.title}</h4>
                    <ul className="space-y-2">
                      {service.items.map((item, i) => (
                        <li key={i} className="text-sm text-muted-foreground flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Lounge Hospitality */}
              <div className="bg-secondary/50 rounded-xl p-6 mb-8">
                <h4 className="font-semibold text-foreground mb-4">Lounge Hospitality</h4>
                <p className="text-muted-foreground mb-3">Premium lounge services for:</p>
                <ul className="space-y-2">
                  {["First class and business class passengers", "Hajj and Umrah pilgrims (peak season capacity)", "Saudi-based airline partner programs", "Global contract exposure", "VIP services"].map((item, i) => (
                    <li key={i} className="text-sm text-muted-foreground flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Operational Standards */}
              <div className="bg-primary/5 rounded-xl p-6">
                <h4 className="font-display text-lg font-bold text-foreground mb-4">Operational Standards</h4>
                <p className="text-muted-foreground mb-3">SSA operates under Swissport's global service standards:</p>
                <div className="grid md:grid-cols-2 gap-3">
                  {["Safety management systems", "Quality assurance protocols", "Customer service excellence programs", "Operational efficiency metrics", "Environmental compliance (fuel, waste, emissions)"].map((item, i) => (
                    <div key={i} className="flex items-center gap-2 text-muted-foreground">
                      <CheckCircle className="w-4 h-4 text-accent shrink-0" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════ */}
      {/* GATE GOURMET – Saudi Arabia */}
      {/* ═══════════════════════════════════════════════════════ */}
      <section className="py-12 lg:py-16 bg-background">
        <div className="container-elegant">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-accent font-semibold tracking-wider uppercase text-sm">In-Flight Catering Partner</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-4">
              Gate Gourmet – Saudi Arabia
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
                  <h3 className="font-display text-2xl font-bold text-foreground mb-2">Gate Gourmet – Saudi Arabia</h3>
                  <p className="text-foreground mb-1">Joint Venture: Supported by Gate Gourmet Group (Switzerland) through regional affiliate Gate Gourmet Middle East</p>
                  <p className="text-foreground">Established: Late 2023 | Operations Launch: 2024</p>
                </div>
                <Utensils className="w-16 h-16 text-foreground" />
              </div>
            </div>
            
            <div className="p-8">
              {/* About Gate Gourmet */}
              <div className="bg-primary/5 rounded-xl p-6 mb-8">
                <h4 className="font-display text-lg font-bold text-foreground mb-4">About Gate Gourmet Group</h4>
                <p className="text-muted-foreground mb-3">Global Leader in In-Flight Catering:</p>
                <div className="grid md:grid-cols-4 gap-4">
                  {[
                    { label: "Founded", value: "1992 (as part of Swissair)" },
                    { label: "Scale", value: "200 million meals annually" },
                    { label: "Footprint", value: "100+ flight kitchens across 25+ countries" },
                    { label: "Airlines Served", value: "~270 airlines worldwide" }
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-2 text-muted-foreground">
                      <Globe className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                      <div>
                        <span className="text-foreground font-semibold">{item.label}:</span> {item.value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Jeddah Facility */}
              <div className="bg-accent/10 border border-accent/20 rounded-xl p-6 mb-8">
                <h4 className="font-display text-lg font-bold text-foreground mb-3">Jeddah Facility – State-of-the-Art Catering Facility</h4>
                <div className="grid md:grid-cols-2 gap-4 mb-6">
                  <img
                    src={ggFacilityDay}
                    alt="Gate Gourmet Jeddah facility exterior with palm trees"
                    loading="lazy"
                    className="w-full h-48 object-cover rounded-xl shadow-card"
                  />
                  <img
                    src={ggFacilityNight}
                    alt="Gate Gourmet Jeddah facility illuminated at night"
                    loading="lazy"
                    className="w-full h-48 object-cover rounded-xl shadow-card"
                  />
                </div>
                <p className="text-muted-foreground mb-3">
                  <span className="text-foreground font-semibold">Location:</span> Jeddah, Saudi Arabia (proximity to King Abdulaziz International Airport)
                </p>
                <p className="text-muted-foreground mb-3">
                  <span className="text-foreground font-semibold">Launch:</span> 2024
                </p>
                <p className="text-muted-foreground mb-4">
                  <span className="text-foreground font-semibold">Capacity:</span> State-of-the-art design built to international standards to serve customers across all 4 KSA international airports in Jeddah, Riyadh, Dammam, and Medina.
                </p>
                <p className="text-muted-foreground mb-2 font-semibold text-foreground">Operational Model:</p>
                <p className="text-muted-foreground mb-3">Every Gate Gourmet facility follows a standardized culinary model:</p>
                <div className="grid md:grid-cols-2 gap-2">
                  {["High-quality ingredient sourcing", "Flavorful, meticulously crafted meals", "Customization to airline specifications", "International food safety standards (HACCP, ISO 22000)", "Cultural sensitivity (halal certification, regional preferences)"].map((item, i) => (
                    <div key={i} className="flex items-center gap-2 text-muted-foreground">
                      <CheckCircle className="w-4 h-4 text-accent shrink-0" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              {/* Services */}
              <h3 className="font-display text-xl font-bold text-foreground mb-6">Services Provided – Airline Catering</h3>
              <div className="grid md:grid-cols-3 gap-4 mb-8">
                <img src={ggDish1} alt="Gate Gourmet signature plated dish" loading="lazy" className="w-full h-44 object-cover rounded-xl shadow-card" />
                <img src={ggDish2} alt="Gate Gourmet dessert plating with raspberries" loading="lazy" className="w-full h-44 object-cover rounded-xl shadow-card" />
                <img src={ggDish3} alt="Gate Gourmet chef preparing premium dish" loading="lazy" className="w-full h-44 object-cover rounded-xl shadow-card" />
              </div>
              <div className="grid md:grid-cols-2 gap-6 mb-8">
                {gateGourmetServices.map((service, index) => (
                  <div key={index} className="bg-secondary/50 rounded-xl p-6">
                    <h4 className="font-semibold text-foreground mb-4">{service.title}</h4>
                    <ul className="space-y-2">
                      {service.items.map((item, i) => (
                        <li key={i} className="text-sm text-muted-foreground flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Expansion Plans */}
              <div className="bg-accent/10 border border-accent/20 rounded-xl p-6 mb-8">
                <h4 className="font-display text-lg font-bold text-foreground mb-4">Expansion Plans</h4>
                <p className="text-muted-foreground mb-4">Future Footprint: Plans to expand operations to additional Saudi airports as aviation infrastructure develops:</p>
                <div className="space-y-3">
                  {gateGourmetExpansion.map((item, i) => (
                    <div key={i} className="flex items-start gap-3 text-muted-foreground">
                      <ArrowRight className="w-4 h-4 text-accent shrink-0 mt-1" />
                      <div>
                        <span className="text-foreground font-semibold">{item.location}</span>
                        <span className="text-muted-foreground"> — {item.date}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Stats */}
              <div className="flex flex-wrap items-center gap-4 p-4 bg-accent/10 rounded-xl">
                <div className="text-center flex-1">
                  <div className="font-display text-3xl font-bold text-accent">200M+</div>
                  <div className="text-xs text-muted-foreground">meals annually (global)</div>
                </div>
                <div className="h-12 w-px bg-border" />
                <div className="text-center flex-1">
                  <div className="font-display text-3xl font-bold text-accent">100+</div>
                  <div className="text-xs text-muted-foreground">flight kitchens worldwide</div>
                </div>
                <div className="h-12 w-px bg-border" />
                <div className="text-center flex-1">
                  <div className="font-display text-3xl font-bold text-accent">270</div>
                  <div className="text-xs text-muted-foreground">airlines served</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════ */}
      {/* UNITED FUEL COMPANY (UFC) & PETROSTAR */}
      {/* ═══════════════════════════════════════════════════════ */}
      <section className="py-12 lg:py-16 bg-secondary/30">
        <div className="container-elegant">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-accent font-semibold tracking-wider uppercase text-sm">Fueling Services</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-4">
              United Fuel Company Limited (UFC) & Petrostar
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
                  <h3 className="font-display text-2xl font-bold text-foreground mb-2">United Fuel Company</h3>
                  <p className="text-foreground mb-1">Established: 2013 | Specialization: Into-plane fueling services and fuel storage solutions</p>
                  <p className="text-foreground">Current Operations: King Khalid International Airport (Riyadh) + King Abdulaziz International Airport (Jeddah)</p>
                </div>
                <img
                  src={ufcFuelTruck}
                  alt="UFC jet fuel tanker servicing aircraft on tarmac"
                  loading="lazy"
                  className="w-full md:w-72 h-40 object-cover rounded-xl shadow-card"
                />
              </div>
            </div>
            
            <div className="p-8">
              {/* About UFC */}
              <div className="bg-primary/5 rounded-xl p-6 mb-8">
                <h4 className="font-display text-lg font-bold text-foreground mb-3">About UFC</h4>
                <p className="text-muted-foreground mb-3">
                  Established in 2013, United Fuel Company (UFC) specializes in providing into-plane fueling services and fuel storage solutions for the aviation industry, operating with a commitment to international standards and operational excellence.
                </p>
                <p className="text-muted-foreground">
                  This venture focuses on prompt and secure fueling operations, contributing to optimized aircraft turnaround times and operational efficiency. With a focus on safety, reliability, and efficiency, UFC strives to become the trusted partner for aviation fueling services in the Kingdom.
                </p>
              </div>

              {/* Capabilities */}
              <h3 className="font-display text-xl font-bold text-foreground mb-6">UFC Capabilities</h3>
              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div className="bg-secondary/50 rounded-xl p-6">
                  <img
                    src={ufcOperatorRefueling}
                    alt="UFC operator performing into-plane fueling"
                    loading="lazy"
                    className="w-full h-48 object-cover rounded-xl mb-4"
                  />
                  <div className="w-12 h-12 bg-accent/20 rounded-xl flex items-center justify-center mb-4">
                    <Fuel className="w-6 h-6 text-accent" />
                  </div>
                  <h4 className="font-semibold text-foreground mb-4">Into-Plane Fueling Services</h4>
                  <ul className="space-y-2">
                    {ufcFuelingServices.map((item, i) => (
                      <li key={i} className="text-sm text-muted-foreground flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-secondary/50 rounded-xl p-6">
                  <div className="w-12 h-12 bg-accent/20 rounded-xl flex items-center justify-center mb-4">
                    <Building className="w-6 h-6 text-accent" />
                  </div>
                  <h4 className="font-semibold text-foreground mb-4">Fuel Storage Solutions</h4>
                  <ul className="space-y-2">
                    {ufcStorageServices.map((item, i) => (
                      <li key={i} className="text-sm text-muted-foreground flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Operational Standards */}
              <div className="bg-primary/5 rounded-xl p-6 mb-8">
                <h4 className="font-display text-lg font-bold text-foreground mb-4 flex items-center gap-2">
                  <Shield className="w-5 h-5 text-accent" />
                  International Safety & Quality Standards
                </h4>
                <div className="grid md:grid-cols-2 gap-3">
                  {ufcStandards.map((item, i) => (
                    <div key={i} className="flex items-center gap-2 text-muted-foreground">
                      <CheckCircle className="w-4 h-4 text-accent shrink-0" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              {/* Core Focus & Vision */}
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-accent/10 border border-accent/20 rounded-xl p-6">
                  <h4 className="font-display text-lg font-bold text-foreground mb-4">Core Focus Areas</h4>
                  <div className="space-y-3">
                    <div>
                      <span className="text-foreground font-semibold">Safety:</span>
                      <span className="text-muted-foreground"> Rigorous safety protocols and incident prevention</span>
                    </div>
                    <div>
                      <span className="text-foreground font-semibold">Reliability:</span>
                      <span className="text-muted-foreground"> Consistent service delivery and operational uptime</span>
                    </div>
                    <div>
                      <span className="text-foreground font-semibold">Efficiency:</span>
                      <span className="text-muted-foreground"> Streamlined processes supporting airline schedules and turnaround optimization</span>
                    </div>
                  </div>
                </div>
                <div className="bg-accent/10 border border-accent/20 rounded-xl p-6">
                  <h4 className="font-display text-lg font-bold text-foreground mb-4">Strategic Vision</h4>
                  <p className="text-muted-foreground mb-4">
                    To become the trusted partner for aviation fueling services in the Kingdom, supporting and advancing Saudi Arabia's aviation sector and contributing to the nation's vision for a thriving and globally connected aviation industry.
                  </p>
                  <p className="text-foreground font-semibold">Current Operations:</p>
                  <p className="text-muted-foreground">KKIA Riyadh · KAIA Jeddah</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════ */}
      {/* PRIVATPORT (PP) */}
      {/* ═══════════════════════════════════════════════════════ */}
      <section className="py-12 lg:py-16 bg-background">
        <div className="container-elegant">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-accent font-semibold tracking-wider uppercase text-sm">Executive Aviation</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-4">
              PrivatPort – PP
            </h2>
            <p className="text-lg text-accent mt-2 font-medium">Proudly Part of Swissport</p>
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
                  <h3 className="font-display text-2xl font-bold text-foreground mb-2">PrivatPort</h3>
                  <p className="text-foreground">Executive Aviation Services | Part of Swissport Group | 65+ Locations Worldwide</p>
                </div>
                <Plane className="w-16 h-16 text-foreground" />
              </div>
            </div>

            <div className="p-8">
              <div className="bg-primary/5 rounded-xl p-6 mb-8">
                <p className="text-muted-foreground mb-4">
                  With over 25 years of heritage in premium ground handling through Swissport's executive aviation network, PrivatPort builds on a legacy of trusted excellence — reimagined for a new era of private travel.
                </p>
                <p className="text-muted-foreground mb-4">
                  Today, PrivatPort stands as a new, independent brand within the Swissport Group. With a renewed vision and a relentless commitment to elevating customer service in private aviation. From Swiss roots, we bring world-class hospitality, precision, and discretion to every arrival and departure — firmly believing that exceptional journeys start on the ground.
                </p>
                <p className="text-muted-foreground">
                  PrivatPort operates a growing network of FBOs and more than 65 locations around the world and is expanding into fueling services.
                </p>
              </div>

              <h3 className="font-display text-xl font-bold text-foreground mb-6">Our USP</h3>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-secondary/50 rounded-xl p-6">
                  <div className="font-display text-3xl font-bold text-accent mb-2">1</div>
                  <h4 className="font-semibold text-foreground mb-3">Global Reach</h4>
                  <p className="text-sm text-muted-foreground">
                    PrivatPort is a subsidiary of Swissport Group International, providing Executive Aviation services at more than 70 locations on 4 continents.
                  </p>
                </div>
                <div className="bg-secondary/50 rounded-xl p-6">
                  <div className="font-display text-3xl font-bold text-accent mb-2">2</div>
                  <h4 className="font-semibold text-foreground mb-3">Unmatched Capabilities</h4>
                  <p className="text-sm text-muted-foreground">
                    Being an independent entity within the Swissport group allows PrivatPort to offer tailored solutions while benefiting from access to Swissport's vast experience and GSE fleet.
                  </p>
                </div>
                <div className="bg-secondary/50 rounded-xl p-6">
                  <div className="font-display text-3xl font-bold text-accent mb-2">3</div>
                  <h4 className="font-semibold text-foreground mb-3">One Stop Shop</h4>
                  <p className="text-sm text-muted-foreground">
                    This combination makes Swissport the only Executive Aviation provider in the world capable of handling any given aircraft in operation, providing a one stop shop for Executive Aviation customers, airports, and operators.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════ */}
      {/* PRIVATAIR SAUDI ARABIA (PASA) */}
      {/* ═══════════════════════════════════════════════════════ */}
      <section className="py-12 lg:py-16 bg-secondary/30">
        <div className="container-elegant">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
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
            <div className="bg-accent p-8">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h3 className="font-display text-2xl font-bold text-foreground mb-2">PrivatAir Saudi Arabia</h3>
                  <p className="text-foreground mb-1">Established: 2011 | Full-scale business aviation company</p>
                  <p className="text-foreground">Focus: Third-party aircraft management and ancillary services</p>
                </div>
                <Settings className="w-16 h-16 text-foreground" />
              </div>
            </div>
            
            <div className="p-8">
              {/* Core Services */}
              <h3 className="font-display text-xl font-bold text-foreground mb-6">Core Services – Aircraft Management</h3>
              <div className="grid md:grid-cols-2 gap-6 mb-8">
                {pasaServices.map((service, index) => (
                  <div key={index} className="bg-secondary/50 rounded-xl p-6">
                    <div className="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center mb-3">
                      <service.icon className="w-5 h-5 text-accent" />
                    </div>
                    <h4 className="font-semibold text-foreground mb-4">{service.title}</h4>
                    <ul className="space-y-2">
                      {service.items.map((item, i) => (
                        <li key={i} className="text-sm text-muted-foreground flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Advisory & Transactions */}
              <h3 className="font-display text-xl font-bold text-foreground mb-6">Advisory & Transactions</h3>
              <div className="grid md:grid-cols-2 gap-6 mb-8">
                {pasaAdvisory.map((service, index) => (
                  <div key={index} className="bg-secondary/50 rounded-xl p-6">
                    <div className="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center mb-3">
                      <service.icon className="w-5 h-5 text-accent" />
                    </div>
                    <h4 className="font-semibold text-foreground mb-4">{service.title}</h4>
                    <ul className="space-y-2">
                      {service.items.map((item, i) => (
                        <li key={i} className="text-sm text-muted-foreground flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Market Positioning */}
              <div className="bg-primary/5 rounded-xl p-6">
                <h4 className="font-display text-lg font-bold text-foreground mb-4">Market Positioning – Business Aviation Sector</h4>
                <div className="grid md:grid-cols-3 gap-4">
                  {[
                    { label: "Corporate Mobility", desc: "Supporting private sector executives" },
                    { label: "VIP Transport", desc: "Government and royal family travel" },
                    { label: "Charter Services", desc: "On-demand flights & private aircraft ownership support" }
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-2 text-muted-foreground">
                      <CheckCircle className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                      <div>
                        <span className="text-foreground font-semibold">{item.label}:</span> {item.desc}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════ */}
      {/* INTEGRATED PLATFORM / VALUE CHAIN */}
      {/* ═══════════════════════════════════════════════════════ */}
      <section className="py-12 lg:py-16 bg-background">
        <div className="container-elegant">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-accent font-semibold tracking-wider uppercase text-sm">Full Value Chain</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-4">
              Integrated Aviation Platform
            </h2>
            <p className="text-lg text-muted-foreground mt-4 max-w-2xl mx-auto">
              Above & Under the Wing — Full Aviation Value Chain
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

      {/* ═══════════════════════════════════════════════════════ */}
      {/* CLOSING STATEMENT */}
      {/* ═══════════════════════════════════════════════════════ */}
      <section className="py-12 lg:py-16 bg-secondary/30">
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
            <p className="text-lg text-muted-foreground mb-4">
              Asyad's aviation portfolio positions us to grow alongside Saudi Arabia's aviation sector expansion.
            </p>
            <p className="text-lg text-muted-foreground mb-4">
              From the moment an aircraft lands (ground handling by Swissport) to passenger experience (lounges) to in-flight service (catering by Gate Gourmet) to refueling (UFC) to private aircraft management (PASA), we cover the full value chain — above & under the wing.
            </p>
            <p className="text-lg text-muted-foreground mb-4">
              As Saudi Arabia pursues its Vision 2030 aviation objectives of 280 million passengers, business aviation ecosystem growth, airport infrastructure expansion — Asyad and our global partners (Swissport, Gate Gourmet) are operationally positioned to scale with it.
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
              Ready to Explore Aviation Opportunities?
            </h2>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-accent text-foreground hover:bg-accent/90 font-semibold">
                Discuss Aviation Partnership Opportunities
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-primary-foreground/30 bg-primary-foreground text-foreground hover:bg-primary-foreground/90 font-semibold"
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
