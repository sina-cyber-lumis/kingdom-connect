import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";
import { 
  Search,
  ClipboardCheck,
  Settings,
  Banknote,
  LineChart,
  FolderOpen,
  ArrowRight,
  Target,
  TrendingUp,
  Users,
  Shield,
  Building2,
  Scale,
  CheckCircle2,
  FileText
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const proofAnchors = [
  { value: "6", label: "Stage Process" },
  { value: "100%", label: "Financial Close Rate" },
  { value: "SAR 2.75B+", label: "PPP Projects Executed" },
  { value: "5", label: "Fortune 500 Partners" },
];

const stages = [
  {
    number: "01",
    icon: Search,
    title: "Opportunity Identification",
    subtitle: "Systematic Screening Within Strategic Boundaries",
    description: "We don't evaluate every opportunity. We focus on prospects that meet strict criteria within our six strategic sectors.",
    details: [
      "Vision 2030 alignment assessment",
      "Partnership potential with global operators",
      "Operational expertise requirements",
      "Market growth trajectory analysis",
      "Cash flow profile evaluation",
      "Scale and replicability assessment"
    ],
    sources: [
      "Government Procurement (NCP, GACA, ministries)",
      "Strategic Partners (inbound inquiries)",
      "Co-Investment Networks (Wisayah, Ortega family)",
      "Industry Relationships (47 years of deal flow)"
    ]
  },
  {
    number: "02",
    icon: ClipboardCheck,
    title: "Due Diligence & Risk Assessment",
    subtitle: "Rigorous, Multi-Dimensional Analysis",
    description: "Once an opportunity passes initial screening, we conduct comprehensive due diligence across five dimensions.",
    dimensions: [
      {
        title: "Financial Analysis",
        items: ["Historical performance", "Capital requirements", "IRR hurdle: 10%+ for PPP", "Sensitivity analysis"]
      },
      {
        title: "Commercial Viability",
        items: ["Market size & growth", "Competitive positioning", "Pricing power", "Regulatory environment"]
      },
      {
        title: "Technical & Operational",
        items: ["Asset condition", "Workforce capabilities", "Quality control systems", "Scalability"]
      },
      {
        title: "Governance & Compliance",
        items: ["Corporate structure", "Board composition", "Regulatory compliance", "ESG considerations"]
      },
      {
        title: "Risk Assessment",
        items: ["Market & competitive risks", "Operational risks", "Financial risks", "Mitigation strategies"]
      }
    ]
  },
  {
    number: "03",
    icon: Settings,
    title: "Structuring & Partnership Formation",
    subtitle: "Aligning Incentives, Managing Risk, Creating Value",
    description: "Once due diligence confirms viability, we structure the investment to align stakeholder incentives and manage risk effectively.",
    structures: [
      {
        type: "Wholly-Owned Subsidiaries",
        description: "100% ownership for strategic control",
        examples: ["ACGC", "FCI", "SNC", "Hakeem Care"]
      },
      {
        type: "Joint Ventures",
        description: "Partnership with global operators",
        examples: ["Swissport Saudi Arabia (51% JV)", "Gate Gourmet AlSaudia", "UFC (PETRONAS)"]
      },
      {
        type: "Exclusive Licensing",
        description: "Rights to represent international brands",
        examples: ["Wafi Energy (Shell 500 stations)"]
      },
      {
        type: "BOOT / Concessions",
        description: "Long-term government agreements",
        examples: ["Aramco compounds", "GACA airport concessions"]
      },
      {
        type: "Co-Investment",
        description: "Strategic partnership with capital partners",
        examples: ["Wisayah (Aramco)", "Ortega family", "Vision International"]
      }
    ]
  },
  {
    number: "04",
    icon: Banknote,
    title: "Financing & Financial Close",
    subtitle: "Bringing Capital Together",
    description: "Achieving financial close is where many projects fail. Asyad's track record: 100% financial close success rate on committed mega-projects.",
    capitalStack: [
      { type: "Equity (30-40%)", items: ["Asyad shareholder capital", "Co-investor equity", "Management participation"] },
      { type: "Senior Debt (50-60%)", items: ["Commercial banks", "Development finance", "Islamic financing"] },
      { type: "Mezzanine (0-10%)", items: ["Bridge financing", "Vendor financing", "Subordinated loans"] }
    ],
    milestones: [
      { year: "2012", project: "SAR 2.75B Aramco Compounds", status: "✓" },
      { year: "2021", project: "SAR 2B+ East-West Pipeline", status: "✓" },
      { year: "2023", project: "Haradh & Wudayhi", status: "✓" },
      { year: "2017", project: "USD 800M Taif Airport", status: "✓" }
    ]
  },
  {
    number: "05",
    icon: LineChart,
    title: "Operational Management & Value Creation",
    subtitle: "Active Ownership. Disciplined Execution.",
    description: "Financial close is not the end—it's the beginning. We create value through operational excellence and active board governance.",
    areas: [
      {
        title: "Board Formation & Governance",
        items: ["Asyad representation aligned with ownership", "Partner representation", "Independent directors", "Regular quarterly meetings"]
      },
      {
        title: "Leadership & Management",
        items: ["Experienced CEO recruitment", "Performance-based compensation", "Management equity participation", "Succession planning"]
      },
      {
        title: "Operational Excellence",
        items: ["ISO 9001-2015 certification", "ISO 45001-2018 certification", "Continuous improvement processes", "Global partner standards adoption"]
      },
      {
        title: "Performance Monitoring",
        items: ["Revenue growth & profitability", "EBITDA & cash flow", "Return on invested capital", "Sector-specific KPIs"]
      }
    ]
  },
  {
    number: "06",
    icon: FolderOpen,
    title: "Portfolio Monitoring & Exit Planning",
    subtitle: "Continuous Oversight. Strategic Exits.",
    description: "We monitor portfolio performance continuously and plan exits based on strategic objectives—not arbitrary fund life cycles.",
    exitTriggers: [
      "Strategic objectives achieved",
      "Market opportunity (attractive valuations)",
      "Portfolio rebalancing needs",
      "Partner objectives diverge",
      "Business model evolution",
      "Regulatory/policy changes"
    ],
    exitPaths: [
      { type: "Strategic Sale", description: "Sale to corporate, government entity, or SWF" },
      { type: "Financial Sponsor Sale", description: "Sale to PE, infrastructure fund, pension fund" },
      { type: "IPO", description: "Public listing on Tadawul" },
      { type: "Partner Buyout", description: "JV partner acquires stake or vice versa" },
      { type: "Dividend Recapitalization", description: "Refinance and pay special dividend" }
    ]
  }
];

export default function InvestmentMethodology() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="relative min-h-[60vh] flex items-center overflow-hidden bg-primary">
          <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-primary-dark" />
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(212,175,55,0.3),transparent_50%)]" />
          </div>
          
          <div className="relative z-10 container-elegant pt-32 pb-20">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-4xl"
            >
              <a href="/approach" className="inline-flex items-center gap-2 text-accent-light hover:text-accent transition-colors mb-6">
                ← Back to Strategic Approach
              </a>
              
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/20 text-accent-light text-sm font-medium mb-6 ml-4">
                <TrendingUp className="w-4 h-4" />
                Investment Methodology
              </span>
              
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight mb-6">
                Our Six-Stage{" "}
                <span className="text-accent-light">Investment Process</span>
              </h1>
              
              <p className="text-lg md:text-xl text-primary-foreground/80 max-w-3xl leading-relaxed">
                Asyad applies a consistent, systematic process to every investment across all six business sectors. 
                This disciplined approach has delivered our track record: SAR 2.75B+ in PPP projects executed, 
                100% financial close rate, and sustained partnerships with global leaders.
              </p>
            </motion.div>

            {/* Proof Anchors */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-10 py-10 border-t border-primary-foreground/20 mt-10"
            >
              {proofAnchors.map((anchor, index) => (
                <div key={index} className="text-center md:text-left">
                  <div className="font-display text-3xl lg:text-4xl font-bold text-accent-light">
                    {anchor.value}
                  </div>
                  <div className="text-sm font-semibold text-primary-foreground uppercase tracking-wider mt-1">
                    {anchor.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Process Timeline */}
        <section className="py-20 bg-secondary/30">
          <div className="container-elegant">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
                The Investment Journey
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                From opportunity identification to strategic exit, each stage follows rigorous standards.
              </p>
            </motion.div>

            {/* Process Steps */}
            <div className="space-y-16">
              {stages.map((stage, index) => (
                <motion.div
                  key={stage.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  viewport={{ once: true }}
                  className={`grid lg:grid-cols-2 gap-8 items-start ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}
                >
                  <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center">
                        <stage.icon className="w-8 h-8 text-accent" />
                      </div>
                      <div>
                        <span className="text-accent font-bold text-lg">Stage {stage.number}</span>
                        <h3 className="font-display text-2xl font-bold text-foreground">{stage.title}</h3>
                      </div>
                    </div>
                    <p className="text-sm text-accent font-medium uppercase tracking-wider mb-3">
                      {stage.subtitle}
                    </p>
                    <p className="text-muted-foreground leading-relaxed mb-6">
                      {stage.description}
                    </p>
                  </div>

                  <Card className={`border-border/50 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                    <CardContent className="p-6">
                      {/* Stage 1: Details and Sources */}
                      {stage.details && (
                        <>
                          <h4 className="font-semibold text-foreground mb-4">Strategic Fit Criteria</h4>
                          <ul className="grid grid-cols-2 gap-2 mb-6">
                            {stage.details.map((detail, idx) => (
                              <li key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                                <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0" />
                                {detail}
                              </li>
                            ))}
                          </ul>
                          <h4 className="font-semibold text-foreground mb-3">Sources of Opportunities</h4>
                          <ul className="space-y-2">
                            {stage.sources?.map((source, idx) => (
                              <li key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                                <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                                {source}
                              </li>
                            ))}
                          </ul>
                        </>
                      )}

                      {/* Stage 2: Dimensions */}
                      {stage.dimensions && (
                        <div className="space-y-4">
                          {stage.dimensions.map((dim, idx) => (
                            <div key={idx} className="border-b border-border/50 pb-3 last:border-0">
                              <h4 className="font-semibold text-foreground text-sm mb-2">{dim.title}</h4>
                              <div className="flex flex-wrap gap-2">
                                {dim.items.map((item, i) => (
                                  <span key={i} className="text-xs bg-secondary px-2 py-1 rounded text-muted-foreground">
                                    {item}
                                  </span>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Stage 3: Structures */}
                      {stage.structures && (
                        <div className="space-y-4">
                          {stage.structures.map((struct, idx) => (
                            <div key={idx} className="border-b border-border/50 pb-3 last:border-0">
                              <h4 className="font-semibold text-foreground text-sm">{struct.type}</h4>
                              <p className="text-xs text-muted-foreground mb-2">{struct.description}</p>
                              <div className="flex flex-wrap gap-1">
                                {struct.examples.map((ex, i) => (
                                  <span key={i} className="text-xs bg-accent/10 text-accent px-2 py-0.5 rounded">
                                    {ex}
                                  </span>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Stage 4: Capital Stack and Milestones */}
                      {stage.capitalStack && (
                        <>
                          <h4 className="font-semibold text-foreground mb-4">Typical Capital Structure</h4>
                          <div className="space-y-3 mb-6">
                            {stage.capitalStack.map((layer, idx) => (
                              <div key={idx} className="bg-secondary/50 rounded-lg p-3">
                                <h5 className="font-medium text-foreground text-sm mb-1">{layer.type}</h5>
                                <div className="flex flex-wrap gap-1">
                                  {layer.items.map((item, i) => (
                                    <span key={i} className="text-xs text-muted-foreground">
                                      {item}{i < layer.items.length - 1 ? ' •' : ''}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            ))}
                          </div>
                          <h4 className="font-semibold text-foreground mb-3">Financial Close Milestones</h4>
                          <div className="space-y-2">
                            {stage.milestones?.map((m, idx) => (
                              <div key={idx} className="flex items-center justify-between text-sm">
                                <span className="text-muted-foreground">{m.year}: {m.project}</span>
                                <span className="text-accent font-bold">{m.status}</span>
                              </div>
                            ))}
                          </div>
                        </>
                      )}

                      {/* Stage 5: Areas */}
                      {stage.areas && (
                        <div className="grid grid-cols-2 gap-4">
                          {stage.areas.map((area, idx) => (
                            <div key={idx}>
                              <h4 className="font-semibold text-foreground text-sm mb-2">{area.title}</h4>
                              <ul className="space-y-1">
                                {area.items.map((item, i) => (
                                  <li key={i} className="text-xs text-muted-foreground flex items-center gap-1">
                                    <div className="w-1 h-1 rounded-full bg-accent" />
                                    {item}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Stage 6: Exit Info */}
                      {stage.exitTriggers && (
                        <>
                          <h4 className="font-semibold text-foreground mb-3">Exit Triggers</h4>
                          <div className="flex flex-wrap gap-2 mb-6">
                            {stage.exitTriggers.map((trigger, idx) => (
                              <span key={idx} className="text-xs bg-secondary px-2 py-1 rounded text-muted-foreground">
                                {trigger}
                              </span>
                            ))}
                          </div>
                          <h4 className="font-semibold text-foreground mb-3">Exit Paths</h4>
                          <div className="space-y-2">
                            {stage.exitPaths?.map((path, idx) => (
                              <div key={idx} className="flex items-start gap-2">
                                <CheckCircle2 className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                                <div>
                                  <span className="text-sm font-medium text-foreground">{path.type}</span>
                                  <p className="text-xs text-muted-foreground">{path.description}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-primary">
          <div className="container-elegant">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="max-w-4xl mx-auto text-center"
            >
              <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-6">
                Explore Our Financing Capabilities
              </h2>
              <p className="text-lg text-primary-foreground/80 mb-10 max-w-2xl mx-auto">
                Learn about the capital strength and business support services that enable our disciplined investment approach.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="/approach/financing-support">
                  <Button
                    size="lg"
                    className="bg-accent hover:bg-accent-dark text-foreground font-semibold px-8 py-6 text-lg shadow-gold"
                  >
                    Financing & Business Support
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </a>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-primary-foreground bg-white text-foreground hover:bg-primary-foreground hover:text-primary px-8 py-6 text-lg font-semibold"
                >
                  <FileText className="mr-2 w-5 h-5" />
                  Download PDF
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
