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
  ArrowRight,
  Shield
} from "lucide-react";
import healthcareHero from "@/assets/sectors/healthcare-hero.jpg";
import emcBuilding from "@/assets/healthcare/emc-building.jpg";
import emcClinical1 from "@/assets/healthcare/emc-clinical-1.jpg";
import emcClinical2 from "@/assets/healthcare/emc-clinical-2.jpg";
import emcCare1 from "@/assets/healthcare/emc-care-1.jpg";
import emcCare2 from "@/assets/healthcare/emc-care-2.jpg";
import emcCare3 from "@/assets/healthcare/emc-care-3.jpg";
import deefBlister from "@/assets/healthcare/deef-blister-packing.jpg";
import deefLeaflet from "@/assets/healthcare/deef-leaflet-folding.jpg";
import deefLiquid from "@/assets/healthcare/deef-liquid-compounding.jpg";
import swissLab1 from "@/assets/healthcare/swisslab-1.jpg";
import swissLab2 from "@/assets/healthcare/swisslab-2.jpg";
import swissLab3 from "@/assets/healthcare/swisslab-3.jpg";
// Additional EMC imagery
import emcExteriorDay from "@/assets/healthcare/emc-exterior-day.jpg";
import emcReceptionMain from "@/assets/healthcare/emc-reception-main.jpg";
import emcReceptionWide from "@/assets/healthcare/emc-reception-wide.jpg";
import emcLobby from "@/assets/healthcare/emc-lobby.jpg";
import emcLobbySecondary from "@/assets/healthcare/emc-lobby-secondary.jpg";
import emcCorridor from "@/assets/healthcare/emc-corridor.jpg";
import emcExamRoom from "@/assets/healthcare/emc-exam-room.jpg";
import emcExamSkylight from "@/assets/healthcare/emc-exam-skylight.jpg";
import emcMriRoom from "@/assets/healthcare/emc-mri-room.jpg";
import emcMriCloseup from "@/assets/healthcare/emc-mri-closeup.jpg";
import emcSurgicalSuite from "@/assets/healthcare/emc-surgical-suite.jpg";
import emcErBay from "@/assets/healthcare/emc-er-bay.jpg";
import emcEntEquipment from "@/assets/healthcare/emc-ent-equipment.jpg";
import emcRehabGym from "@/assets/healthcare/emc-rehab-gym.jpg";
import emcPhysiotherapy from "@/assets/healthcare/emc-physiotherapy.jpg";
// Additional Deef imagery
import deefManufacturingTanks from "@/assets/healthcare/deef-manufacturing-tanks.jpg";
import deefPackagingLine from "@/assets/healthcare/deef-packaging-line.jpg";
// Additional Swiss Lab imagery
import swissLabSampleCollection from "@/assets/healthcare/swisslab-sample-collection.jpg";
import swissLabPathologySlides from "@/assets/healthcare/swisslab-pathology-slides.jpg";
import swissLabBiosafetyBench from "@/assets/healthcare/swisslab-biosafety-bench.jpg";
import swissLabMicroscopy from "@/assets/healthcare/swisslab-microscopy.jpg";
import swissLabTestTubes from "@/assets/healthcare/swisslab-test-tubes.jpg";

const Healthcare = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${emcBuilding})` }}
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
              Multi-specialty medical center. Pharmaceutical manufacturing. Diagnostic expansion. Digital health platform.
            </p>
            <div className="flex flex-wrap gap-4 text-sm md:text-base text-primary-foreground/80 font-medium">
              <span className="border-r border-primary-foreground/30 pr-4">35+ DOCTORS</span>
              <span className="border-r border-primary-foreground/30 pr-4">24 DAILY SURGERIES</span>
              <span className="border-r border-primary-foreground/30 pr-4">3,000+ PATIENTS</span>
              <span>TELEMEDICINE PLATFORM</span>
            </div>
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
              className="text-3xl md:text-4xl font-display font-bold text-foreground mb-8"
            >
              Overview & Strategic Positioning
            </motion.h2>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-lg text-muted-foreground mb-8 leading-relaxed"
            >
              Asyad's Healthcare & Pharmaceutical sector delivers integrated healthcare services across medical care delivery (European Medical Center), pharmaceutical manufacturing and distribution (Deef Pharmaceutical), diagnostic services (Swiss Lab), and digital health (Hakeem Care).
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
              <p className="text-foreground font-semibold mb-4">Integrated Healthcare Platform.</p>
              <div className="grid md:grid-cols-2 gap-3 mb-6">
                {[
                  "Medical Care: European Medical Center (multi-specialty)",
                  "Pharmaceuticals: Deef Pharmaceutical (manufacturing, MENA distribution)",
                  "Diagnostics: Swiss Lab (8 labs + 12 collection centers planned)",
                  "Digital Health: Hakeem Care (telemedicine platform)"
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-2 text-muted-foreground">
                    <CheckCircle2 className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* What this means */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="bg-secondary/50 rounded-2xl p-8 mb-8"
            >
              <p className="text-base mb-4 font-medium text-foreground">What this means:</p>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <ArrowRight className="w-4 h-4 text-accent mt-1 shrink-0" />
                  <span>Patients can consult a doctor seamlessly through Hakeem Care's telemedicine service</span>
                </li>
                <li className="flex items-start gap-2">
                  <ArrowRight className="w-4 h-4 text-accent mt-1 shrink-0" />
                  <span>Diagnostic testing ordered → Swiss Lab home collection</span>
                </li>
                <li className="flex items-start gap-2">
                  <ArrowRight className="w-4 h-4 text-accent mt-1 shrink-0" />
                  <span>Specialist consultation needed → appointment booked at EMC with full records transferred</span>
                </li>
                <li className="flex items-start gap-2">
                  <ArrowRight className="w-4 h-4 text-accent mt-1 shrink-0" />
                  <span>Prescription → fulfilled through Deef Pharmaceutical distribution network</span>
                </li>
                <li className="flex items-start gap-2">
                  <ArrowRight className="w-4 h-4 text-accent mt-1 shrink-0" />
                  <span>Follow-up care → remote monitoring via Hakeem Care</span>
                </li>
              </ul>
              <p className="text-muted-foreground mt-4">
                This integration differentiates us from fragmented healthcare providers and aligns with Vision 2030's emphasis on healthcare quality, accessibility, and efficiency.
              </p>
            </motion.div>

            {/* Market Context */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="bg-primary/5 rounded-2xl p-8"
            >
              <h3 className="font-display text-xl font-bold text-foreground mb-6">Market Context</h3>
              <p className="text-muted-foreground mb-6">Saudi Arabia's healthcare sector is experiencing rapid growth and transformation:</p>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-foreground mb-3">Vision 2030 Healthcare Objectives</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    {["Increase private sector participation in healthcare delivery", "Expand primary care access (particularly in underserved regions)", "Improve specialized care quality and reduce medical tourism", "Achieve healthcare sector targets (life expectancy, disease prevention, quality metrics)"].map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-3">MOH Priorities</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    {["Healthcare digitization and telemedicine adoption", "Diagnostic capacity expansion (labs and imaging)", "Value-Based Healthcare implementation (outcomes over volume)", "Saudization and healthcare workforce development"].map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-3">Pharmaceutical Localization</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    {["Reduce import dependency for essential medications", "Build domestic manufacturing and distribution capability", "Ensure pharmaceutical supply chain resilience"].map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-3">Demographic Drivers</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    {["Growing population requiring expanded healthcare capacity", "Aging population with chronic disease management needs", "Rising health awareness and demand for quality care"].map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════ */}
      {/* EUROPEAN MEDICAL CENTER (EMC) */}
      {/* ═══════════════════════════════════════════════════════ */}
      <section className="py-12 lg:py-16 bg-secondary/30">
        <div className="container-elegant">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-accent font-semibold tracking-wider uppercase text-sm">Medical Centers Portfolio</span>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mt-4">
              European Medical Center (EMC)
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-card rounded-2xl shadow-card overflow-hidden"
          >
            <div className="bg-accent p-8">
              <h3 className="font-display text-2xl font-bold text-foreground mb-2">European Medical Center</h3>
              <p className="text-foreground">Leading healthcare group in Jeddah | ICHOM-accredited Value-Based Healthcare provider</p>
            </div>

            <div className="p-8">
              {/* Overview */}
              <div className="bg-primary/5 rounded-xl p-6 mb-8">
                <p className="text-muted-foreground mb-4">
                  European Medical Centre (EMC) is a leading healthcare group in Jeddah, Saudi Arabia, delivering high-quality, patient-centered care across multiple specialties — including advanced surgical services.
                </p>
                <p className="text-muted-foreground mb-4">
                  At EMC, we combine clinical excellence, advanced medical technology, and a multidisciplinary approach to ensure every patient receives the right care, at the right time — with a strong focus on outcomes that truly matter to patients.
                </p>
                <p className="text-muted-foreground mb-4">
                  As an ICHOM-accredited Value-Based Healthcare provider, EMC is committed to measuring outcomes, continuously improving care, and delivering results that are meaningful, transparent, and aligned with international best practices.
                </p>
                <p className="text-muted-foreground">
                  <strong className="text-foreground">Mission:</strong> "Cure with Care" — We put our patients at the heart of our care delivery, focusing on their satisfaction and active engagement in their personalized medical care plan.
                </p>
              </div>

              {/* Specialties - Neuroscience & Orthopedics */}
              <h4 className="text-xl font-semibold text-foreground mb-6">Specialties Offered</h4>
              <p className="text-accent font-semibold tracking-wider uppercase text-sm mb-4">Neuroscience & Orthopedics</p>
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

              {/* General Specialties */}
              <p className="text-accent font-semibold tracking-wider uppercase text-sm mb-4">General Specialties</p>
              <div className="grid md:grid-cols-3 gap-6 mb-8">
                <div className="bg-secondary/50 rounded-xl p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Ear className="w-8 h-8 text-accent" />
                    <h5 className="font-semibold text-foreground">ENT (Ear, Nose, Throat)</h5>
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
                    <li>» Pediatric specialists</li>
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
                    <li>» Heart disease diagnosis and treatment</li>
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
                    <h5 className="font-semibold text-foreground">Fast Trak Emergency Care</h5>
                  </div>
                  <ul className="space-y-1 text-muted-foreground">
                    <li>» 24/7 emergency services</li>
                    <li>» Trauma care</li>
                    <li>» Urgent care</li>
                  </ul>
                </div>
              </div>

              {/* Support Services */}
              <p className="text-accent font-semibold tracking-wider uppercase text-sm mb-4">Support Services</p>
              <div className="grid md:grid-cols-3 gap-6 mb-8">
                <div className="bg-accent/5 rounded-xl p-6 border border-accent/20">
                  <Activity className="w-10 h-10 text-accent mb-4" />
                  <h5 className="font-semibold text-foreground mb-2">Physiotherapy</h5>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li>» Rehabilitation programs</li>
                    <li>» Sports injury recovery</li>
                    <li>» Post-surgical rehabilitation</li>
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
                    <li>» Clinical chemistry</li>
                  </ul>
                </div>
                <div className="bg-accent/5 rounded-xl p-6 border border-accent/20">
                  <ScanLine className="w-10 h-10 text-accent mb-4" />
                  <h5 className="font-semibold text-foreground mb-2">Advanced Radiology</h5>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li>» MRI (Magnetic Resonance Imaging)</li>
                    <li>» CT scans</li>
                    <li>» X-ray & Ultrasound</li>
                    <li>» DEXA bone density scans</li>
                  </ul>
                </div>
              </div>

              {/* Patient Experience */}
              <div className="bg-accent/10 border border-accent/20 rounded-xl p-6 mb-8">
                <h4 className="font-display text-lg font-bold text-foreground mb-4">Patient Experience: Integrated Practice Unit</h4>
                <p className="text-muted-foreground mb-4">EMC operates as an integrated practice unit, reducing fragmentation and improving coordination:</p>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
                  {[
                    { step: "1", title: "Initial Consultation", desc: "Primary care physician assessment" },
                    { step: "2", title: "Diagnostic Testing", desc: "Lab work or imaging on-site" },
                    { step: "3", title: "Specialist Consultation", desc: "Referral to specialist (same facility)" },
                    { step: "4", title: "Treatment & Care", desc: "Surgery, physician therapy" },
                    { step: "5", title: "Follow-Up & Monitoring", desc: "Post-care medication and support" }
                  ].map((item, index) => (
                    <div key={index} className="text-center">
                      <div className="w-10 h-10 bg-accent text-accent-foreground rounded-full flex items-center justify-center mx-auto mb-2 font-bold text-sm">
                        {item.step}
                      </div>
                      <h5 className="font-semibold text-foreground text-xs mb-1">{item.title}</h5>
                      <p className="text-xs text-muted-foreground">{item.desc}</p>
                    </div>
                  ))}
                </div>
                <div className="grid md:grid-cols-2 gap-3">
                  {[
                    "All services under one roof (no external referrals for diagnostics)",
                    "Health Information System integrated across departments/branches",
                    "Coordinated care plans among specialists",
                    "Reduced patient burden and improved outcomes",
                    "Cost efficiency through coordinated care"
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <CheckCircle2 className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              {/* Value-Based Healthcare */}
              <div className="bg-primary/5 rounded-xl p-6">
                <h4 className="font-display text-lg font-bold text-foreground mb-4">Value-Based Healthcare Model</h4>
                <p className="text-muted-foreground mb-2"><strong className="text-foreground">Focus: Outcomes Over Volume</strong></p>
                <p className="text-sm text-muted-foreground mb-4">
                  Traditional healthcare: Fee-for-service (paid per test, procedure, visit). Value-Based Healthcare: Payment tied to patient outcomes and efficiency.
                </p>
                <p className="text-sm text-foreground font-semibold mb-3">EMC's Approach:</p>
                <div className="grid md:grid-cols-2 gap-2">
                  {[
                    "Measure patient outcomes (recovery rates, complication rates, patient satisfaction)",
                    "Optimize care pathways for efficiency",
                    "Reduce unnecessary tests and procedures",
                    "Coordinate care to prevent readmissions",
                    "Focus on preventive care and chronic disease management"
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <CheckCircle2 className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                      {item}
                    </div>
                  ))}
                </div>
                <p className="text-sm text-foreground font-semibold mt-4">Result: Better patient outcomes at lower cost</p>
              </div>
            </div>
          </motion.div>

          {/* EMC Facilities Gallery */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-10"
          >
            <p className="text-accent font-semibold tracking-wider uppercase text-sm mb-4">Facility & Patient Experience</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <img src={emcExteriorDay} alt="European Medical Centre building exterior in daylight" loading="lazy" className="col-span-2 md:col-span-2 w-full h-56 md:h-72 object-cover rounded-xl shadow-card" />
              <img src={emcReceptionWide} alt="EMC main reception desk" loading="lazy" className="col-span-2 md:col-span-2 w-full h-56 md:h-72 object-cover rounded-xl shadow-card" />
              <img src={emcReceptionMain} alt="EMC welcome reception" loading="lazy" className="w-full h-44 md:h-52 object-cover rounded-xl shadow-card" />
              <img src={emcLobby} alt="EMC patient waiting lobby" loading="lazy" className="w-full h-44 md:h-52 object-cover rounded-xl shadow-card" />
              <img src={emcLobbySecondary} alt="EMC lobby seating area" loading="lazy" className="w-full h-44 md:h-52 object-cover rounded-xl shadow-card" />
              <img src={emcCorridor} alt="EMC clinical corridor" loading="lazy" className="w-full h-44 md:h-52 object-cover rounded-xl shadow-card" />
            </div>
          </motion.div>

          {/* EMC Clinical & Specialty Equipment Gallery */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-10"
          >
            <p className="text-accent font-semibold tracking-wider uppercase text-sm mb-4">Clinical Suites & Specialty Equipment</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <img src={emcMriRoom} alt="EMC MRI scanner room" loading="lazy" className="col-span-2 md:col-span-2 w-full h-56 md:h-72 object-cover rounded-xl shadow-card" />
              <img src={emcSurgicalSuite} alt="EMC surgical and imaging suite" loading="lazy" className="col-span-2 md:col-span-2 w-full h-56 md:h-72 object-cover rounded-xl shadow-card" />
              <img src={emcErBay} alt="EMC emergency care bay" loading="lazy" className="w-full h-44 md:h-52 object-cover rounded-xl shadow-card" />
              <img src={emcExamRoom} alt="EMC examination room" loading="lazy" className="w-full h-44 md:h-52 object-cover rounded-xl shadow-card" />
              <img src={emcExamSkylight} alt="EMC patient room with skylight" loading="lazy" className="w-full h-44 md:h-52 object-cover rounded-xl shadow-card" />
              <img src={emcEntEquipment} alt="EMC ENT diagnostic equipment" loading="lazy" className="w-full h-44 md:h-52 object-cover rounded-xl shadow-card" />
              <img src={emcMriCloseup} alt="EMC MRI scanner detail" loading="lazy" className="w-full h-44 md:h-52 object-cover rounded-xl shadow-card" />
              <img src={emcRehabGym} alt="EMC rehabilitation gym" loading="lazy" className="w-full h-44 md:h-52 object-cover rounded-xl shadow-card" />
              <img src={emcPhysiotherapy} alt="EMC physiotherapy parallel bars" loading="lazy" className="w-full h-44 md:h-52 object-cover rounded-xl shadow-card" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════ */}
      {/* DEEF PHARMACEUTICAL */}
      {/* ═══════════════════════════════════════════════════════ */}
      <section className="py-12 lg:py-16 bg-background">
        <div className="container-elegant">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-accent font-semibold tracking-wider uppercase text-sm">Pharmaceutical Portfolio</span>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mt-4">
              Deef Pharmaceutical Company
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-card rounded-2xl shadow-card overflow-hidden"
          >
            <div className="bg-accent p-8">
              <h3 className="font-display text-2xl font-bold text-foreground mb-2">Deef Pharmaceutical</h3>
              <p className="text-foreground">Location: Qassim, Saudi Arabia | Pharmaceutical manufacturing and distribution | MENA region</p>
            </div>

            <div className="p-8">
              {/* Product Portfolio */}
              <h4 className="text-xl font-semibold text-foreground mb-6">Product Portfolio</h4>
              
              <p className="text-accent font-semibold tracking-wider uppercase text-sm mb-4">Therapeutic Products</p>
              <div className="grid md:grid-cols-3 gap-6 mb-8">
                <div className="bg-secondary/50 rounded-xl p-6">
                  <Syringe className="w-10 h-10 text-accent mb-4" />
                  <h5 className="font-semibold text-foreground mb-3">Prescription Medications</h5>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li>» Chronic disease medications (diabetes, hypertension, heart disease)</li>
                    <li>» Acute care pharmaceuticals</li>
                    <li>» Specialty medications for complex conditions</li>
                  </ul>
                </div>
                <div className="bg-secondary/50 rounded-xl p-6">
                  <Pill className="w-10 h-10 text-accent mb-4" />
                  <h5 className="font-semibold text-foreground mb-3">Over-the-Counter (OTC) Products</h5>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li>» Pain relievers and fever reducers</li>
                    <li>» Cold and flu medications</li>
                    <li>» Digestive health products</li>
                    <li>» Allergy medications</li>
                  </ul>
                </div>
                <div className="bg-secondary/50 rounded-xl p-6">
                  <Apple className="w-10 h-10 text-accent mb-4" />
                  <h5 className="font-semibold text-foreground mb-3">Wellness & Supplements</h5>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li>» Multivitamins for various age groups</li>
                    <li>» Mineral supplements</li>
                    <li>» Nutritional support products</li>
                    <li>» Health and wellness lines</li>
                  </ul>
                </div>
              </div>

              {/* Product Forms */}
              <h4 className="text-lg font-semibold text-foreground mb-4">Product Forms</h4>
              <div className="flex flex-wrap gap-3 mb-8">
                {["Antiseptics: Topical disinfectants and wound care", "Oral Liquids: Syrups, suspensions, solutions", "Semi-Solids: Creams, ointments, gels", "Solid Dosages: Tablets, capsules, lozenges"].map((item, i) => (
                  <span key={i} className="bg-primary/10 text-foreground px-4 py-2 rounded-lg text-sm">{item}</span>
                ))}
              </div>

              {/* Strategic Backing */}
              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div className="bg-accent/10 border border-accent/20 rounded-xl p-6">
                  <h4 className="font-display text-lg font-bold text-foreground mb-4">Strategic Backing: Banaja Holdings</h4>
                  <p className="text-muted-foreground mb-3">Deef is backed by Banaja Holdings, a prominent regional player in healthcare with:</p>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    {["Stakes in pharmaceutical companies", "Medical equipment distribution networks", "Regional healthcare sector expertise", "Strong relationships with international pharmaceutical manufacturers"].map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-accent/10 border border-accent/20 rounded-xl p-6">
                  <h4 className="font-display text-lg font-bold text-foreground mb-4">Partnerships & Expansion</h4>
                  <p className="text-muted-foreground mb-3">International collaborations with pharmaceutical manufacturers and regional distributors.</p>
                  <p className="text-sm text-foreground font-semibold mb-2">Growth Strategy:</p>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    {["Broaden product portfolio (new therapeutic areas)", "Expand geographic footprint (additional MENA markets)", "Increase manufacturing capacity", "Develop new product lines"].map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Vision 2030 */}
              <div className="bg-primary/5 rounded-xl p-6">
                <h4 className="font-display text-lg font-bold text-foreground mb-4">Vision 2030 Contribution</h4>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <p className="text-foreground font-semibold mb-2">Pharmaceutical Localization:</p>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      {["Domestic manufacturing reducing import dependency", "Supply chain resilience for essential medications", "Employment and Saudization in pharmaceutical sector", "Technology transfer and knowledge development"].map((item, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-foreground font-semibold mb-2">MENA Export Capability:</p>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      {["Saudi pharmaceutical exports to regional markets", "Positioning Saudi Arabia as pharmaceutical manufacturing hub", "Contributing to economic diversification objectives"].map((item, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Deef Pharmaceutical Manufacturing Gallery */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-10"
          >
            <p className="text-accent font-semibold tracking-wider uppercase text-sm mb-4">Inside the Qassim Manufacturing Facility</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <figure className="overflow-hidden rounded-xl shadow-card bg-card">
                <img src={deefManufacturingTanks} alt="Stainless-steel formulation tanks at Deef Pharmaceutical" loading="lazy" className="w-full h-64 object-cover" />
                <figcaption className="px-4 py-3 text-sm font-medium text-foreground">Formulation & Compounding Hall</figcaption>
              </figure>
              <figure className="overflow-hidden rounded-xl shadow-card bg-card">
                <img src={deefPackagingLine} alt="Aseptic packaging line at Deef Pharmaceutical" loading="lazy" className="w-full h-64 object-cover" />
                <figcaption className="px-4 py-3 text-sm font-medium text-foreground">Aseptic Filling & Packaging Line</figcaption>
              </figure>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <figure className="overflow-hidden rounded-xl shadow-card bg-card">
                <img src={deefLiquid} alt="Liquid compounding at Deef Pharmaceutical" loading="lazy" className="w-full h-56 object-cover" />
                <figcaption className="px-4 py-3 text-sm font-medium text-foreground">Liquid Compounding</figcaption>
              </figure>
              <figure className="overflow-hidden rounded-xl shadow-card bg-card">
                <img src={deefBlister} alt="Blister packing line at Deef Pharmaceutical" loading="lazy" className="w-full h-56 object-cover" />
                <figcaption className="px-4 py-3 text-sm font-medium text-foreground">Blister Packing</figcaption>
              </figure>
              <figure className="overflow-hidden rounded-xl shadow-card bg-card">
                <img src={deefLeaflet} alt="Leaflet folding at Deef Pharmaceutical" loading="lazy" className="w-full h-56 object-cover" />
                <figcaption className="px-4 py-3 text-sm font-medium text-foreground">Leaflet Folding</figcaption>
              </figure>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════ */}
      {/* SWISS LAB */}
      {/* ═══════════════════════════════════════════════════════ */}
      <section className="py-12 lg:py-16 bg-secondary/30">
        <div className="container-elegant">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-accent font-semibold tracking-wider uppercase text-sm">Diagnostic Services</span>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mt-4">
              Swiss Lab
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-card rounded-2xl shadow-card overflow-hidden"
          >
            <div className="bg-accent p-8">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h3 className="font-display text-2xl font-bold text-foreground mb-2">Swiss Lab</h3>
                  <p className="text-foreground">Startup incubated by Asyad | Operations launched July 2024 | Jeddah, Saudi Arabia</p>
                </div>
                <div className="bg-foreground/10 px-6 py-3 rounded-xl text-center">
                  <div className="text-2xl font-bold text-foreground">3%</div>
                  <div className="text-sm text-foreground/80">Market Share Target (Y5)</div>
                </div>
              </div>
            </div>

            <div className="p-8">
              {/* Expansion Plan */}
              <h4 className="text-xl font-semibold text-foreground mb-2">Expansion Plan (5-Year Strategy)</h4>
              <p className="text-accent font-semibold text-sm mb-6">TARGET: 8 LABS + 12 COLLECTION CENTERS ACROSS 8 CITIES</p>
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

              {/* Mission & Market Target */}
              <div className="bg-primary/5 rounded-xl p-6 mb-8">
                <h4 className="font-display text-lg font-bold text-foreground mb-3">Mission & Market Target</h4>
                <p className="text-muted-foreground mb-4">
                  <strong className="text-foreground">Mission:</strong> Become the provider of choice for diagnostic laboratory services (pathology) by offering reliable and affordable services to the Saudi market.
                </p>
                <p className="text-accent font-semibold text-sm mb-4">TARGET SEGMENTS:</p>
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="bg-card rounded-lg p-4">
                    <Building2 className="w-8 h-8 text-accent mb-2" />
                    <h5 className="font-semibold text-foreground text-sm mb-1">B2C (Business-to-Consumer)</h5>
                    <p className="text-xs text-muted-foreground">Individual patients, families, walk-in customers, home testing services</p>
                  </div>
                  <div className="bg-card rounded-lg p-4">
                    <Building2 className="w-8 h-8 text-accent mb-2" />
                    <h5 className="font-semibold text-foreground text-sm mb-1">B2B (Business-to-Business)</h5>
                    <p className="text-xs text-muted-foreground">Corporate wellness programs, occupational health, insurance companies, healthcare providers</p>
                  </div>
                  <div className="bg-card rounded-lg p-4">
                    <Landmark className="w-8 h-8 text-accent mb-2" />
                    <h5 className="font-semibold text-foreground text-sm mb-1">B2G (Business-to-Government)</h5>
                    <p className="text-xs text-muted-foreground">Government healthcare facilities, MOH contracts, public health screening programs, national health initiatives</p>
                  </div>
                </div>
              </div>

              {/* Value Proposition */}
              <div className="grid md:grid-cols-3 gap-6 mb-8">
                <div className="bg-secondary/50 rounded-xl p-6">
                  <Monitor className="w-10 h-10 text-accent mb-4" />
                  <h5 className="font-semibold text-foreground mb-2">Technology Advancement</h5>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li>» Real-time test result tracking</li>
                    <li>» Digital patient portals</li>
                    <li>» Mobile app for result access</li>
                    <li>» Alerts and notifications</li>
                  </ul>
                </div>
                <div className="bg-secondary/50 rounded-xl p-6">
                  <Home className="w-10 h-10 text-accent mb-4" />
                  <h5 className="font-semibold text-foreground mb-2">Home Testing</h5>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li>» Home sample collection services</li>
                    <li>» At-home diagnostic kits</li>
                    <li>» Convenient scheduling</li>
                    <li>» Results delivered digitally</li>
                  </ul>
                </div>
                <div className="bg-secondary/50 rounded-xl p-6">
                  <Shield className="w-10 h-10 text-accent mb-4" />
                  <h5 className="font-semibold text-foreground mb-2">Competitive Pricing</h5>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li>» Transparent pricing structure</li>
                    <li>» Package deals for multiple tests</li>
                    <li>» Insurance acceptance</li>
                    <li>» Corporate and government pricing</li>
                  </ul>
                </div>
              </div>

              {/* Co-Branding */}
              <div className="bg-accent/10 border border-accent/20 rounded-xl p-6 mb-8">
                <h4 className="font-display text-lg font-bold text-foreground mb-3">Co-Branding with International Player</h4>
                <p className="text-muted-foreground">
                  Under consideration: Partnership with established international diagnostic brand to leverage global brand equity, access technology and best practices, accelerate market penetration, and enhance credibility.
                </p>
              </div>

              {/* Strategic Synergies */}
              <div className="bg-primary/5 rounded-xl p-6">
                <h4 className="font-display text-lg font-bold text-foreground mb-4">Strategic Synergies</h4>
                <p className="text-muted-foreground mb-4">Swiss Lab is positioned to create cross-referral and integrated care with other Asyad entities:</p>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-card rounded-lg p-4 text-center">
                    <p className="text-sm text-foreground font-semibold">EMC → Swiss Lab → EMC</p>
                    <p className="text-xs text-muted-foreground mt-1">Medical centers order tests → Diagnostic testing → Results inform treatment plans</p>
                  </div>
                  <div className="bg-card rounded-lg p-4 text-center">
                    <p className="text-sm text-foreground font-semibold">Hakeem Care → Swiss Lab → Hakeem Care</p>
                    <p className="text-xs text-muted-foreground mt-1">Telemedicine docs order diagnostics → Home sample collection → Digital result delivery</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Swiss Lab Gallery */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-10"
          >
            <p className="text-accent font-semibold tracking-wider uppercase text-sm mb-4">Diagnostic Capabilities</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <img src={swissLabBiosafetyBench} alt="Swiss Lab biosafety cabinet workstation" loading="lazy" className="col-span-2 md:col-span-2 w-full h-56 md:h-64 object-cover rounded-xl shadow-card" />
              <img src={swissLabMicroscopy} alt="Swiss Lab technician performing microscopy analysis" loading="lazy" className="w-full h-56 md:h-64 object-cover rounded-xl shadow-card" />
              <img src={emcClinical1} alt="Swiss Lab incubator and microscope workbench" loading="lazy" className="w-full h-56 md:h-64 object-cover rounded-xl shadow-card" />
              <img src={swissLabSampleCollection} alt="Swiss Lab patient sample collection" loading="lazy" className="w-full h-44 md:h-52 object-cover rounded-xl shadow-card" />
              <img src={swissLabPathologySlides} alt="Swiss Lab pathology slide rack" loading="lazy" className="w-full h-44 md:h-52 object-cover rounded-xl shadow-card" />
              <img src={emcCare2} alt="Swiss Lab technician handling diagnostic specimen" loading="lazy" className="w-full h-44 md:h-52 object-cover rounded-xl shadow-card" />
              <img src={swissLabTestTubes} alt="Swiss Lab specimen tube rack" loading="lazy" className="w-full h-44 md:h-52 object-cover rounded-xl shadow-card" />
              <img src={emcCare3} alt="Swiss Lab barcoded patient sample" loading="lazy" className="w-full h-44 md:h-52 object-cover rounded-xl shadow-card" />
              <img src={swissLab3} alt="Swiss Lab patient reception" loading="lazy" className="col-span-2 w-full h-44 md:h-52 object-cover rounded-xl shadow-card" />
              <img src={emcCare1} alt="Swiss Lab microscope close-up" loading="lazy" className="w-full h-44 md:h-52 object-cover rounded-xl shadow-card" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════ */}
      {/* HAKEEM CARE */}
      {/* ═══════════════════════════════════════════════════════ */}
      <section className="py-12 lg:py-16 bg-background">
        <div className="container-elegant">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-accent font-semibold tracking-wider uppercase text-sm">Digital Health</span>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mt-4">
              Hakeem Care
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-card rounded-2xl shadow-card overflow-hidden"
          >
            <div className="bg-accent p-8">
              <h3 className="font-display text-2xl font-bold text-foreground mb-2">Hakeem Care</h3>
              <p className="text-foreground">Home-grown Saudi tech platform | Reshaping healthcare accessibility | Operational and expanding</p>
            </div>

            <div className="p-8">
              {/* Core Services */}
              <h4 className="text-xl font-semibold text-foreground mb-6">Core Services</h4>

              {/* Telemedicine & Prescriptions */}
              <p className="text-accent font-semibold tracking-wider uppercase text-sm mb-4">Telemedicine & Prescription Management</p>
              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div className="bg-secondary/50 rounded-xl p-6">
                  <Video className="w-10 h-10 text-accent mb-4" />
                  <h5 className="font-semibold text-foreground mb-3">Virtual Consultations</h5>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>» Video consultations with licensed Saudi physicians</li>
                    <li>» Text-based medical advice and triage</li>
                    <li>» Medical record access and review</li>
                    <li>» Consultation history tracking</li>
                  </ul>
                </div>
                <div className="bg-secondary/50 rounded-xl p-6">
                  <FileText className="w-10 h-10 text-accent mb-4" />
                  <h5 className="font-semibold text-foreground mb-3">E-Prescriptions</h5>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>» Digital prescriptions sent directly to pharmacies</li>
                    <li>» Medication delivery coordination</li>
                    <li>» Prescription refill reminders</li>
                    <li>» Pharmacy network integration</li>
                  </ul>
                </div>
              </div>

              {/* Chronic Care */}
              <p className="text-accent font-semibold tracking-wider uppercase text-sm mb-4">Chronic Care Support</p>
              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div className="bg-secondary/50 rounded-xl p-6">
                  <HeartPulse className="w-10 h-10 text-accent mb-4" />
                  <h5 className="font-semibold text-foreground mb-3">Remote Patient Monitoring</h5>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>» Vital signs tracking (blood pressure, glucose, weight, heart rate)</li>
                    <li>» Wearable device integration</li>
                    <li>» Alert system for abnormal readings</li>
                    <li>» Data sharing with healthcare providers</li>
                  </ul>
                </div>
                <div className="bg-secondary/50 rounded-xl p-6">
                  <Pill className="w-10 h-10 text-accent mb-4" />
                  <h5 className="font-semibold text-foreground mb-3">Chronic Disease Management</h5>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>» Diabetes management programs</li>
                    <li>» Hypertension monitoring and care plans</li>
                    <li>» Heart disease follow-up</li>
                    <li>» Medication adherence support</li>
                    <li>» Lifestyle coaching and guidance</li>
                  </ul>
                </div>
              </div>

              {/* In-Home Healthcare */}
              <p className="text-accent font-semibold tracking-wider uppercase text-sm mb-4">In-Home Healthcare Services</p>
              <div className="bg-secondary/50 rounded-xl p-6 mb-8">
                <Home className="w-10 h-10 text-accent mb-4" />
                <h5 className="font-semibold text-foreground mb-3">Home Care Coordination</h5>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-foreground font-semibold mb-2">Nurse home visits for:</p>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      <li>» Injections and medication administration</li>
                      <li>» Wound care and dressing changes</li>
                      <li>» Vital signs monitoring</li>
                      <li>» IV therapy administration</li>
                    </ul>
                  </div>
                  <div>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      <li>» Physiotherapy sessions at home</li>
                      <li>» Post-operative care and rehabilitation</li>
                      <li>» Elderly care and assistance</li>
                      <li>» Lab sample collection at home (Swiss Lab integration)</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Appointment Scheduling */}
              <div className="bg-secondary/50 rounded-xl p-6 mb-8">
                <div className="flex items-center gap-3 mb-4">
                  <Calendar className="w-8 h-8 text-accent" />
                  <h5 className="font-semibold text-foreground">Seamless Booking with Asyad Medical Centers</h5>
                </div>
                <ul className="space-y-2 text-muted-foreground">
                  <li>» Integrated scheduling with EMC</li>
                  <li>» Real-time appointment availability</li>
                  <li>» Medical records automatically shared</li>
                  <li>» Coordinated care between telemedicine and in-person visits</li>
                  <li>» Specialist referral coordination</li>
                </ul>
              </div>

              {/* Platform Features */}
              <div className="grid md:grid-cols-3 gap-6 mb-8">
                <div className="bg-accent/10 border border-accent/20 rounded-xl p-6">
                  <h5 className="font-semibold text-foreground mb-3">Mobile-First Design</h5>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li>» iOS and Android native apps</li>
                    <li>» Intuitive UI (Arabic and English)</li>
                    <li>» Secure messaging with providers</li>
                    <li>» Push notifications</li>
                  </ul>
                </div>
                <div className="bg-accent/10 border border-accent/20 rounded-xl p-6">
                  <h5 className="font-semibold text-foreground mb-3">Data Security</h5>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li>» HIPAA-equivalent standards</li>
                    <li>» Encrypted communications</li>
                    <li>» Secure cloud storage</li>
                    <li>» Access controls and audit trails</li>
                  </ul>
                </div>
                <div className="bg-accent/10 border border-accent/20 rounded-xl p-6">
                  <h5 className="font-semibold text-foreground mb-3">Integration</h5>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li>» MOH systems connectivity</li>
                    <li>» Insurance company integration</li>
                    <li>» Pharmacy networks</li>
                    <li>» Asyad medical centers and labs</li>
                  </ul>
                </div>
              </div>

              {/* Strategic Vision */}
              <div className="bg-primary/5 rounded-xl p-6">
                <h4 className="font-display text-lg font-bold text-foreground mb-4">Strategic Vision: Comprehensive Healthcare Ecosystem</h4>
                <p className="text-muted-foreground mb-4">Hakeem Care aims to be the digital front door to Asyad's healthcare platform:</p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    { step: "1", title: "Patient Entry Point", desc: "Patient uses Hakeem Care app for any health need" },
                    { step: "2", title: "Hakeem Care Coordination", desc: "Platform routes to appropriate service" },
                    { step: "3", title: "Asyad Healthcare Network", desc: "Patient receives care at EMC, Swiss Lab" },
                    { step: "4", title: "Follow-Up & Monitoring", desc: "Remote care via Hakeem Care platform" }
                  ].map((item, i) => (
                    <div key={i} className="text-center">
                      <div className="w-10 h-10 bg-accent text-accent-foreground rounded-full flex items-center justify-center mx-auto mb-2 font-bold text-sm">
                        {item.step}
                      </div>
                      <h5 className="font-semibold text-foreground text-xs mb-1">{item.title}</h5>
                      <p className="text-xs text-muted-foreground">{item.desc}</p>
                    </div>
                  ))}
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
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mt-4">
              Vision 2030 Alignment
            </h2>
            <p className="text-lg text-muted-foreground mt-4">
              Healthcare Transformation | Quality of Life | Pharmaceutical Localization
            </p>
          </motion.div>

          {/* Contribution Cards */}
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {[
              { title: "Medical Centers (EMC)", desc: "Multi-specialty care accessible to diverse patient populations. 35+ doctors, 24 daily surgeries, 3,000+ patients served. Value-Based Healthcare model improving outcomes and cost efficiency. Private sector healthcare delivery and competition.", icon: Stethoscope },
              { title: "Pharmaceutical (Deef)", desc: "Domestic manufacturing capacity in Qassim. MENA distribution network supporting pharmaceutical localization. Supply chain resilience reducing import dependency. Employment and Saudization in pharmaceutical manufacturing.", icon: Pill },
              { title: "Diagnostic Services (Swiss Lab)", desc: "8 labs + 12 collection centers planned across 8 cities. 3% market share target by Year 5. Technology adoption (remote monitoring, home testing). Accessibility expansion to underserved regions.", icon: FlaskConical },
              { title: "Health Tech (Hakeem Care)", desc: "Telemedicine & remote monitoring expanding healthcare access. Integration with Asyad medical centers creating seamless patient journeys. Digital economy growth (health tech sector). Quality of life enhancement.", icon: Monitor },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card rounded-2xl p-6 shadow-card border-l-4 border-accent"
              >
                <item.icon className="w-10 h-10 text-accent mb-4" />
                <h4 className="font-semibold text-foreground mb-2">{item.title}</h4>
                <p className="text-muted-foreground text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* Measurable Impact */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            {[
              { value: "35+", label: "Doctors", sublabel: "Multi-specialty" },
              { value: "24", label: "Daily Surgeries", sublabel: "High volume capability" },
              { value: "3,000+", label: "Patients Served", sublabel: "Diverse base" },
              { value: "8+12", label: "Labs & Centers", sublabel: "Swiss Lab 5-year plan" },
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
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            {[
              { value: "675", label: "Services", sublabel: "Offered" },
              { value: "MENA", label: "Pharmaceutical", sublabel: "Deef Pharma" },
              { value: "Operational", label: "Telemedicine", sublabel: "Hakeem Care" },
              { value: "Value-Based", label: "Healthcare", sublabel: "EMC Model" },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-accent rounded-2xl p-6 text-center"
              >
                <div className="font-display text-xl md:text-2xl font-bold text-foreground">{stat.value}</div>
                <div className="text-xs uppercase tracking-wider mt-1 text-foreground">{stat.label}</div>
                <div className="text-xs text-foreground/80">{stat.sublabel}</div>
              </motion.div>
            ))}
          </div>

          {/* Strategic Initiatives */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-card rounded-xl p-8 shadow-card"
          >
            <h4 className="text-xl font-semibold text-foreground mb-6">Strategic Initiatives Supported</h4>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                "MOH Healthcare Accessibility: Medical centers in urban centers, diagnostic labs expanding to 8 cities, telemedicine reaching underserved regions",
                "Private Sector Healthcare Delivery: Demonstrating private sector's capacity to deliver quality care and invest in healthcare infrastructure",
                "Pharmaceutical Localization: Domestic manufacturing (Deef in Qassim), supply chain resilience, reduced import dependency",
                "Healthcare Digitization: Telemedicine platform (Hakeem Care), integrated electronic medical records, remote monitoring",
                "Employment & Saudization: Jobs across medical centers, labs, pharmaceutical manufacturing, health tech platform",
                "Quality of Life: Accessible, high-quality healthcare improving patient outcomes and satisfaction"
              ].map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-accent mt-0.5 shrink-0" />
                  <span className="text-muted-foreground text-sm">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════ */}
      {/* INTEGRATED HEALTHCARE PLATFORM */}
      {/* ═══════════════════════════════════════════════════════ */}
      <section className="py-12 lg:py-16 bg-background">
        <div className="container-elegant">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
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
            className="bg-card rounded-2xl p-8 shadow-card mb-12"
          >
            <p className="text-muted-foreground mb-6 text-center">
              Asyad's healthcare portfolio is not a collection of independent entities — it is an integrated ecosystem designed for seamless patient care:
            </p>
            <div className="grid md:grid-cols-6 gap-4 mb-8">
              {[
                { step: "1", title: "Telemedicine Consultation", desc: "Hakeem Care virtual doctor visit", icon: Video },
                { step: "2", title: "Diagnostic Testing", desc: "Swiss Lab home or lab sample collection", icon: FlaskConical },
                { step: "3", title: "Specialist Referral", desc: "EMC — Records shared automatically", icon: Stethoscope },
                { step: "4", title: "Treatment & Procedures", desc: "Surgery at medical center", icon: Scissors },
                { step: "5", title: "Pharmaceutical Fulfillment", desc: "Deef Pharma prescription delivery", icon: Pill },
                { step: "6", title: "Follow-Up & Monitoring", desc: "Hakeem Care chronic care support", icon: Monitor },
              ].map((item, index) => (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4 relative">
                    <item.icon className="w-8 h-8 text-accent" />
                    <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-accent text-accent-foreground text-xs flex items-center justify-center font-bold">
                      {item.step}
                    </span>
                  </div>
                  <h5 className="font-semibold text-foreground text-xs mb-1">{item.title}</h5>
                  <p className="text-xs text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-secondary/50 rounded-xl p-6">
                <h5 className="font-semibold text-foreground mb-4">For Patients</h5>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  {["Seamless care coordination (no fragmentation)", "Integrated medical records (no repetition)", "Convenient access (telemedicine, home services, clinic visits)", "Comprehensive services (diagnostics, treatment, pharmacy all connected)"].map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-secondary/50 rounded-xl p-6">
                <h5 className="font-semibold text-foreground mb-4">For Asyad</h5>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  {["Cross-selling opportunities across entities", "Revenue synergies and patient retention", "Operational efficiencies through shared infrastructure", "Competitive differentiation from fragmented providers"].map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-secondary/50 rounded-xl p-6">
                <h5 className="font-semibold text-foreground mb-4">For Vision 2030</h5>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  {["Demonstration of integrated, patient-centered care model", "Efficient use of healthcare resources", "Private sector innovation in healthcare delivery", "Technology-enabled accessibility expansion"].map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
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
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-6">
              Closing Statement
            </h2>
            <p className="text-lg text-muted-foreground mb-4 leading-relaxed">
              Asyad's healthcare portfolio is built on a simple conviction: healthcare should be accessible, high-quality, and patient-centered.
            </p>
            <p className="text-lg text-muted-foreground mb-4 leading-relaxed">
              From telemedicine consultations (Hakeem Care) to diagnostic labs (Swiss Lab) to specialized medical centers (EMC) to pharmaceutical supply (Deef), we cover the full healthcare value chain.
            </p>
            <p className="text-lg text-muted-foreground mb-4 leading-relaxed">
              And we do it with: operational discipline, governance standards, Value-Based Healthcare principles, and commitment to patient outcomes.
            </p>
            <p className="text-lg text-muted-foreground mb-4 leading-relaxed">
              As Saudi Arabia transforms its healthcare sector under Vision 2030, Asyad is operationally engaged — not as a passive investor, but as a builder of healthcare infrastructure and services.
            </p>
            <p className="text-xl font-semibold text-foreground italic">
              Less talk. More delivery. This is what 47 years of commitment to quality looks like in healthcare.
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
              Ready to Discuss Healthcare & Pharmaceutical Opportunities?
            </h2>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-accent text-foreground hover:bg-accent/90 font-semibold">
                Discuss Healthcare & Pharmaceutical Opportunities
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-primary-foreground/30 bg-primary-foreground text-foreground hover:bg-primary-foreground/90 font-semibold"
              >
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
