import { motion } from "framer-motion";
import { Building, Handshake, Plane, Zap, Home, Heart, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const sectors = [
  {
    icon: Building,
    title: "Infrastructure & Facility Management",
    metrics: ["3,500+ Professionals", "40+ Years Experience", "ISO 9001 & 45001 Certified"],
    subsidiaries: ["Arabian Castles (ACGC)", "Four Corners International"],
    color: "from-blue-600 to-blue-800",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80",
    blackOverlay: true,
  },
  {
    icon: Handshake,
    title: "Public-Private Partnerships",
    metrics: ["SAR 2.75B+ Delivered", "10%+ IRR Hurdle Rate", "Aramco Projects Under Operation"],
    subsidiaries: ["East-West Pipeline Project", "Haradh & Wudayhi Compounds", "Abu Ali Residential"],
    color: "bronze",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
    blackOverlay: true,
  },
  {
    icon: Plane,
    title: "Aviation Support Services",
    metrics: ["5 Major Airports", "51% Swissport Partnership", "Gate Gourmet Jeddah Operational"],
    subsidiaries: ["Swissport Saudi Arabia", "Gate Gourmet AlSaudia", "United Fuel Company", "PrivatAir Saudi Arabia"],
    color: "from-sky-600 to-sky-800",
    image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&q=80",
    blackOverlay: true,
  },
  {
    icon: Zap,
    title: "Energy & Technology",
    metrics: ["500 Shell Stations Planned", "20+ Years Technology Services", "4 Kingdom Branches"],
    subsidiaries: ["Wafi Energy (Shell Licensee)", "SNC (Systems Integration)", "Hakeem Care (Health Tech)", "ATTS (Power & Water)"],
    color: "from-amber-600 to-amber-800",
    image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800&q=80",
  },
  {
    icon: Home,
    title: "Real Estate & Hospitality",
    metrics: ["90% Yield-Generating Assets", "785 Rooms (M Hotel Makkah)", "952 Units (Sarah Village)"],
    subsidiaries: ["M Hotel by Millennium", "Sarah Village Compound", "Bulgari Hotel Paris", "Commercial Developments"],
    color: "from-rose-600 to-rose-800",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
  },
  {
    icon: Heart,
    title: "Healthcare & Pharmaceutical",
    metrics: ["35+ Doctors, 3,000+ Patients", "24 Daily Surgeries (MRC Cure)", "8 Labs + 12 Centers Planned"],
    subsidiaries: ["European Medical Center", "Al-Manar Medical Center", "MRC Cure", "Deef Pharmaceutical", "Swiss Lab"],
    color: "from-violet-600 to-violet-800",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&q=80",
  },
];

export function SectorsGrid() {
  return (
    <section id="sectors" className="pt-20 lg:pt-28 pb-10 lg:pb-14 bg-secondary/30">
      <div className="container-elegant">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-accent font-semibold tracking-wider uppercase text-sm"
          >
            Our Portfolio
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-4 mb-6"
          >
            Six Sectors. One Integrated Platform.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-muted-foreground"
          >
            Each sector is anchored by proven subsidiaries, strategic partnerships with global leaders, 
            and measurable contributions to Saudi Arabia's Vision 2030 objectives.
          </motion.p>
        </div>

        {/* Sectors Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sectors.map((sector, index) => (
            <motion.div
              key={sector.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group bg-card rounded-2xl overflow-hidden shadow-card hover:shadow-elevated transition-all duration-500"
            >
              {/* Header with gradient and image */}
              <div className={`relative h-48 overflow-hidden`}>
                <img 
                  src={sector.image} 
                  alt={sector.title}
                  className="w-full h-full object-cover"
                />
                <div className={`absolute inset-0 ${sector.blackOverlay ? 'bg-black/50' : sector.color === 'bronze' ? 'bg-accent opacity-80' : `bg-gradient-to-br ${sector.color} opacity-80`}`} />
                <div className="absolute inset-0 p-6 flex flex-col justify-between">
                  <div className="flex items-start justify-between">
                    <div className={`w-12 h-12 ${sector.color === 'bronze' ? 'bg-foreground/20' : 'bg-white/20'} rounded-xl flex items-center justify-center backdrop-blur-sm`}>
                      <sector.icon className={`w-6 h-6 ${sector.color === 'bronze' ? 'text-foreground' : 'text-white'}`} />
                    </div>
                    <ArrowRight className={`w-5 h-5 ${sector.color === 'bronze' ? 'text-foreground/60 group-hover:text-foreground' : 'text-white/60 group-hover:text-white'} group-hover:translate-x-1 transition-all`} />
                  </div>
                  <h3 className={`font-display text-xl font-bold ${sector.color === 'bronze' ? 'text-foreground' : 'text-white'}`}>
                    {sector.title}
                  </h3>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Metrics */}
                <div className="space-y-2 mb-6">
                  {sector.metrics.map((metric, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-2 text-sm text-muted-foreground"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                      {metric}
                    </div>
                  ))}
                </div>

                {/* Subsidiaries */}
                <div className="pt-4 border-t border-border">
                  <p className="text-xs uppercase tracking-wider text-muted-foreground mb-3">
                    Key Subsidiaries
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {sector.subsidiaries.slice(0, 3).map((sub, i) => (
                      <span
                        key={i}
                        className="px-2 py-1 bg-secondary text-xs rounded-md text-secondary-foreground"
                      >
                        {sub}
                      </span>
                    ))}
                    {sector.subsidiaries.length > 3 && (
                      <span className="px-2 py-1 text-xs text-muted-foreground">
                        +{sector.subsidiaries.length - 3} more
                      </span>
                    )}
                  </div>
                </div>

                {/* CTA */}
                <Button
                  variant="ghost"
                  className="w-full mt-6 text-accent hover:text-accent hover:bg-accent/10"
                >
                  Explore {sector.title.split(" ")[0]}
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
