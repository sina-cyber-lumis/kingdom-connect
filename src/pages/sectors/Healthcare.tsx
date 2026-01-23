import { motion } from "framer-motion";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { 
  Brain, 
  Bone, 
  Ear, 
  Eye, 
  Baby, 
  Scissors, 
  Heart, 
  Stethoscope, 
  Users, 
  Siren,
  Activity,
  FlaskConical,
  ScanLine,
  Ribbon,
  UserRound,
  Sparkles,
  Syringe,
  Pill,
  Apple,
  Video,
  FileText,
  HeartPulse,
  Home,
  Calendar,
  Building2,
  Landmark,
  Monitor,
  MapPin,
  CheckCircle2,
  ArrowRight
} from "lucide-react";
import healthcareHero from "@/assets/sectors/healthcare-hero.jpg";

const Healthcare = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${healthcareHero})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-primary/60" />
        </div>
        
        <div className="container-elegant relative z-10 py-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-primary-foreground mb-6">
              Advancing Healthcare Access and Quality Across Saudi Arabia
            </h1>
            <p className="text-xl md:text-2xl text-primary-foreground/90 mb-8">
              Comprehensive medical centers. Pharmaceutical manufacturing. Diagnostic lab expansion. Value-based healthcare delivery.
            </p>
            <div className="flex flex-wrap gap-4 text-sm md:text-base text-primary-foreground/80 font-medium">
              <span className="border-r border-primary-foreground/30 pr-4">35+ DOCTORS</span>
              <span className="border-r border-primary-foreground/30 pr-4">24 DAILY SURGERIES</span>
              <span className="border-r border-primary-foreground/30 pr-4">3,000+ PATIENTS</span>
              <span>8 LABS + 12 CENTERS PLANNED</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-20 bg-background">
        <div className="container-elegant">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-8">
              Overview & Strategic Positioning
            </h2>
            <div className="prose prose-lg max-w-none text-muted-foreground">
              <p className="text-lg leading-relaxed mb-6">
                Asyad's healthcare portfolio spans comprehensive medical centers, pharmaceutical manufacturing and distribution, diagnostic lab services, and digital health platforms. Our approach is grounded in Value-Based Healthcare principles—maximizing patient outcomes and cost efficiency while expanding access to underserved populations.
              </p>
              <h3 className="text-2xl font-display font-semibold text-foreground mt-8 mb-4">Our Competitive Advantage</h3>
              <p className="text-lg leading-relaxed mb-6">
                <strong>Integrated care delivery.</strong> Asyad's healthcare entities (EMC, Al-Manar, MRC Cure, Swiss Lab, Hakeem Care) are designed to work together, creating seamless patient journeys from telemedicine consultation to diagnostic testing to specialized treatment to pharmaceutical fulfillment.
              </p>
              <div className="bg-secondary/50 rounded-xl p-6 my-8">
                <p className="text-base mb-4 font-medium text-foreground">What this means:</p>
                <ul className="space-y-2 text-muted-foreground">
                  <li>Patient sees one physician via Hakeem Care telemedicine</li>
                  <li>Diagnostic testing ordered → Swiss Lab home collection</li>
                  <li>Specialist consultation needed → appointment booked at EMC or Al-Manar with full records transferred</li>
                  <li>Prescription → fulfilled through Deef Pharmaceutical distribution network</li>
                  <li>Follow-up care → remote monitoring via Hakeem Care</li>
                </ul>
              </div>
              <p className="text-lg leading-relaxed">
                This integration differentiates us from fragmented healthcare providers and aligns with Vision 2030's emphasis on healthcare quality, accessibility, and efficiency.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Medical Centers Portfolio */}
      <section className="py-20 bg-secondary/30">
        <div className="container-elegant">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
              Medical Centers Portfolio
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Comprehensive, patient-centered clinical services across a wide range of specialties
            </p>
          </motion.div>

          {/* EMC & Al-Manar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-background rounded-2xl p-8 md:p-12 shadow-lg mb-12"
          >
            <h3 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-6">
              European Medical Center (EMC) & Al-Manar Specialized Medical Center
            </h3>
            <p className="text-lg text-muted-foreground mb-8">
              EMC and Al-Manar provide comprehensive, patient-centered clinical services across a wide range of specialties, aiming to be the preferred healthcare provider in Saudi Arabia. Operating as an integrated practice unit applying Value-Based Healthcare principles to maximize patient value through improved outcomes and cost efficiency.
            </p>

            <h4 className="text-xl font-semibold text-foreground mb-6">Specialties Offered</h4>
            
            {/* Neuroscience & Orthopedics */}
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="bg-secondary/50 rounded-xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                    <Brain className="w-6 h-6 text-accent" />
                  </div>
                  <h5 className="text-lg font-semibold text-foreground">Neuroscience</h5>
                </div>
                <ul className="space-y-2 text-muted-foreground">
                  <li>» Neurosurgery</li>
                  <li>» Neurological care and diagnosis</li>
                  <li>» Spine surgery</li>
                  <li>» Neurology consultations</li>
                </ul>
              </div>
              <div className="bg-secondary/50 rounded-xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                    <Bone className="w-6 h-6 text-accent" />
                  </div>
                  <h5 className="text-lg font-semibold text-foreground">Orthopedics</h5>
                </div>
                <ul className="space-y-2 text-muted-foreground">
                  <li>» Orthopedic surgery</li>
                  <li>» Joint replacement</li>
                  <li>» Sports medicine</li>
                  <li>» Rehabilitation services</li>
                </ul>
              </div>
            </div>

            {/* General Specialties Grid */}
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="bg-secondary/50 rounded-xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Ear className="w-8 h-8 text-accent" />
                  <h5 className="font-semibold text-foreground">ENT</h5>
                </div>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  <li>» Consultations</li>
                  <li>» Surgical procedures</li>
                  <li>» Hearing tests</li>
                </ul>
              </div>
              <div className="bg-secondary/50 rounded-xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Eye className="w-8 h-8 text-accent" />
                  <h5 className="font-semibold text-foreground">Ophthalmology</h5>
                </div>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  <li>» Vision care</li>
                  <li>» Cataract surgery</li>
                  <li>» LASIK and refractive surgery</li>
                </ul>
              </div>
              <div className="bg-secondary/50 rounded-xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Baby className="w-8 h-8 text-accent" />
                  <h5 className="font-semibold text-foreground">Pediatrics</h5>
                </div>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  <li>» Child healthcare</li>
                  <li>» Vaccinations</li>
                  <li>» Growth monitoring</li>
                </ul>
              </div>
              <div className="bg-secondary/50 rounded-xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Scissors className="w-8 h-8 text-accent" />
                  <h5 className="font-semibold text-foreground">General Surgery</h5>
                </div>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  <li>» Surgical procedures</li>
                  <li>» Minimally invasive surgery</li>
                  <li>» Post-operative care</li>
                </ul>
              </div>
              <div className="bg-secondary/50 rounded-xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Heart className="w-8 h-8 text-accent" />
                  <h5 className="font-semibold text-foreground">Cardiology</h5>
                </div>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  <li>» Heart disease diagnosis</li>
                  <li>» Treatment</li>
                  <li>» ECG and stress tests</li>
                </ul>
              </div>
              <div className="bg-secondary/50 rounded-xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Stethoscope className="w-8 h-8 text-accent" />
                  <h5 className="font-semibold text-foreground">Internal Medicine</h5>
                </div>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  <li>» Adult healthcare</li>
                  <li>» Chronic disease management</li>
                  <li>» Preventive care</li>
                </ul>
              </div>
            </div>

            {/* Family Medicine & Emergency */}
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="bg-secondary/50 rounded-xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Users className="w-8 h-8 text-accent" />
                  <h5 className="font-semibold text-foreground">Family Medicine</h5>
                </div>
                <ul className="space-y-1 text-muted-foreground">
                  <li>» Primary care for all ages</li>
                  <li>» Preventive medicine</li>
                  <li>» Health screenings</li>
                </ul>
              </div>
              <div className="bg-secondary/50 rounded-xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Siren className="w-8 h-8 text-accent" />
                  <h5 className="font-semibold text-foreground">Emergency Care</h5>
                </div>
                <ul className="space-y-1 text-muted-foreground">
                  <li>» 24/7 emergency services</li>
                  <li>» Trauma care</li>
                  <li>» Urgent care</li>
                </ul>
              </div>
            </div>

            {/* Support Services */}
            <h4 className="text-xl font-semibold text-foreground mb-6">Support Services</h4>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-accent/5 rounded-xl p-6 border border-accent/20">
                <Activity className="w-10 h-10 text-accent mb-4" />
                <h5 className="font-semibold text-foreground mb-2">Physiotherapy</h5>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  <li>» Rehabilitation programs</li>
                  <li>» Sports injury recovery</li>
                  <li>» Pain management</li>
                </ul>
              </div>
              <div className="bg-accent/5 rounded-xl p-6 border border-accent/20">
                <FlaskConical className="w-10 h-10 text-accent mb-4" />
                <h5 className="font-semibold text-foreground mb-2">Laboratory Services</h5>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  <li>» Blood tests and analysis</li>
                  <li>» Pathology services</li>
                  <li>» Microbiology</li>
                </ul>
              </div>
              <div className="bg-accent/5 rounded-xl p-6 border border-accent/20">
                <ScanLine className="w-10 h-10 text-accent mb-4" />
                <h5 className="font-semibold text-foreground mb-2">Advanced Radiology</h5>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  <li>» MRI, CT, X-ray</li>
                  <li>» Ultrasound</li>
                  <li>» DEXA bone density scans</li>
                </ul>
              </div>
            </div>
          </motion.div>

          {/* MRC Cure */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-background rounded-2xl p-8 md:p-12 shadow-lg"
          >
            <h3 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-6">
              Medical Reference Center (MRC Cure)
            </h3>
            <p className="text-lg text-muted-foreground mb-8">
              Located in Jeddah, Saudi Arabia. Healthcare provider dedicated to delivering high-quality and innovative medical care across various specialties.
            </p>

            <h4 className="text-xl font-semibold text-foreground mb-6">Medical Clinics</h4>
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="bg-secondary/50 rounded-xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Ribbon className="w-8 h-8 text-accent" />
                  <h5 className="font-semibold text-foreground">Treatment & Surgical Oncology</h5>
                </div>
                <ul className="space-y-1 text-muted-foreground">
                  <li>» Cancer diagnosis and staging</li>
                  <li>» Surgical oncology procedures</li>
                  <li>» Chemotherapy and radiation coordination</li>
                  <li>» Multidisciplinary cancer care teams</li>
                </ul>
              </div>
              <div className="bg-secondary/50 rounded-xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <UserRound className="w-8 h-8 text-accent" />
                  <h5 className="font-semibold text-foreground">Elder Care</h5>
                </div>
                <ul className="space-y-1 text-muted-foreground">
                  <li>» Geriatric medicine and consultations</li>
                  <li>» Chronic disease management</li>
                  <li>» Mobility and fall prevention</li>
                  <li>» Comprehensive senior health assessments</li>
                </ul>
              </div>
            </div>

            <div className="grid md:grid-cols-4 gap-4 mb-8">
              <div className="bg-secondary/50 rounded-xl p-5 text-center">
                <ScanLine className="w-8 h-8 text-accent mx-auto mb-2" />
                <h6 className="font-semibold text-foreground text-sm">Radiology</h6>
              </div>
              <div className="bg-secondary/50 rounded-xl p-5 text-center">
                <Baby className="w-8 h-8 text-accent mx-auto mb-2" />
                <h6 className="font-semibold text-foreground text-sm">Pediatrics</h6>
              </div>
              <div className="bg-secondary/50 rounded-xl p-5 text-center">
                <Users className="w-8 h-8 text-accent mx-auto mb-2" />
                <h6 className="font-semibold text-foreground text-sm">Family Medicine</h6>
              </div>
              <div className="bg-secondary/50 rounded-xl p-5 text-center">
                <Sparkles className="w-8 h-8 text-accent mx-auto mb-2" />
                <h6 className="font-semibold text-foreground text-sm">Cosmetic Dermatology</h6>
              </div>
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
              <div className="bg-primary text-primary-foreground rounded-xl p-6 text-center">
                <div className="text-3xl font-bold mb-2">24</div>
                <div className="text-sm opacity-90">Daily Surgeries</div>
              </div>
              <div className="bg-primary text-primary-foreground rounded-xl p-6 text-center">
                <div className="text-3xl font-bold mb-2">35</div>
                <div className="text-sm opacity-90">Doctors</div>
              </div>
              <div className="bg-primary text-primary-foreground rounded-xl p-6 text-center">
                <div className="text-3xl font-bold mb-2">675</div>
                <div className="text-sm opacity-90">Services</div>
              </div>
              <div className="bg-primary text-primary-foreground rounded-xl p-6 text-center">
                <div className="text-3xl font-bold mb-2">3,000+</div>
                <div className="text-sm opacity-90">Patients Served</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Pharmaceutical Portfolio */}
      <section className="py-20 bg-background">
        <div className="container-elegant">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
              Pharmaceutical Portfolio
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Domestic manufacturing and MENA region distribution
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-secondary/30 rounded-2xl p-8 md:p-12"
          >
            <h3 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-6">
              Deef Pharmaceutical Company
            </h3>
            <div className="flex flex-wrap gap-4 mb-8">
              <span className="bg-accent/10 text-accent px-4 py-2 rounded-full text-sm font-medium">
                <MapPin className="w-4 h-4 inline mr-1" /> Qassim, Saudi Arabia
              </span>
              <span className="bg-accent/10 text-accent px-4 py-2 rounded-full text-sm font-medium">
                MENA Distribution
              </span>
              <span className="bg-accent/10 text-accent px-4 py-2 rounded-full text-sm font-medium">
                Banaja Holdings Partnership
              </span>
            </div>

            <h4 className="text-xl font-semibold text-foreground mb-6">Product Portfolio</h4>
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="bg-background rounded-xl p-6">
                <Syringe className="w-10 h-10 text-accent mb-4" />
                <h5 className="font-semibold text-foreground mb-3">Prescription Medications</h5>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  <li>» Chronic disease medications</li>
                  <li>» Acute care pharmaceuticals</li>
                  <li>» Specialty medications</li>
                </ul>
              </div>
              <div className="bg-background rounded-xl p-6">
                <Pill className="w-10 h-10 text-accent mb-4" />
                <h5 className="font-semibold text-foreground mb-3">Over-the-Counter Products</h5>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  <li>» Pain relievers and fever reducers</li>
                  <li>» Cold and flu medications</li>
                  <li>» Digestive health products</li>
                </ul>
              </div>
              <div className="bg-background rounded-xl p-6">
                <Apple className="w-10 h-10 text-accent mb-4" />
                <h5 className="font-semibold text-foreground mb-3">Wellness & Supplements</h5>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  <li>» Multivitamins for various age groups</li>
                  <li>» Mineral supplements</li>
                  <li>» Nutritional support products</li>
                </ul>
              </div>
            </div>

            <h4 className="text-xl font-semibold text-foreground mb-4">Product Forms</h4>
            <div className="flex flex-wrap gap-3">
              <span className="bg-primary/10 text-primary px-4 py-2 rounded-lg text-sm">Antiseptics</span>
              <span className="bg-primary/10 text-primary px-4 py-2 rounded-lg text-sm">Oral Liquids</span>
              <span className="bg-primary/10 text-primary px-4 py-2 rounded-lg text-sm">Semi-Solids</span>
              <span className="bg-primary/10 text-primary px-4 py-2 rounded-lg text-sm">Solid Dosages</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Diagnostic Services - Swiss Lab */}
      <section className="py-20 bg-secondary/30">
        <div className="container-elegant">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
              Diagnostic Services
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Expanding diagnostic access across Saudi Arabia
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-background rounded-2xl p-8 md:p-12 shadow-lg"
          >
            <div className="flex items-start justify-between flex-wrap gap-6 mb-8">
              <div>
                <h3 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-4">
                  Swiss Lab
                </h3>
                <p className="text-lg text-muted-foreground max-w-2xl">
                  Startup incubated by Asyad, operations launched July 2024. Headquarters in Jeddah, specializing in diagnostic services (pathology).
                </p>
              </div>
              <div className="bg-accent text-accent-foreground px-6 py-3 rounded-xl text-center">
                <div className="text-2xl font-bold">3%</div>
                <div className="text-sm">Market Share Target (Y5)</div>
              </div>
            </div>

            <h4 className="text-xl font-semibold text-foreground mb-6">5-Year Expansion Plan</h4>
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="bg-secondary/50 rounded-xl p-6 border-l-4 border-accent">
                <h5 className="font-semibold text-foreground mb-3">Phase 1 (Years 1-2)</h5>
                <ul className="space-y-2 text-muted-foreground">
                  <li>» Jeddah: 2 labs + 3 collection centers</li>
                  <li>» Riyadh: 2 labs + 3 collection centers</li>
                </ul>
              </div>
              <div className="bg-secondary/50 rounded-xl p-6 border-l-4 border-accent/70">
                <h5 className="font-semibold text-foreground mb-3">Phase 2 (Years 3-4)</h5>
                <ul className="space-y-2 text-muted-foreground">
                  <li>» Dammam: 1 lab + 2 collection centers</li>
                  <li>» Madinah: 1 lab + 1 collection center</li>
                  <li>» Makkah: 1 lab + 1 collection center</li>
                </ul>
              </div>
              <div className="bg-secondary/50 rounded-xl p-6 border-l-4 border-accent/50">
                <h5 className="font-semibold text-foreground mb-3">Phase 3 (Year 5)</h5>
                <ul className="space-y-2 text-muted-foreground">
                  <li>» Gizan: 1 lab + 1 collection center</li>
                  <li>» Tabuk: Collection centers</li>
                  <li>» Hail: Collection centers</li>
                </ul>
              </div>
            </div>

            <div className="bg-primary/5 rounded-xl p-6 border border-primary/20">
              <h5 className="font-semibold text-foreground mb-4">Total Footprint by Year 5</h5>
              <div className="flex flex-wrap gap-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-accent">8</div>
                  <div className="text-sm text-muted-foreground">Labs</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-accent">12</div>
                  <div className="text-sm text-muted-foreground">Collection Centers</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-accent">8</div>
                  <div className="text-sm text-muted-foreground">Cities Covered</div>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold text-foreground mt-8 mb-6">Target Segments</h4>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-secondary/50 rounded-xl p-6">
                <Building2 className="w-8 h-8 text-accent mb-3" />
                <h5 className="font-semibold text-foreground mb-2">B2C</h5>
                <p className="text-sm text-muted-foreground">Individual patients, families, walk-in customers, home testing services</p>
              </div>
              <div className="bg-secondary/50 rounded-xl p-6">
                <Building2 className="w-8 h-8 text-accent mb-3" />
                <h5 className="font-semibold text-foreground mb-2">B2B</h5>
                <p className="text-sm text-muted-foreground">Corporate wellness programs, occupational health, insurance companies</p>
              </div>
              <div className="bg-secondary/50 rounded-xl p-6">
                <Landmark className="w-8 h-8 text-accent mb-3" />
                <h5 className="font-semibold text-foreground mb-2">B2G</h5>
                <p className="text-sm text-muted-foreground">Government healthcare facilities, MOH contracts, public health programs</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Digital Health - Hakeem Care */}
      <section className="py-20 bg-background">
        <div className="container-elegant">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
              Digital Health
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Reshaping healthcare accessibility through technology
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-2xl p-8 md:p-12 border border-primary/10"
          >
            <h3 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-6">
              Hakeem Care
            </h3>
            <p className="text-lg text-muted-foreground mb-8 max-w-3xl">
              Home-grown Saudi tech platform reshaping healthcare accessibility through digital technology. Operational and expanding.
            </p>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="bg-background rounded-xl p-6 shadow-sm">
                <Video className="w-10 h-10 text-accent mb-4" />
                <h5 className="font-semibold text-foreground mb-3">Virtual Consultations</h5>
                <ul className="space-y-2 text-muted-foreground">
                  <li>» Video consultations with licensed physicians</li>
                  <li>» Text-based medical advice and triage</li>
                  <li>» Medical record access and review</li>
                  <li>» Consultation history tracking</li>
                </ul>
              </div>
              <div className="bg-background rounded-xl p-6 shadow-sm">
                <FileText className="w-10 h-10 text-accent mb-4" />
                <h5 className="font-semibold text-foreground mb-3">E-Prescriptions</h5>
                <ul className="space-y-2 text-muted-foreground">
                  <li>» Digital prescriptions sent to pharmacies</li>
                  <li>» Medication delivery coordination</li>
                  <li>» Prescription refill reminders</li>
                  <li>» Pharmacy network integration</li>
                </ul>
              </div>
              <div className="bg-background rounded-xl p-6 shadow-sm">
                <HeartPulse className="w-10 h-10 text-accent mb-4" />
                <h5 className="font-semibold text-foreground mb-3">Remote Patient Monitoring</h5>
                <ul className="space-y-2 text-muted-foreground">
                  <li>» Vital signs tracking</li>
                  <li>» Wearable device integration</li>
                  <li>» Alert system for abnormal readings</li>
                  <li>» Data sharing with providers</li>
                </ul>
              </div>
              <div className="bg-background rounded-xl p-6 shadow-sm">
                <Home className="w-10 h-10 text-accent mb-4" />
                <h5 className="font-semibold text-foreground mb-3">Home Care Coordination</h5>
                <ul className="space-y-2 text-muted-foreground">
                  <li>» Nurse home visits</li>
                  <li>» Physiotherapy sessions at home</li>
                  <li>» Post-operative care</li>
                  <li>» Lab sample collection at home</li>
                </ul>
              </div>
            </div>

            <div className="bg-background rounded-xl p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <Calendar className="w-8 h-8 text-accent" />
                <h5 className="font-semibold text-foreground">Seamless Booking with Asyad Medical Centers</h5>
              </div>
              <p className="text-muted-foreground">
                Integrated scheduling with EMC, Al-Manar, MRC Cure. Real-time appointment availability, medical records automatically shared, coordinated care between telemedicine and in-person visits.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Integrated Healthcare Platform */}
      <section className="py-20 bg-secondary/30">
        <div className="container-elegant">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
              Integrated Healthcare Platform
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              The Asyad Healthcare Journey
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-background rounded-2xl p-8 md:p-12 shadow-lg"
          >
            <div className="grid md:grid-cols-6 gap-4 mb-12">
              {[
                { step: "1", title: "Telemedicine", desc: "Hakeem Care Virtual doctor visit", icon: Video },
                { step: "2", title: "Diagnostic", desc: "Swiss Lab Home or lab sample", icon: FlaskConical },
                { step: "3", title: "Specialist", desc: "EMC / Al-Manar / MRC Cure", icon: Stethoscope },
                { step: "4", title: "Treatment", desc: "Surgery at medical center", icon: Scissors },
                { step: "5", title: "Pharmaceutical", desc: "Deef Pharma Prescription delivery", icon: Pill },
                { step: "6", title: "Follow-up", desc: "Hakeem Care Remote monitoring", icon: Monitor },
              ].map((item, index) => (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4 relative">
                    <item.icon className="w-8 h-8 text-accent" />
                    <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-accent text-accent-foreground text-xs flex items-center justify-center font-bold">
                      {item.step}
                    </span>
                  </div>
                  <h5 className="font-semibold text-foreground text-sm mb-1">{item.title}</h5>
                  <p className="text-xs text-muted-foreground">{item.desc}</p>
                  {index < 5 && (
                    <ArrowRight className="w-5 h-5 text-accent/50 mx-auto mt-4 hidden md:block" />
                  )}
                </div>
              ))}
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-secondary/50 rounded-xl p-6">
                <h5 className="font-semibold text-foreground mb-4">For Patients</h5>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                    <span>Seamless care coordination (no fragmentation)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                    <span>Integrated medical records (no repetition)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                    <span>Convenient access (telemedicine, home services, clinic visits)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                    <span>Comprehensive services all connected</span>
                  </li>
                </ul>
              </div>
              <div className="bg-secondary/50 rounded-xl p-6">
                <h5 className="font-semibold text-foreground mb-4">For Vision 2030</h5>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                    <span>Demonstration of integrated, patient-centered care model</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                    <span>Efficient use of healthcare resources</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                    <span>Private sector innovation in healthcare delivery</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                    <span>Technology-enabled accessibility expansion</span>
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Vision 2030 Alignment */}
      <section className="py-20 bg-background">
        <div className="container-elegant">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
              Vision 2030 Alignment
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Healthcare Transformation | Quality of Life | Pharmaceutical Localization
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {[
              { title: "Medical Centers", desc: "35+ doctors, 24 daily surgeries, 3,000+ patients served. Value-Based Healthcare model improving outcomes and cost efficiency.", icon: Stethoscope },
              { title: "Pharmaceutical", desc: "Domestic manufacturing capacity in Qassim. MENA distribution network supporting pharmaceutical localization.", icon: Pill },
              { title: "Diagnostic Services", desc: "8 labs + 12 collection centers planned across 8 cities. 3% market share target by Year 5.", icon: FlaskConical },
              { title: "Health Tech", desc: "Telemedicine & remote monitoring expanding healthcare access. Integration with Asyad medical centers.", icon: Monitor },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-secondary/30 rounded-xl p-6 border border-border"
              >
                <item.icon className="w-10 h-10 text-accent mb-4" />
                <h4 className="font-semibold text-foreground mb-2">{item.title}</h4>
                <p className="text-muted-foreground">{item.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            <div className="bg-primary text-primary-foreground rounded-xl p-6 text-center">
              <div className="text-3xl font-bold mb-2">35+</div>
              <div className="text-sm opacity-90">Doctors</div>
            </div>
            <div className="bg-primary text-primary-foreground rounded-xl p-6 text-center">
              <div className="text-3xl font-bold mb-2">24</div>
              <div className="text-sm opacity-90">Daily Surgeries</div>
            </div>
            <div className="bg-primary text-primary-foreground rounded-xl p-6 text-center">
              <div className="text-3xl font-bold mb-2">3,000+</div>
              <div className="text-sm opacity-90">Patients Served</div>
            </div>
            <div className="bg-primary text-primary-foreground rounded-xl p-6 text-center">
              <div className="text-3xl font-bold mb-2">8+12</div>
              <div className="text-sm opacity-90">Labs & Centers Planned</div>
            </div>
          </div>

          {/* Strategic Initiatives */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-secondary/30 rounded-xl p-8"
          >
            <h4 className="text-xl font-semibold text-foreground mb-6">Strategic Initiatives Supported</h4>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                "MOH Healthcare Accessibility: Medical centers, diagnostic labs expanding to 8 cities, telemedicine reaching underserved regions",
                "Private Sector Healthcare Delivery: Demonstrating private sector's capacity to deliver quality care",
                "Pharmaceutical Localization: Domestic manufacturing (Deef in Qassim), supply chain resilience",
                "Healthcare Digitization: Telemedicine platform, integrated EMR, remote monitoring",
                "Employment & Saudization: Jobs across medical centers, labs, pharmaceutical manufacturing",
                "Quality of Life: Accessible, high-quality healthcare improving patient outcomes"
              ].map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                  <span className="text-muted-foreground">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container-elegant">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
              Ready to Discuss Healthcare & Pharmaceutical Opportunities?
            </h2>
            <p className="text-xl text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
              Asyad's healthcare portfolio is built on a simple conviction: healthcare should be accessible, high-quality, and patient-centered. Less talk. More delivery.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-black font-semibold">
                Discuss Healthcare Opportunities
              </Button>
              <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                Download Healthcare Portfolio Overview
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Healthcare;
