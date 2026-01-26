import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";
import { 
  Wallet,
  Building,
  Handshake,
  Shield,
  Calculator,
  FileText,
  Users,
  Monitor,
  TrendingUp,
  ArrowRight,
  CheckCircle2,
  Landmark,
  Clock,
  Target
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const proofAnchors = [
  { value: "47", label: "Years Zero Defaults" },
  { value: "SAR 2.75B+", label: "Mega-Projects Financed" },
  { value: "6", label: "Diversified Sectors" },
  { value: "100%", label: "Financial Close Rate" },
];

const bankingPartners = {
  saudi: [
    "Al Rajhi Bank",
    "Saudi National Bank (SNB)",
    "Riyad Bank",
    "Banque Saudi Fransi",
    "Arab National Bank (ANB)",
    "Saudi British Bank (SABB)"
  ],
  international: [
    "HSBC Middle East",
    "Standard Chartered",
    "Citibank",
    "BNP Paribas"
  ],
  dfi: [
    "Islamic Development Bank (IsDB)",
    "Saudi Industrial Development Fund (SIDF)",
    "PIF co-investment opportunities"
  ]
};

const groupServices = [
  {
    icon: Calculator,
    title: "Finance & Accounting",
    description: "Centralized financial expertise across the portfolio",
    items: [
      "Shared CFO services",
      "Treasury management",
      "Audit coordination (Big 4)",
      "Financial reporting standards",
      "Tax planning & compliance",
      "Budgeting & forecasting"
    ]
  },
  {
    icon: FileText,
    title: "Legal & Compliance",
    description: "Regulatory navigation and legal support",
    items: [
      "Contract review & negotiation",
      "Regulatory filings & licensing",
      "Dispute resolution",
      "Corporate governance",
      "Compliance monitoring",
      "IP protection"
    ]
  },
  {
    icon: Users,
    title: "Human Resources",
    description: "Workforce excellence and Saudization",
    items: [
      "Recruitment & talent acquisition",
      "Training & development",
      "Compensation benchmarking",
      "Saudization compliance",
      "Performance management",
      "Leadership development"
    ]
  },
  {
    icon: Monitor,
    title: "IT & Cybersecurity (SNC)",
    description: "Technology infrastructure across portfolio",
    items: [
      "IT infrastructure design",
      "Cybersecurity & protection",
      "Data center services",
      "Enterprise software",
      "Network architecture",
      "20+ years expertise"
    ]
  },
  {
    icon: TrendingUp,
    title: "Strategy & Business Development",
    description: "Strategic planning and partnership facilitation",
    items: [
      "Market analysis",
      "Partnership identification",
      "M&A advisory",
      "Vision 2030 alignment",
      "Investor relations",
      "Strategic planning"
    ]
  },
  {
    icon: Shield,
    title: "Operational Excellence",
    description: "ISO certification and process improvement",
    items: [
      "ISO 9001 Quality Management",
      "ISO 45001 Health & Safety",
      "Continuous improvement",
      "Best practice sharing",
      "Global partner standards",
      "Efficiency benchmarking"
    ]
  }
];

const synergies = [
  {
    title: "Infrastructure + All Sectors",
    description: "ACGC provides construction and facility management for Asyad properties across the portfolio.",
    examples: ["M Hotel Makkah", "Sarah Village", "Gate Gourmet facility", "PPP compounds"]
  },
  {
    title: "Technology + Healthcare",
    description: "SNC provides IT infrastructure for all Asyad medical centers and digital health platforms.",
    examples: ["Medical center IT", "Hakeem Care platform", "Swiss Lab systems"]
  },
  {
    title: "Aviation Integration",
    description: "Integrated aviation services platform serving the complete passenger journey.",
    examples: ["Swissport ground handling", "Gate Gourmet catering", "UFC fueling"]
  },
  {
    title: "Real Estate + Infrastructure",
    description: "ACGC O&M services ensure asset performance and tenant satisfaction.",
    examples: ["Portfolio-wide facility management", "Higher NOI margins"]
  }
];

const capabilities = [
  {
    icon: Target,
    title: "Pursue Large-Scale Opportunities",
    description: "Ability to commit hundreds of millions of riyals in equity for mega-projects (PPP, airport consortiums, 500-station networks)"
  },
  {
    icon: Clock,
    title: "Maintain Patient Capital Approach",
    description: "No fund life cycles forcing premature exits. No quarterly earnings pressure. Multi-decade investment horizons."
  },
  {
    icon: Shield,
    title: "Weather Economic Cycles",
    description: "Diversified cash flows across 6 sectors provide resilience during downturns. Strong balance sheet enables countercyclical investing."
  },
  {
    icon: Handshake,
    title: "Attract Global Partners",
    description: "Financial credibility attracts Shell, Swissport, Gate Gourmet, PETRONAS. They need partners with capital strength."
  },
  {
    icon: TrendingUp,
    title: "Support Portfolio Company Growth",
    description: "Internal capital for expansion without dilutive external funding. Growth capital for Shell station rollout, Swiss Lab expansion."
  }
];

const capitalPriorities = [
  {
    priority: "1",
    title: "Maintain Financial Strength",
    items: ["Prudent leverage", "Adequate liquidity", "Covenant compliance"]
  },
  {
    priority: "2",
    title: "Fund Committed Projects",
    items: ["Equity for projects under construction", "Expansion capital", "Working capital"]
  },
  {
    priority: "3",
    title: "Pursue New Investments",
    items: ["Strategic acquisitions", "New partnerships", "PPP bid preparation"]
  },
  {
    priority: "4",
    title: "Return Capital (when appropriate)",
    items: ["Dividends from operations", "Special dividends post-exits", "Share buybacks"]
  }
];

export default function FinancingSupport() {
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
                <Wallet className="w-4 h-4" />
                Financing & Business Support
              </span>
              
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight mb-6">
                Capital Strength &{" "}
                <span className="text-accent-light">Lender Relationships</span>
              </h1>
              
              <p className="text-lg md:text-xl text-primary-foreground/80 max-w-3xl leading-relaxed">
                Asyad's financial capacity enables us to pursue billion-riyal projects and provide portfolio companies 
                with capital, expertise, and operational support. Strong balance sheet, established banking relationships, 
                and integrated group services.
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

        {/* Capital Base Section */}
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
                Our Capital Base
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Strong balance sheet and proven ability to deploy equity for mega-projects.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <Card className="h-full border-accent/30">
                  <CardContent className="p-8">
                    <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-6">
                      <Wallet className="w-7 h-7 text-accent" />
                    </div>
                    <h3 className="font-display text-2xl font-bold text-foreground mb-4">
                      Shareholder Equity
                    </h3>
                    <ul className="space-y-3">
                      <li className="flex items-center gap-3 text-muted-foreground">
                        <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0" />
                        Founder-led stability (47 years continuous operations)
                      </li>
                      <li className="flex items-center gap-3 text-muted-foreground">
                        <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0" />
                        Retained earnings from 47 years of operations
                      </li>
                      <li className="flex items-center gap-3 text-muted-foreground">
                        <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0" />
                        Diversified cash flows across 6 sectors
                      </li>
                      <li className="flex items-center gap-3 text-muted-foreground">
                        <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0" />
                        Low leverage at group level (prudent debt management)
                      </li>
                      <li className="flex items-center gap-3 text-muted-foreground">
                        <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0" />
                        Access to shareholder capital for new investments
                      </li>
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full border-border/50">
                  <CardContent className="p-8">
                    <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                      <Building className="w-7 h-7 text-primary" />
                    </div>
                    <h3 className="font-display text-2xl font-bold text-foreground mb-4">
                      Proof of Capital Strength
                    </h3>
                    <p className="text-muted-foreground mb-4">
                      Our ability to commit equity to mega-projects demonstrates financial capacity:
                    </p>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center border-b border-border/50 pb-2">
                        <span className="text-sm text-muted-foreground">SAR 2.75B Aramco Compounds (2012)</span>
                        <span className="text-accent font-bold">✓ Deployed</span>
                      </div>
                      <div className="flex justify-between items-center border-b border-border/50 pb-2">
                        <span className="text-sm text-muted-foreground">SAR 2B+ East-West Pipeline (2021)</span>
                        <span className="text-accent font-bold">✓ Deployed</span>
                      </div>
                      <div className="flex justify-between items-center border-b border-border/50 pb-2">
                        <span className="text-sm text-muted-foreground">Haradh & Wudayhi (2023)</span>
                        <span className="text-accent font-bold">✓ Deployed</span>
                      </div>
                      <div className="flex justify-between items-center border-b border-border/50 pb-2">
                        <span className="text-sm text-muted-foreground">500 Shell Stations</span>
                        <span className="text-accent font-bold">Ongoing</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Lender Relationships */}
        <section className="py-20 bg-background">
          <div className="container-elegant">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
                Established Banking Partnerships
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Over 47 years, Asyad has built deep relationships with Saudi and international lenders.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <Card className="h-full">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                      <Landmark className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="font-display text-xl font-bold text-foreground mb-4">
                      Saudi Commercial Banks
                    </h3>
                    <ul className="space-y-2">
                      {bankingPartners.saudi.map((bank, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                          {bank}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                      <Building className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="font-display text-xl font-bold text-foreground mb-4">
                      International Banks
                    </h3>
                    <ul className="space-y-2">
                      {bankingPartners.international.map((bank, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                          {bank}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-6 pt-4 border-t border-border/50">
                      <h4 className="font-semibold text-foreground text-sm mb-2">Islamic Financing</h4>
                      <p className="text-xs text-muted-foreground">
                        Sukuk issuance • Murabaha structures • Ijara arrangements
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <Card className="h-full">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                      <Shield className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="font-display text-xl font-bold text-foreground mb-4">
                      Development Finance
                    </h3>
                    <ul className="space-y-2">
                      {bankingPartners.dfi.map((inst, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                          {inst}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            </div>

            {/* Why Lenders Finance Us */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="mt-16"
            >
              <Card className="border-accent/30 bg-accent/5">
                <CardContent className="p-8">
                  <h3 className="font-display text-2xl font-bold text-foreground mb-6 text-center">
                    Why Lenders Finance Our Projects
                  </h3>
                  <div className="grid md:grid-cols-3 gap-6">
                    <div className="text-center">
                      <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
                        <CheckCircle2 className="w-8 h-8 text-accent" />
                      </div>
                      <h4 className="font-semibold text-foreground mb-2">Track Record</h4>
                      <p className="text-sm text-muted-foreground">47 years, zero defaults. Every debt obligation met on time.</p>
                    </div>
                    <div className="text-center">
                      <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
                        <Target className="w-8 h-8 text-accent" />
                      </div>
                      <h4 className="font-semibold text-foreground mb-2">Financial Close Capability</h4>
                      <p className="text-sm text-muted-foreground">100% success rate on committed mega-projects gives lenders confidence.</p>
                    </div>
                    <div className="text-center">
                      <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
                        <Shield className="w-8 h-8 text-accent" />
                      </div>
                      <h4 className="font-semibold text-foreground mb-2">Governance & Transparency</h4>
                      <p className="text-sm text-muted-foreground">Audited financials, Big 4 auditors, ISO certifications, board oversight.</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </section>

        {/* Capital Allocation */}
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
                Capital Allocation Discipline
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Asyad's capital allocation follows clear priorities to maintain strength while pursuing growth.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-4 gap-6">
              {capitalPriorities.map((priority, index) => (
                <motion.div
                  key={priority.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="h-full">
                    <CardContent className="p-6">
                      <div className="w-10 h-10 rounded-full bg-accent text-foreground font-bold flex items-center justify-center mb-4">
                        {priority.priority}
                      </div>
                      <h3 className="font-display text-lg font-bold text-foreground mb-3">
                        {priority.title}
                      </h3>
                      <ul className="space-y-2">
                        {priority.items.map((item, idx) => (
                          <li key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                            <div className="w-1 h-1 rounded-full bg-accent" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Group Services */}
        <section className="py-20 bg-background">
          <div className="container-elegant">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
                Group Services & Shared Capabilities
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Portfolio companies benefit from Asyad's group-level capabilities and expertise. 
                This creates value beyond just capital provision.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {groupServices.map((service, index) => (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="h-full hover:border-accent/30 transition-colors">
                    <CardContent className="p-6">
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                        <service.icon className="w-6 h-6 text-primary" />
                      </div>
                      <h3 className="font-display text-lg font-bold text-foreground mb-2">
                        {service.title}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        {service.description}
                      </p>
                      <ul className="grid grid-cols-2 gap-1">
                        {service.items.map((item, idx) => (
                          <li key={idx} className="flex items-center gap-1 text-xs text-muted-foreground">
                            <div className="w-1 h-1 rounded-full bg-accent" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Synergies */}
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
                Synergies Across Portfolio
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Group structure enables synergies that standalone entities cannot achieve.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-6">
              {synergies.map((synergy, index) => (
                <motion.div
                  key={synergy.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="h-full">
                    <CardContent className="p-6">
                      <h3 className="font-display text-lg font-bold text-foreground mb-2">
                        {synergy.title}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        {synergy.description}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {synergy.examples.map((example, idx) => (
                          <span key={idx} className="text-xs bg-accent/10 text-accent px-2 py-1 rounded">
                            {example}
                          </span>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* What Capital Enables */}
        <section className="py-20 bg-background">
          <div className="container-elegant">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
                Financial Strength Enables Strategic Flexibility
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {capabilities.map((cap, index) => (
                <motion.div
                  key={cap.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="h-full border-border/50">
                    <CardContent className="p-6">
                      <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                        <cap.icon className="w-6 h-6 text-accent" />
                      </div>
                      <h3 className="font-display text-lg font-bold text-foreground mb-2">
                        {cap.title}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {cap.description}
                      </p>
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
                Partner With Us
              </h2>
              <p className="text-lg text-primary-foreground/80 mb-10 max-w-2xl mx-auto">
                Connect with our team to explore co-investment, partnerships, or business support services.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  size="lg"
                  className="bg-accent hover:bg-accent-dark text-foreground font-semibold px-8 py-6 text-lg shadow-gold"
                >
                  Contact Us
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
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
