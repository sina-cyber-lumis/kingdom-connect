import { motion } from "framer-motion";
import { ArrowRight, Compass, Search, Settings, TrendingUp, Users, FileCheck, Shield, BarChart3, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import heroImage from "@/assets/about/governance-hero.jpg";

const principles = [
  {
    icon: Compass,
    title: "STRATEGIC ALIGNMENT",
    description: "We pursue opportunities aligned with Saudi economic priorities and our operational capabilities."
  },
  {
    icon: Search,
    title: "RIGOROUS DUE DILIGENCE",
    description: "Comprehensive analysis across financial, commercial, technical, and governance dimensions."
  },
  {
    icon: Settings,
    title: "OPERATIONAL IMPROVEMENT",
    description: "We don't just acquire—we operate. Active board representation, leadership installation, performance tracking."
  },
  {
    icon: TrendingUp,
    title: "PATIENT CAPITAL",
    description: "Multi-decade horizons. No short-term exit pressure. Aligned with partner objectives."
  }
];

const dueDiligence = [
  {
    title: "FINANCIAL ANALYSIS",
    items: [
      "Historical performance and cash flow sustainability",
      "Capital requirements and financing structure",
      "Projected returns and sensitivity analysis",
      "Exit scenarios and liquidity options",
      "Working capital needs and burn rate analysis"
    ]
  },
  {
    title: "COMMERCIAL VIABILITY",
    items: [
      "Market size, growth trajectory, and competitive positioning",
      "Customer concentration and revenue diversification",
      "Pricing power and margin sustainability",
      "Regulatory environment and licensing requirements",
      "Market entry barriers and competitive advantages"
    ]
  },
  {
    title: "TECHNICAL & OPERATIONAL ASSESSMENT",
    items: [
      "Asset condition and maintenance requirements",
      "Technology platforms and integration complexity",
      "Workforce capabilities, skill gaps, and training needs",
      "Supply chain dependencies and operational bottlenecks",
      "Environmental, health, and safety (EHS) compliance"
    ]
  },
  {
    title: "GOVERNANCE & COMPLIANCE",
    items: [
      "Corporate structure and ownership clarity",
      "Board composition and decision-making processes",
      "Regulatory compliance and licensing status (GACA, MOH, CMA)",
      "Financial reporting standards and audit history",
      "Alignment with Vision 2030 priorities"
    ]
  },
  {
    title: "RISK ASSESSMENT & MITIGATION",
    items: [
      "Market and competitive risks",
      "Regulatory and policy risks",
      "Operational risks (project delays, cost overruns)",
      "Financial risks (currency, interest rates, refinancing)",
      "Mitigation strategies and contingency planning"
    ]
  }
];

const operationalSteps = [
  {
    step: 1,
    icon: Users,
    title: "BOARD FORMATION & GOVERNANCE",
    description: "Formation of effective corporate boards with clear accountability structures."
  },
  {
    step: 2,
    icon: FileCheck,
    title: "LEADERSHIP INSTALLATION",
    description: "Selection and onboarding of management teams aligned with strategic goals."
  },
  {
    step: 3,
    icon: Shield,
    title: "OPERATIONAL EXCELLENCE",
    description: "Implementation of international best practices. ISO certification and quality management."
  },
  {
    step: 4,
    icon: BarChart3,
    title: "PERFORMANCE MONITORING",
    description: "Quarterly reporting cadence with financial and operational KPIs. Continuous review."
  }
];

const partnerProof = [
  {
    partner: "Shell",
    proof: "Granted exclusive fuel station rights to Asyad. Not to other Saudi firms. Not to international petroleum companies already in the Kingdom. To Asyad."
  },
  {
    partner: "Swissport",
    proof: "Chose Asyad for 51% partnership. Swissport is the global leader in aviation ground services (300 airports, 44 countries). They chose Asyad and have sustained the partnership since 2016."
  },
  {
    partner: "Gate Gourmet",
    proof: "Selected Asyad for Jeddah operations. Gate Gourmet serves 200 million meals annually across 100+ kitchens globally. They selected Asyad to establish their Saudi presence."
  },
  {
    partner: "PETRONAS",
    proof: "Partnered with Asyad in UFC. PETRONAS is a global energy leader operating in 100+ countries. They trusted Asyad to operate aviation fueling infrastructure under their technical standards."
  }
];

const financialCloseTrack = [
  { year: "2012", value: "SAR 2.75B", project: "Aramco Residential Compounds", status: "Achieved" },
  { year: "2021", value: "SAR 2B+", project: "East-West Pipeline Project", status: "Achieved" },
  { year: "2023", value: "SAR 2B+", project: "Haradh & Wudayhi Compounds", status: "Achieved" },
  { year: "2023", value: "TBD", project: "Abu Ali Residential Project", status: "In Progress" },
  { year: "2017", value: "USD 800M", project: "Taif Airport Development", status: "Achieved (On Hold)" }
];

export default function Governance() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="relative min-h-[70vh] flex items-center overflow-hidden">
          <div className="absolute inset-0">
            <img
              src={heroImage}
              alt="Governance & Leadership"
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
                <Shield className="w-4 h-4" />
                Governance & Private Equity
              </span>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight mb-6">
                Built on Governance.{" "}
                <span className="text-accent-light">Driven by Operational Discipline.</span>
              </h1>
              <p className="text-lg md:text-xl text-primary-foreground/80 max-w-2xl leading-relaxed">
                Asyad is not a financial holding company. We are operators. Every investment is made with 
                the expectation of active ownership, board-level governance, and long-term value creation 
                through operational excellence.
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
                Many investment firms acquire assets. Asyad builds businesses. We bring operational expertise, 
                regulatory navigation, and local market knowledge that international partners cannot replicate alone. 
                This is why Shell, Swissport, and Gate Gourmet chose Asyad as their Saudi gateway.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Investment Philosophy */}
        <section className="section-padding">
          <div className="container-elegant">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
                Our Investment Philosophy
              </h2>
              <p className="text-muted-foreground">Core principles guiding every investment decision</p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {principles.map((principle, index) => (
                <motion.div
                  key={principle.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-card rounded-xl p-6 shadow-card text-center"
                >
                  <div className="w-14 h-14 mx-auto rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                    <principle.icon className="w-7 h-7 text-accent" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-foreground mb-2">
                    {principle.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {principle.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Due Diligence Process */}
        <section className="section-padding bg-secondary">
          <div className="container-elegant">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
                Due Diligence Process
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Before committing capital, Asyad's team conducts extensive and thorough due diligence 
                with a focus on risk-reward parameters.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="max-w-4xl mx-auto"
            >
              <Accordion type="single" collapsible className="space-y-4">
                {dueDiligence.map((section, index) => (
                  <AccordionItem
                    key={section.title}
                    value={`item-${index}`}
                    className="bg-card rounded-xl shadow-card border-none"
                  >
                    <AccordionTrigger className="px-6 py-4 hover:no-underline">
                      <span className="font-display text-lg font-bold text-foreground">
                        {section.title}
                      </span>
                    </AccordionTrigger>
                    <AccordionContent className="px-6 pb-4">
                      <ul className="space-y-2">
                        {section.items.map((item, i) => (
                          <li key={i} className="flex items-start gap-2 text-muted-foreground">
                            <CheckCircle className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </motion.div>
          </div>
        </section>

        {/* Operational Model */}
        <section className="section-padding">
          <div className="container-elegant">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
                Operational Model: Active Ownership
              </h2>
              <p className="text-muted-foreground">
                Post-acquisition or partnership, Asyad takes an active role
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {operationalSteps.map((step, index) => (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="relative"
                >
                  <div className="bg-card rounded-xl p-6 shadow-card h-full">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-full bg-accent text-accent-foreground flex items-center justify-center font-bold">
                        {step.step}
                      </div>
                      <step.icon className="w-6 h-6 text-accent" />
                    </div>
                    <h3 className="font-display text-lg font-bold text-foreground mb-2">
                      {step.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {step.description}
                    </p>
                  </div>
                  {index < operationalSteps.length - 1 && (
                    <div className="hidden lg:block absolute top-1/2 -right-3 transform -translate-y-1/2">
                      <ArrowRight className="w-6 h-6 text-border" />
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Partners Choose Asyad */}
        <section className="section-padding bg-primary">
          <div className="container-elegant">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
                Why Partners Choose Asyad
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-6">
              {partnerProof.map((item, index) => (
                <motion.div
                  key={item.partner}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-primary-foreground/10 backdrop-blur rounded-xl p-6"
                >
                  <h3 className="font-display text-xl font-bold text-accent-light mb-3">
                    {item.partner}
                  </h3>
                  <p className="text-primary-foreground/80 leading-relaxed">
                    {item.proof}
                  </p>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-12 p-6 bg-accent/20 rounded-xl"
            >
              <h4 className="font-display text-lg font-bold text-primary-foreground mb-4">
                What these partnerships prove:
              </h4>
              <ul className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
                {[
                  "Governance standards that meet international requirements",
                  "Operational capability to execute complex projects",
                  "Regulatory navigation expertise",
                  "Workforce recruitment and Saudization compliance",
                  "Long-term commitment (not short-term financial exits)"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-primary-foreground/80">
                    <CheckCircle className="w-4 h-4 text-accent-light flex-shrink-0" />
                    <span className="text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </section>

        {/* Financial Close Track Record */}
        <section className="section-padding">
          <div className="container-elegant">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
                Financial Close Track Record
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Few private sector firms in Saudi Arabia can demonstrate this track record across multiple SAR 2B+ projects.
              </p>
            </motion.div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-4 px-4 font-display font-bold text-foreground">Year</th>
                    <th className="text-left py-4 px-4 font-display font-bold text-foreground">Value</th>
                    <th className="text-left py-4 px-4 font-display font-bold text-foreground">Project</th>
                    <th className="text-left py-4 px-4 font-display font-bold text-foreground">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {financialCloseTrack.map((row, index) => (
                    <motion.tr
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="border-b border-border"
                    >
                      <td className="py-4 px-4 font-bold text-accent">{row.year}</td>
                      <td className="py-4 px-4 font-display font-bold text-foreground">{row.value}</td>
                      <td className="py-4 px-4 text-muted-foreground">{row.project}</td>
                      <td className="py-4 px-4">
                        <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${
                          row.status === "Achieved" 
                            ? "bg-green-100 text-green-700" 
                            : row.status === "In Progress"
                            ? "bg-blue-100 text-blue-700"
                            : "bg-amber-100 text-amber-700"
                        }`}>
                          {row.status}
                        </span>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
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
                Disciplined Approach, Lasting Results
              </h2>
              <p className="text-lg text-primary-foreground/80 leading-relaxed mb-8">
                We identify opportunities with conviction. We partner with the best. We structure for aligned incentives. 
                We secure financing through credibility. We operate for value creation. We exit when strategic objectives are met. 
                This approach has sustained us for 47 years and will guide us for the next 47.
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
                  asChild
                >
                  <a href="/contact">
                    Discuss Partnership Opportunities
                  </a>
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
