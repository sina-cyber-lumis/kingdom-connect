import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "Aramco East-West Pipeline Residential Compounds",
    stats: ["6 New Compounds", "1,700+ Units", "BOOT Structure"],
    status: "Operational",
    statusColor: "bg-emerald-500",
  },
  {
    title: "Haradh & Wudayhi Compounds",
    stats: ["SAR 2B+ Project", "1,330+ Units", "Under Construction"],
    status: "Active Construction",
    statusColor: "bg-amber-500",
  },
  {
    title: "M Hotel Makkah",
    stats: ["785 Rooms", "5-Star", "1.8 km from Masjid Al Haram"],
    status: "Operational Since 2016",
    statusColor: "bg-emerald-500",
  },
  {
    title: "Gate Gourmet Jeddah",
    stats: ["In-Flight Catering Facility", "200M+ Meals Annually", "Hajj/Umrah Support"],
    status: "Operational 2024",
    statusColor: "bg-emerald-500",
  },
];

export function TrackRecord() {
  return (
    <section id="track-record" className="section-padding bg-background">
      <div className="container-elegant">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-accent font-semibold tracking-wider uppercase text-sm"
          >
            Track Record
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-4 mb-6"
          >
            Selected Projects & Milestones
          </motion.h2>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative bg-gradient-to-br from-primary/5 to-primary/10 rounded-2xl overflow-hidden hover:shadow-elevated transition-all duration-500"
            >
              {/* Placeholder for project image */}
              <div className="h-48 bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                <div className="w-20 h-20 bg-primary/10 rounded-2xl flex items-center justify-center">
                  <span className="font-display text-4xl font-bold text-primary/40">
                    {project.title.charAt(0)}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <span className={`w-2 h-2 rounded-full ${project.statusColor}`} />
                  <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    {project.status}
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold text-foreground mb-4">
                  {project.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.stats.map((stat, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-secondary text-sm rounded-full text-secondary-foreground"
                    >
                      {stat}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <Button
            variant="outline"
            size="lg"
            className="border-accent text-accent hover:bg-accent hover:text-accent-foreground"
          >
            View More Projects
            <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
