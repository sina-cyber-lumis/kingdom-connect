import { motion } from "framer-motion";
import { ArrowRight, Zap, Fuel, Server, Shield, Network, Phone, Heart, Home, Calendar, Video, Activity, MapPin, Wrench, Settings, Cpu, Building, Coffee, ShoppingCart, CheckCircle2, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import heroImage from "@/assets/sectors/energy-tech-hero.jpg";

const proofAnchors = [
  { value: "500", label: "Shell Stations", sublabel: "Planned Nationwide" },
  { value: "20+", label: "Years IT Services", sublabel: "Government & Enterprise" },
  { value: "PETRONAS", label: "Partner", sublabel: "Aviation Fueling" },
  { value: "Health Tech", label: "Platform", sublabel: "Hakeem Care" },
];

export default function EnergyTechnology() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Energy & Technology Infrastructure"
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
                Energy & Technology
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight mb-6"
            >
              Powering Saudi Arabia.{" "}
              <span className="text-accent-light">Digitizing the Future.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl text-primary-foreground/80 max-w-2xl mb-10 leading-relaxed"
            >
              Shell exclusive fuel retail licensee. Systems integration. Health tech innovation. 
              Power and water infrastructure.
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

      {/* Overview Section */}
      <section className="py-20 bg-background">
        <div className="container-elegant">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-8">
              Overview & Strategic Positioning
            </h2>
            <div className="prose prose-lg max-w-none text-muted-foreground space-y-6">
              <p>
                Asyad's Energy & Technology sector spans fuel retail modernization, power and water 
                infrastructure services, systems integration, cybersecurity, and healthcare digitization. 
                This portfolio reflects Vision 2030's dual focus: transforming traditional energy sectors 
                while accelerating digital economy development.
              </p>
              <div className="bg-primary/5 border-l-4 border-accent p-6 rounded-r-lg">
                <h3 className="font-display text-xl font-bold text-foreground mb-4">Our Competitive Advantage</h3>
                <p className="mb-4">
                  We bring global brands and best practices to Saudi Arabia's energy and technology markets.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                    <span><strong>Shell</strong> chose Asyad as its exclusive fuel station licensee (500 stations planned)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                    <span><strong>PETRONAS</strong> partners with us on aviation fueling (UFC)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                    <span><strong>SNC</strong> has served government and enterprise clients for 20+ years</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                    <span><strong>Hakeem Care</strong> is digitizing healthcare access across the Kingdom</span>
                  </li>
                </ul>
              </div>
              <p>
                <strong>Why this matters:</strong> International energy and technology leaders cannot replicate 
                Asyad's combination of 47 years of Saudi market knowledge, regulatory navigation capability 
                (Ministry of Energy, CITC, MOH), workforce recruitment and Saudization compliance, and 
                operational discipline meeting global brand standards.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Energy Division */}
      <section className="py-20 bg-muted/30">
        <div className="container-elegant">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-16"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
              <Fuel className="w-4 h-4" />
              Energy Division
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
              Wafi Energy Company | Shell Licensee
            </h2>
          </motion.div>

          {/* Shell Partnership */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-2xl p-8 shadow-elegant mb-12"
          >
            <h3 className="font-display text-2xl font-bold text-foreground mb-6">Partnership Overview</h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h4 className="font-semibold text-foreground mb-4">Exclusive Licensing Agreement</h4>
                <ul className="space-y-3 text-muted-foreground">
                  <li><strong>Licensor:</strong> Shell Brands International AG</li>
                  <li><strong>Licensee:</strong> Wafi Energy Company LLC (Asyad subsidiary)</li>
                  <li><strong>Scope:</strong> Exclusive rights to represent Shell brand for fuel stations across Saudi Arabia</li>
                  <li><strong>Target:</strong> 500 Shell-branded fuel stations</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-4">About Shell</h4>
                <ul className="space-y-3 text-muted-foreground">
                  <li><strong>Footprint:</strong> 44,000+ service stations globally across 99+ countries</li>
                  <li><strong>Scale:</strong> One of the world's largest energy companies</li>
                  <li><strong>Diversification:</strong> Prominent player in LNG, renewable energy (wind, solar, hydrogen)</li>
                  <li><strong>Brand Equity:</strong> Recognized globally for quality, innovation, operational excellence</li>
                </ul>
              </div>
            </div>
          </motion.div>

          {/* Strategic Goals */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <h3 className="font-display text-2xl font-bold text-foreground mb-8">Wafi Strategic Goals</h3>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white rounded-xl p-6 shadow-elegant">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                  <MapPin className="w-6 h-6 text-accent" />
                </div>
                <h4 className="font-display text-xl font-bold text-foreground mb-4">Network Expansion</h4>
                <p className="text-muted-foreground mb-4">
                  Establish network of ~500 Shell-branded fuel stations throughout Saudi Arabia
                </p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li><strong>Phase 1:</strong> Major urban centers (Riyadh, Jeddah, Dammam)</li>
                  <li><strong>Phase 2:</strong> Secondary cities and provincial capitals</li>
                  <li><strong>Phase 3:</strong> Highway corridors and intercity routes</li>
                  <li><strong>Phase 4:</strong> Rural and emerging areas</li>
                </ul>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-elegant">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                  <ShoppingCart className="w-6 h-6 text-accent" />
                </div>
                <h4 className="font-display text-xl font-bold text-foreground mb-4">Customer-Centric Services</h4>
                <p className="text-muted-foreground mb-4">
                  Position Shell gas stations as the preferred destination for motorists
                </p>
                <div className="space-y-3 text-sm">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Fuel className="w-4 h-4 text-accent" />
                    <span>Premium fuel grades & alternatives</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <ShoppingCart className="w-4 h-4 text-accent" />
                    <span>Convenience retail & provisions</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Coffee className="w-4 h-4 text-accent" />
                    <span>Food & beverage services</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-elegant">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                  <TrendingUp className="w-6 h-6 text-accent" />
                </div>
                <h4 className="font-display text-xl font-bold text-foreground mb-4">Market Leadership</h4>
                <p className="text-muted-foreground mb-4">
                  Become the leading brand in Saudi Arabia's retail fuel sector
                </p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Digital payment systems & mobile app</li>
                  <li>• Shell global operational standards</li>
                  <li>• Leveraging global brand equity</li>
                  <li>• Reliable partnerships & consistency</li>
                </ul>
              </div>
            </div>
          </motion.div>

          {/* ATTS */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-2xl p-8 shadow-elegant"
          >
            <h3 className="font-display text-2xl font-bold text-foreground mb-6">
              Advanced Triad Turbine Services (ATTS)
            </h3>
            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div>
                <h4 className="font-semibold text-foreground mb-4">Company Profile</h4>
                <ul className="space-y-2 text-muted-foreground">
                  <li><strong>Established:</strong> 2005</li>
                  <li><strong>Specialization:</strong> Integrated Facilities Solutions for power and water treatment sectors</li>
                  <li><strong>Headquarters:</strong> Saudi Arabia</li>
                  <li><strong>Operational Footprint:</strong> 4 strategically located branches across the Kingdom</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-4">Strategic Positioning</h4>
                <p className="text-muted-foreground">
                  ATTS provides services supporting utilities that power and sustain Saudi Arabia's industrial 
                  facilities, residential developments, Vision 2030 mega-projects (NEOM, Red Sea Project, Qiddiya), 
                  government infrastructure, and private sector operations.
                </p>
              </div>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-muted/30 rounded-lg p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Building className="w-6 h-6 text-accent" />
                  <h5 className="font-semibold text-foreground">Power Plant Services</h5>
                </div>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Inspection and overhaul</li>
                  <li>• OEM spare parts sales</li>
                  <li>• Generation troubleshooting</li>
                  <li>• Life assessments</li>
                </ul>
              </div>
              <div className="bg-muted/30 rounded-lg p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Settings className="w-6 h-6 text-accent" />
                  <h5 className="font-semibold text-foreground">Diesel Engine Services</h5>
                </div>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Repair and maintenance</li>
                  <li>• Emergency response</li>
                  <li>• Preventive maintenance</li>
                  <li>• Performance optimization</li>
                </ul>
              </div>
              <div className="bg-muted/30 rounded-lg p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Wrench className="w-6 h-6 text-accent" />
                  <h5 className="font-semibold text-foreground">Specialty Services</h5>
                </div>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Specialty chemicals</li>
                  <li>• Fuel additives</li>
                  <li>• Water treatment</li>
                  <li>• Utility applications</li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Technology Division */}
      <section className="py-20 bg-background">
        <div className="container-elegant">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-16"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
              <Cpu className="w-4 h-4" />
              Technology Division
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
              Systems Networks Company (SNC)
            </h2>
          </motion.div>

          {/* SNC Profile */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-2xl p-8 shadow-elegant mb-12"
          >
            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div>
                <h3 className="font-display text-xl font-bold text-foreground mb-4">Company Profile</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li><strong>Established:</strong> 2000</li>
                  <li><strong>Specialization:</strong> Product-independent systems integrator</li>
                  <li><strong>Client Base:</strong> Government, defense, healthcare, enterprise sectors</li>
                  <li><strong>Track Record:</strong> 20+ years continuous operations</li>
                </ul>
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-foreground mb-4">Competitive Advantage</h3>
                <p className="text-muted-foreground mb-4">
                  <strong>Product-Independent Approach:</strong> SNC is not locked into specific vendors—we 
                  select best-of-breed solutions for each client requirement with no vendor bias or lock-in.
                </p>
                <p className="text-muted-foreground">
                  20+ years serving Saudi government ministries and defense entities demonstrates security 
                  clearances, regulatory compliance expertise, and long-term relationship management.
                </p>
              </div>
            </div>

            <h4 className="font-display text-xl font-bold text-foreground mb-6">Core Business Areas</h4>
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="bg-muted/30 rounded-lg p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Network className="w-6 h-6 text-accent" />
                  <h5 className="font-semibold text-foreground">Networking Solutions</h5>
                </div>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Network design and architecture</li>
                  <li>• LAN/WAN deployment</li>
                  <li>• Wireless solutions</li>
                  <li>• SD-WAN and cloud connectivity</li>
                </ul>
              </div>
              <div className="bg-muted/30 rounded-lg p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Server className="w-6 h-6 text-accent" />
                  <h5 className="font-semibold text-foreground">Systems & Data Centers</h5>
                </div>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Data center design and deployment</li>
                  <li>• Server infrastructure</li>
                  <li>• Virtualization</li>
                  <li>• Disaster recovery</li>
                </ul>
              </div>
              <div className="bg-muted/30 rounded-lg p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Shield className="w-6 h-6 text-accent" />
                  <h5 className="font-semibold text-foreground">Cybersecurity</h5>
                </div>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Security assessment</li>
                  <li>• Threat detection</li>
                  <li>• Security operations center (SOC)</li>
                  <li>• Incident response</li>
                </ul>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-muted/30 rounded-lg p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Phone className="w-6 h-6 text-accent" />
                  <h5 className="font-semibold text-foreground">IP Communications</h5>
                </div>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Voice over IP (VoIP) systems</li>
                  <li>• Unified communications</li>
                  <li>• Video conferencing</li>
                  <li>• Contact center solutions</li>
                </ul>
              </div>
              <div className="bg-muted/30 rounded-lg p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Heart className="w-6 h-6 text-accent" />
                  <h5 className="font-semibold text-foreground">Healthcare IT Solutions</h5>
                </div>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Disease registry systems</li>
                  <li>• HIS device integration</li>
                  <li>• Digital pathology platforms</li>
                  <li>• Telemedicine infrastructure</li>
                </ul>
              </div>
            </div>
          </motion.div>

          {/* Hakeem Care */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-8">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
                <Heart className="w-4 h-4" />
                Health Tech Platform
              </span>
              <h3 className="font-display text-2xl md:text-3xl font-bold text-foreground">
                Hakeem Care
              </h3>
            </div>

            <div className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-2xl p-8 border border-accent/10 mb-8">
              <div className="grid md:grid-cols-2 gap-8 mb-8">
                <div>
                  <h4 className="font-semibold text-foreground mb-4">Company Profile</h4>
                  <ul className="space-y-2 text-muted-foreground">
                    <li><strong>Founded:</strong> Home-grown Saudi tech startup</li>
                    <li><strong>Mission:</strong> Catalyze the evolution of healthcare sector in Saudi Arabia through technology</li>
                    <li><strong>Platform:</strong> Seamless digital application merging healthcare services with innovative technology</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-4">Technology Platform</h4>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• Mobile app (iOS and Android)</li>
                    <li>• Web portal for desktop access</li>
                    <li>• Secure patient data storage</li>
                    <li>• Integration with MOH systems</li>
                    <li>• Arabic and English language support</li>
                  </ul>
                </div>
              </div>

              <h4 className="font-display text-xl font-bold text-foreground mb-6">Core Capabilities</h4>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-white rounded-lg p-6">
                  <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                    <Video className="w-5 h-5 text-accent" />
                  </div>
                  <h5 className="font-semibold text-foreground mb-2">Telemedicine</h5>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li>• Video consultations</li>
                    <li>• E-prescriptions</li>
                    <li>• Medical records</li>
                    <li>• Follow-up scheduling</li>
                  </ul>
                </div>
                <div className="bg-white rounded-lg p-6">
                  <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                    <Activity className="w-5 h-5 text-accent" />
                  </div>
                  <h5 className="font-semibold text-foreground mb-2">Chronic Care</h5>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li>• Remote monitoring</li>
                    <li>• Vital signs tracking</li>
                    <li>• Medication reminders</li>
                    <li>• Health coaching</li>
                  </ul>
                </div>
                <div className="bg-white rounded-lg p-6">
                  <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                    <Home className="w-5 h-5 text-accent" />
                  </div>
                  <h5 className="font-semibold text-foreground mb-2">Home Healthcare</h5>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li>• Nurse home visits</li>
                    <li>• Physiotherapy</li>
                    <li>• Post-operative care</li>
                    <li>• Lab sample collection</li>
                  </ul>
                </div>
                <div className="bg-white rounded-lg p-6">
                  <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                    <Calendar className="w-5 h-5 text-accent" />
                  </div>
                  <h5 className="font-semibold text-foreground mb-2">Appointment Booking</h5>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li>• EMC, Al-Manar, MRC Cure</li>
                    <li>• Real-time availability</li>
                    <li>• Shared medical records</li>
                    <li>• Coordinated care</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Patient Journey */}
            <div className="bg-white rounded-2xl p-8 shadow-elegant">
              <h4 className="font-display text-xl font-bold text-foreground mb-6">
                Asyad Healthcare Ecosystem Integration
              </h4>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                {[
                  { step: "1", title: "Telemedicine", subtitle: "Hakeem Care", desc: "Virtual doctor visit" },
                  { step: "2", title: "Diagnostic", subtitle: "Swiss Lab", desc: "Sample collection" },
                  { step: "3", title: "Specialized", subtitle: "EMC / Al-Manar", desc: "In-person care" },
                  { step: "4", title: "Pharmaceutical", subtitle: "Deef Pharma", desc: "Prescription fulfillment" },
                  { step: "5", title: "Follow-Up", subtitle: "Hakeem Care", desc: "Remote monitoring" },
                ].map((item, index) => (
                  <div key={index} className="text-center">
                    <div className="w-10 h-10 bg-accent text-white rounded-full flex items-center justify-center mx-auto mb-3 font-bold">
                      {item.step}
                    </div>
                    <h5 className="font-semibold text-foreground text-sm">{item.title}</h5>
                    <p className="text-xs text-accent font-medium">{item.subtitle}</p>
                    <p className="text-xs text-muted-foreground mt-1">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Vision 2030 Alignment */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container-elegant">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
              Vision 2030 Alignment
            </h2>
            <p className="text-primary-foreground/80 max-w-2xl mx-auto">
              Pillar: Energy Sector Transformation | Digital Economy | Quality of Life
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {[
              {
                title: "500 Shell Stations Planned",
                description: "Elevating customer experience, operational standards, convenience retail sector growth. Private sector participation in fuel retail.",
                category: "Energy"
              },
              {
                title: "ATTS Power & Water Services",
                description: "Supporting utilities for Vision 2030 mega-projects. Infrastructure reliability enabling industrial and residential growth.",
                category: "Energy"
              },
              {
                title: "SNC Cybersecurity & IT",
                description: "Protecting government, defense, and enterprise systems. Digital economy development and national security infrastructure.",
                category: "Technology"
              },
              {
                title: "Healthcare IT Platforms",
                description: "HIS integration, telemedicine, digital pathology enabling MOH digitization priorities.",
                category: "Technology"
              },
              {
                title: "Hakeem Care Platform",
                description: "Remote monitoring and chronic care support reducing burden on physical facilities. Digital economy growth.",
                category: "Health Tech"
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-primary-foreground/10 rounded-xl p-6 border border-primary-foreground/20"
              >
                <span className="text-xs font-medium text-accent-light uppercase tracking-wider">
                  {item.category}
                </span>
                <h3 className="font-display text-lg font-bold mt-2 mb-3">{item.title}</h3>
                <p className="text-sm text-primary-foreground/70">{item.description}</p>
              </motion.div>
            ))}
          </div>

          {/* Metrics */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {[
              { value: "500", label: "Shell Stations", sublabel: "Planned" },
              { value: "4", label: "ATTS Branches", sublabel: "Power & Water" },
              { value: "20+", label: "Years", sublabel: "SNC IT Services" },
              { value: "Operational", label: "Telemedicine", sublabel: "Hakeem Care" },
            ].map((metric, index) => (
              <div key={index} className="text-center p-6 bg-primary-foreground/5 rounded-lg">
                <div className="font-display text-3xl font-bold text-accent-light">{metric.value}</div>
                <div className="text-sm font-semibold uppercase tracking-wider mt-1">{metric.label}</div>
                <div className="text-xs text-primary-foreground/60 mt-1">{metric.sublabel}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Closing Statement */}
      <section className="py-20 bg-background">
        <div className="container-elegant">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
              Closing Statement
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Asyad's Energy & Technology portfolio bridges Saudi Arabia's traditional strengths 
              (energy infrastructure) with its future ambitions (digital economy, health tech innovation).
            </p>
            <p className="text-lg text-muted-foreground mb-12 leading-relaxed">
              Whether deploying Shell's global brand across 500 fuel stations, protecting critical IT 
              infrastructure through SNC, or expanding healthcare access via Hakeem Care, Asyad is 
              operationally engaged in Vision 2030's most transformative sectors.
            </p>
            <p className="text-xl font-semibold text-foreground italic">
              We don't just talk about transformation. We build it.
            </p>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-muted/30">
        <div className="container-elegant">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
              Ready to Explore Energy & Technology Opportunities?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-10">
              Whether you're looking to partner in fuel retail, IT infrastructure, or health tech innovation, 
              Asyad brings decades of operational discipline and global partnerships.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-accent hover:bg-accent-dark text-black font-semibold px-8 py-6 text-lg shadow-gold"
              >
                Discuss Energy & Technology Opportunities
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-foreground text-black hover:bg-foreground hover:text-white px-8 py-6 text-lg font-semibold"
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
