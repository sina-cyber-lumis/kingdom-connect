import { motion } from "framer-motion";
import { ArrowRight, Building2, Home, Hotel, ShoppingBag, Dumbbell, Heart, UtensilsCrossed, Gem, Sparkles, MapPin, Users, TrendingUp, Target, Calendar, Square, TreePine, GraduationCap, Landmark, Star, Bath, Wine, Store } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import heroImage from "@/assets/sectors/realestate-hero.jpg";

const proofAnchors = [
  { value: "90%", label: "Yield-Generating", sublabel: "Portfolio Composition" },
  { value: "785", label: "Hotel Rooms", sublabel: "M Hotel Makkah" },
  { value: "952", label: "Residential Units", sublabel: "Sarah Village" },
  { value: "SAR 600M+", label: "Pipeline", sublabel: "Active Development" },
];

const sarahVillageAmenities = [
  {
    icon: Dumbbell,
    title: "Sports & Fitness",
    items: ["Sports centers", "Indoor facilities", "Outdoor courts", "Swimming pools"]
  },
  {
    icon: ShoppingBag,
    title: "Retail & Dining",
    items: ["Retail stores", "Restaurants", "Cafes and lounges", "Convenience stores"]
  },
  {
    icon: Heart,
    title: "Medical Services",
    items: ["Medical clinic", "Pharmacy", "Emergency care"]
  }
];

const mHotelFacilities = [
  {
    icon: UtensilsCrossed,
    title: "Dining",
    items: ["All-day dining restaurant", "2 coffee lounge areas", "Room service"]
  },
  {
    icon: ShoppingBag,
    title: "Retail",
    items: ["Retail space for shopping convenience", "Proximity to Makkah commercial district"]
  }
];

const bulgariAmenities = [
  {
    icon: Bath,
    title: "Spa & Wellness",
    items: ["1,300 sq. m. spa (one of Paris's largest)", "Health club and fitness center", "Treatment rooms and relaxation areas"]
  },
  {
    icon: Wine,
    title: "Dining & Lounge",
    items: ["Restaurant featuring Italian and French cuisine", "Bar with curated wine and cocktail program", "Lounge for guests and visitors"]
  },
  {
    icon: Gem,
    title: "Luxury Retail",
    items: ["Corner retail space rented to ARIJE", "Premium location on Avenue George V"]
  }
];

const visionContributions = [
  {
    category: "Hospitality",
    items: [
      {
        title: "785 Operational Hotel Rooms (M Hotel Makkah)",
        description: "Directly supporting Hajj/Umrah capacity targets. Premium accommodations near Masjid Al Haram. 2016 launch timing ahead of Vision 2030 tourism expansion."
      },
      {
        title: "76 Ultra-Luxury Rooms (Bulgari Paris)",
        description: "Demonstrates international hospitality investment capability. Premium asset management and operations expertise."
      }
    ]
  },
  {
    category: "Residential",
    items: [
      {
        title: "952 Residential Units (Sarah Village, Al Khobar)",
        description: "Quality family housing supporting workforce retention. Community amenities improving quality of life. Ongoing expansion responding to demand."
      },
      {
        title: "200+ Units Under Development (Yamamah Project, Jeddah)",
        description: "SAR 400M investment in residential supply. Phased delivery over 3 years addressing housing demand."
      }
    ]
  },
  {
    category: "Commercial",
    items: [
      {
        title: "SAR 190M+ Kings Road Commercial Project (Under Construction)",
        description: "Mixed-use retail and office space. 30,000 sqm built-up area. Supporting business sector growth and economic diversification."
      },
      {
        title: "Training Facilities Operational (SDT Jeddah, SDT Riyadh)",
        description: "Supporting skills development and workforce training. Education infrastructure aligned with Vision 2030 human capital objectives."
      }
    ]
  }
];

const stats = [
  { value: "785", label: "Hotel Rooms", sublabel: "M Hotel Makkah Operational" },
  { value: "952", label: "Residential Units", sublabel: "Sarah Village" },
  { value: "SAR 600M+", label: "Active Development", sublabel: "Pipeline" },
  { value: "90%", label: "Yield-Generating", sublabel: "Portfolio" },
];

export default function RealEstate() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Real Estate & Hospitality"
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
                <Building2 className="w-4 h-4" />
                Real Estate & Hospitality
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight mb-6"
            >
              Building Value.{" "}
              <span className="text-accent-light">Generating Yield.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl text-primary-foreground/80 max-w-2xl mb-10 leading-relaxed"
            >
              From 60% land bank to 90% yield-generating assets. Residential compounds, 5-star hotels, 
              commercial developments across Saudi Arabia and international markets.
            </motion.p>

            {/* Proof Anchors */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-6 py-8 border-t border-primary-foreground/20"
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
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-20 bg-background">
        <div className="container-elegant">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="max-w-4xl"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-8">
              Overview & Strategic Positioning
            </h2>
            <div className="prose prose-lg text-muted-foreground space-y-6">
              <p>
                Asyad manages a diversified real estate portfolio strategically focused on yield generation 
                and the development of real estate clusters. Over the past decade, we have deliberately 
                transformed our portfolio from speculative land holdings to operational, income-producing assets.
              </p>
              <div className="bg-muted/50 p-6 rounded-lg border border-border">
                <h3 className="font-display text-xl font-bold text-foreground mb-4">Our Competitive Advantage</h3>
                <p className="text-muted-foreground mb-4">
                  <strong className="text-foreground">Operational discipline.</strong> We don't just develop real estate—we operate it.
                </p>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <Home className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                    <span>Our residential compounds serve families and workforces (Sarah Village: 952 units)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Hotel className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                    <span>Our hotels serve pilgrims and luxury travelers (M Hotel Makkah: 785 rooms)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Building2 className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                    <span>Our commercial properties generate rental income (Kings Road, Yamamah Project)</span>
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Portfolio Transformation */}
      <section className="py-20 bg-muted/30">
        <div className="container-elegant">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Portfolio Transformation
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              A deliberate shift from speculative land holdings to operational, income-producing assets.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Card className="h-full border-border/50">
                <CardContent className="p-8">
                  <div className="text-center mb-6">
                    <span className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">2008 Portfolio</span>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                      <span className="font-medium text-foreground">Land Bank</span>
                      <span className="text-2xl font-bold text-muted-foreground">60%</span>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                      <span className="font-medium text-foreground">Operational Assets</span>
                      <span className="text-2xl font-bold text-accent">40%</span>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mt-4 text-center">Undeveloped holdings</p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Card className="h-full border-accent/30 bg-accent/5">
                <CardContent className="p-8">
                  <div className="text-center mb-6">
                    <span className="text-sm font-semibold text-accent uppercase tracking-wider">2024 Portfolio</span>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                      <span className="font-medium text-foreground">Land Bank</span>
                      <span className="text-2xl font-bold text-muted-foreground">10%</span>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-accent/20 rounded-lg border border-accent/30">
                      <span className="font-medium text-foreground">Operational Assets</span>
                      <span className="text-2xl font-bold text-accent">90%</span>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mt-4 text-center">Yield-generating & actively developing</p>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="mt-12 max-w-3xl mx-auto"
          >
            <div className="bg-primary/5 p-6 rounded-lg border border-primary/20">
              <h3 className="font-display text-lg font-bold text-foreground mb-3">What This Shift Means</h3>
              <p className="text-muted-foreground text-sm">
                Asyad has deliberately exited speculative land holding in favor of operational real estate. 
                Every asset in our portfolio today either generates rental income, hotel revenues, or is under 
                active development with defined timelines and pre-leasing commitments.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Residential Portfolio */}
      <section className="py-20 bg-background">
        <div className="container-elegant">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
              <Home className="w-4 h-4" />
              Residential Portfolio
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
              Quality Housing Across Markets
            </h2>
          </motion.div>

          {/* Sarah Village */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <Card className="overflow-hidden border-border/50">
              <CardContent className="p-0">
                <div className="grid lg:grid-cols-2">
                  <div className="p-8 lg:p-12">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
                        <Home className="w-6 h-6 text-accent" />
                      </div>
                      <div>
                        <h3 className="font-display text-2xl font-bold text-foreground">Sarah Village</h3>
                        <p className="text-muted-foreground">Al Khobar, Eastern Province</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-8">
                      <div className="bg-muted/50 p-4 rounded-lg">
                        <div className="text-2xl font-bold text-accent">952</div>
                        <div className="text-sm text-muted-foreground">Residential Units</div>
                      </div>
                      <div className="bg-muted/50 p-4 rounded-lg">
                        <div className="text-2xl font-bold text-accent">1.5 km²</div>
                        <div className="text-sm text-muted-foreground">Total Area</div>
                      </div>
                      <div className="bg-muted/50 p-4 rounded-lg">
                        <div className="text-2xl font-bold text-accent">15</div>
                        <div className="text-sm text-muted-foreground">Neighborhoods</div>
                      </div>
                      <div className="bg-muted/50 p-4 rounded-lg">
                        <div className="text-2xl font-bold text-accent">Operational</div>
                        <div className="text-sm text-muted-foreground">Status</div>
                      </div>
                    </div>

                    <p className="text-muted-foreground mb-6">
                      Each neighborhood overlooks landscaped parks with lawns, rock gardens, gazebos, 
                      paved walkways, children's play areas, and community gathering spaces.
                    </p>

                    <div className="bg-primary/5 p-4 rounded-lg border border-primary/20">
                      <p className="text-sm text-muted-foreground">
                        <strong className="text-foreground">Target Market:</strong> Saudi families, expatriate workforce 
                        (particularly Aramco employees), mid- to high-income households prioritizing community 
                        amenities and security.
                      </p>
                    </div>
                  </div>

                  <div className="bg-muted/30 p-8 lg:p-12">
                    <h4 className="font-display text-lg font-bold text-foreground mb-6">Community Facilities</h4>
                    <div className="space-y-6">
                      {sarahVillageAmenities.map((amenity, index) => (
                        <div key={index} className="flex gap-4">
                          <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                            <amenity.icon className="w-5 h-5 text-accent" />
                          </div>
                          <div>
                            <h5 className="font-semibold text-foreground mb-2">{amenity.title}</h5>
                            <ul className="space-y-1">
                              {amenity.items.map((item, idx) => (
                                <li key={idx} className="text-sm text-muted-foreground flex items-center gap-2">
                                  <span className="w-1.5 h-1.5 rounded-full bg-accent/60" />
                                  {item}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Other Residential Properties */}
          <div className="grid md:grid-cols-2 gap-8">
            {/* Sakina Compound */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Card className="h-full border-border/50">
                <CardContent className="p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                      <Home className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-bold text-foreground">Sakina Compound</h3>
                      <p className="text-sm text-muted-foreground">Jeddah, South Obhur</p>
                    </div>
                  </div>
                  <div className="space-y-4 mb-6">
                    <div className="flex justify-between items-center py-2 border-b border-border/50">
                      <span className="text-muted-foreground">Units</span>
                      <span className="font-semibold text-foreground">40 apartments + 16 villas</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-border/50">
                      <span className="text-muted-foreground">Unit Sizes</span>
                      <span className="font-semibold text-foreground">120 - 400 sqm</span>
                    </div>
                    <div className="flex justify-between items-center py-2">
                      <span className="text-muted-foreground">Status</span>
                      <span className="font-semibold text-accent">Operational</span>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Families and professionals seeking quality housing in Jeddah's growing northern corridor.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            {/* Sienna Views */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full border-border/50">
                <CardContent className="p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                      <TreePine className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-bold text-foreground">Sienna Views</h3>
                      <p className="text-sm text-muted-foreground">Dubai, UAE - Jumeirah Golf Estates</p>
                    </div>
                  </div>
                  <div className="space-y-4 mb-6">
                    <div className="flex justify-between items-center py-2 border-b border-border/50">
                      <span className="text-muted-foreground">Units</span>
                      <span className="font-semibold text-foreground">36 luxury villas</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-border/50">
                      <span className="text-muted-foreground">Villa Sizes</span>
                      <span className="font-semibold text-foreground">5,000 - 7,500 sq. ft.</span>
                    </div>
                    <div className="flex justify-between items-center py-2">
                      <span className="text-muted-foreground">Status</span>
                      <span className="font-semibold text-accent">Operational</span>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Villas overlook Greg Norman-designed championship golf course. Demonstrates Asyad's 
                    international real estate development experience.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Hospitality Portfolio */}
      <section className="py-20 bg-muted/30">
        <div className="container-elegant">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
              <Hotel className="w-4 h-4" />
              Hospitality Portfolio
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
              Premium Accommodations Worldwide
            </h2>
          </motion.div>

          {/* M Hotel Makkah */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <Card className="overflow-hidden border-border/50">
              <CardContent className="p-0">
                <div className="grid lg:grid-cols-2">
                  <div className="p-8 lg:p-12">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
                        <Hotel className="w-6 h-6 text-accent" />
                      </div>
                      <div>
                        <h3 className="font-display text-2xl font-bold text-foreground">M Hotel Makkah</h3>
                        <p className="text-muted-foreground">by Millennium • 5-Star</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-8">
                      <div className="bg-muted/50 p-4 rounded-lg">
                        <div className="text-2xl font-bold text-accent">785</div>
                        <div className="text-sm text-muted-foreground">Rooms & Suites</div>
                      </div>
                      <div className="bg-muted/50 p-4 rounded-lg">
                        <div className="text-2xl font-bold text-accent">1.8 km</div>
                        <div className="text-sm text-muted-foreground">From Masjid Al Haram</div>
                      </div>
                      <div className="bg-muted/50 p-4 rounded-lg">
                        <div className="text-2xl font-bold text-accent">2016</div>
                        <div className="text-sm text-muted-foreground">Launch Year</div>
                      </div>
                      <div className="bg-muted/50 p-4 rounded-lg">
                        <div className="text-2xl font-bold text-accent">5-Star</div>
                        <div className="text-sm text-muted-foreground">Rating</div>
                      </div>
                    </div>

                    <div className="bg-primary/5 p-4 rounded-lg border border-primary/20 mb-6">
                      <p className="text-sm text-muted-foreground">
                        <strong className="text-foreground">Primary Market:</strong> Hajj and Umrah pilgrims seeking 
                        premium accommodations. Walking distance to holy site with shuttle service availability.
                      </p>
                    </div>
                  </div>

                  <div className="bg-muted/30 p-8 lg:p-12">
                    <h4 className="font-display text-lg font-bold text-foreground mb-6">Facilities & Services</h4>
                    <div className="space-y-6">
                      {mHotelFacilities.map((facility, index) => (
                        <div key={index} className="flex gap-4">
                          <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                            <facility.icon className="w-5 h-5 text-accent" />
                          </div>
                          <div>
                            <h5 className="font-semibold text-foreground mb-2">{facility.title}</h5>
                            <ul className="space-y-1">
                              {facility.items.map((item, idx) => (
                                <li key={idx} className="text-sm text-muted-foreground flex items-center gap-2">
                                  <span className="w-1.5 h-1.5 rounded-full bg-accent/60" />
                                  {item}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-8 p-4 bg-accent/10 rounded-lg">
                      <p className="text-sm text-muted-foreground">
                        <Star className="w-4 h-4 text-accent inline mr-2" />
                        <strong className="text-foreground">Vision 2030 Alignment:</strong> Directly supporting 
                        target of 30 million Hajj/Umrah visitors annually.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Bulgari Hotel Paris */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Card className="overflow-hidden border-accent/30 bg-gradient-to-br from-background to-accent/5">
              <CardContent className="p-0">
                <div className="grid lg:grid-cols-2">
                  <div className="p-8 lg:p-12">
                    <div className="flex items-center gap-3 mb-2">
                      <Gem className="w-6 h-6 text-accent" />
                      <span className="text-sm font-semibold text-accent uppercase tracking-wider">Ultra-Luxury</span>
                    </div>
                    <h3 className="font-display text-2xl font-bold text-foreground mb-2">Bulgari Hotel Paris</h3>
                    <p className="text-muted-foreground mb-6">30 Avenue George V, Eighth Arrondissement</p>

                    <div className="grid grid-cols-2 gap-4 mb-8">
                      <div className="bg-muted/50 p-4 rounded-lg">
                        <div className="text-2xl font-bold text-accent">76</div>
                        <div className="text-sm text-muted-foreground">Total Rooms</div>
                      </div>
                      <div className="bg-muted/50 p-4 rounded-lg">
                        <div className="text-2xl font-bold text-accent">50%</div>
                        <div className="text-sm text-muted-foreground">Junior Suites</div>
                      </div>
                      <div className="bg-muted/50 p-4 rounded-lg">
                        <div className="text-2xl font-bold text-accent">34%</div>
                        <div className="text-sm text-muted-foreground">Larger Suites</div>
                      </div>
                      <div className="bg-muted/50 p-4 rounded-lg">
                        <div className="text-2xl font-bold text-accent">1,300 m²</div>
                        <div className="text-sm text-muted-foreground">Spa Area</div>
                      </div>
                    </div>

                    <div className="bg-primary/5 p-4 rounded-lg border border-primary/20">
                      <h4 className="font-semibold text-foreground mb-2">Paris Golden Triangle Location</h4>
                      <p className="text-sm text-muted-foreground">
                        Proximity to Arc de Triomphe, Place de la Concorde, Champs-Élysées. Surrounded by 
                        Louis Vuitton, Christian Dior, Chanel boutiques and LVMH headquarters.
                      </p>
                    </div>
                  </div>

                  <div className="bg-muted/30 p-8 lg:p-12">
                    <h4 className="font-display text-lg font-bold text-foreground mb-6">Facilities & Amenities</h4>
                    <div className="space-y-6">
                      {bulgariAmenities.map((amenity, index) => (
                        <div key={index} className="flex gap-4">
                          <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                            <amenity.icon className="w-5 h-5 text-accent" />
                          </div>
                          <div>
                            <h5 className="font-semibold text-foreground mb-2">{amenity.title}</h5>
                            <ul className="space-y-1">
                              {amenity.items.map((item, idx) => (
                                <li key={idx} className="text-sm text-muted-foreground flex items-center gap-2">
                                  <span className="w-1.5 h-1.5 rounded-full bg-accent/60" />
                                  {item}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-8 p-4 bg-accent/10 rounded-lg">
                      <p className="text-sm text-muted-foreground">
                        <Sparkles className="w-4 h-4 text-accent inline mr-2" />
                        <strong className="text-foreground">Significance:</strong> Demonstrates Asyad's 
                        international hospitality investment capability in the world's most competitive luxury market.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Commercial Portfolio */}
      <section className="py-20 bg-background">
        <div className="container-elegant">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
              <Building2 className="w-4 h-4" />
              Commercial Portfolio
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
              Strategic Development Projects
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Kings Road */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Card className="h-full border-border/50">
                <CardContent className="p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
                      <Store className="w-6 h-6 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-bold text-foreground">Kings Road Commercial</h3>
                      <p className="text-sm text-muted-foreground">Jeddah • Under Construction</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="bg-muted/50 p-3 rounded-lg text-center">
                      <div className="text-lg font-bold text-accent">SAR 190M+</div>
                      <div className="text-xs text-muted-foreground">Project Value</div>
                    </div>
                    <div className="bg-muted/50 p-3 rounded-lg text-center">
                      <div className="text-lg font-bold text-accent">30,000 sqm</div>
                      <div className="text-xs text-muted-foreground">Built-Up Area</div>
                    </div>
                    <div className="bg-muted/50 p-3 rounded-lg text-center">
                      <div className="text-lg font-bold text-foreground">G+7</div>
                      <div className="text-xs text-muted-foreground">Structure</div>
                    </div>
                    <div className="bg-muted/50 p-3 rounded-lg text-center">
                      <div className="text-lg font-bold text-foreground">22 Months</div>
                      <div className="text-xs text-muted-foreground">Timeline</div>
                    </div>
                  </div>

                  <p className="text-sm text-muted-foreground">
                    Mixed-use retail and office spaces (60-450 sqm units). Target tenants include retail, 
                    corporate offices, professional services, and healthcare clinics.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            {/* Yamamah Project */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full border-border/50">
                <CardContent className="p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
                      <Building2 className="w-6 h-6 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-bold text-foreground">Yamamah Project</h3>
                      <p className="text-sm text-muted-foreground">Jeddah, Salamah District • Under Development</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="bg-muted/50 p-3 rounded-lg text-center">
                      <div className="text-lg font-bold text-accent">SAR 400M</div>
                      <div className="text-xs text-muted-foreground">Project Value</div>
                    </div>
                    <div className="bg-muted/50 p-3 rounded-lg text-center">
                      <div className="text-lg font-bold text-accent">200+</div>
                      <div className="text-xs text-muted-foreground">Total Units</div>
                    </div>
                    <div className="bg-muted/50 p-3 rounded-lg text-center">
                      <div className="text-lg font-bold text-foreground">15,000 sqm</div>
                      <div className="text-xs text-muted-foreground">Land Area</div>
                    </div>
                    <div className="bg-muted/50 p-3 rounded-lg text-center">
                      <div className="text-lg font-bold text-foreground">3 Years</div>
                      <div className="text-xs text-muted-foreground">Timeline</div>
                    </div>
                  </div>

                  <p className="text-sm text-muted-foreground">
                    3 phases: 79x 2-bed + 49x 3-bed + 3 penthouses (Phase 1), 75x 1-bed + 5 studios (Phase 2), 
                    76x 1-bed (Phase 3). Unit sizes 60-150 sqm.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Training Facilities */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Card className="border-border/50">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
                    <GraduationCap className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-foreground">Saudi Development & Training Facilities</h3>
                    <p className="text-sm text-muted-foreground">Fund Manager: Malaz Capital • Operational</p>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <h4 className="font-semibold text-foreground flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-accent" />
                      SDT Jeddah
                    </h4>
                    <div className="bg-muted/50 p-4 rounded-lg space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Land Plot</span>
                        <span className="text-sm font-medium text-foreground">14,230 sqm</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Built-Up Area</span>
                        <span className="text-sm font-medium text-foreground">10,625 sqm</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Completed</span>
                        <span className="text-sm font-medium text-foreground">2019</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-semibold text-foreground flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-accent" />
                      SDT Riyadh
                    </h4>
                    <div className="bg-muted/50 p-4 rounded-lg space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Land Area</span>
                        <span className="text-sm font-medium text-foreground">37,200 sqm</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Built-Up Area</span>
                        <span className="text-sm font-medium text-foreground">23,186 sqm</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Road Frontage</span>
                        <span className="text-sm font-medium text-foreground">155m on King Abdulaziz Rd</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 p-4 bg-primary/5 rounded-lg border border-primary/20">
                  <p className="text-sm text-muted-foreground">
                    <strong className="text-foreground">Vision 2030 Alignment:</strong> Training facilities 
                    support Saudi Arabia's skills development objectives, vocational training infrastructure, 
                    and workforce development aligned with human capital priorities.
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Vision 2030 Alignment */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container-elegant">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/20 text-accent-light text-sm font-medium mb-4">
              <Target className="w-4 h-4" />
              Vision 2030 Alignment
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
              Tourism Development | Quality of Life | Real Estate Growth
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {visionContributions.map((contribution, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full bg-primary-foreground/10 border-primary-foreground/20">
                  <CardContent className="p-6">
                    <h3 className="font-display text-lg font-bold text-accent-light mb-4">
                      {contribution.category}
                    </h3>
                    <div className="space-y-4">
                      {contribution.items.map((item, idx) => (
                        <div key={idx} className="border-l-2 border-accent/50 pl-4">
                          <h4 className="font-semibold text-primary-foreground text-sm mb-1">{item.title}</h4>
                          <p className="text-xs text-primary-foreground/70">{item.description}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 py-10 border-t border-primary-foreground/20"
          >
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="font-display text-3xl lg:text-4xl font-bold text-accent-light">
                  {stat.value}
                </div>
                <div className="text-sm font-semibold text-primary-foreground uppercase tracking-wider mt-1">
                  {stat.label}
                </div>
                <div className="text-xs text-primary-foreground/60 mt-1">
                  {stat.sublabel}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Closing Statement */}
      <section className="py-20 bg-muted/30">
        <div className="container-elegant">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
              Building Value. Operating with Discipline.
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Asyad's real estate portfolio is not a collection of properties—it is a platform for value creation. 
              We develop with intention. We operate with discipline. We generate yield with consistency.
            </p>
            <div className="grid md:grid-cols-4 gap-4 max-w-3xl mx-auto">
              {[
                "Quality over quantity",
                "Operations over speculation", 
                "Cash flow over appreciation",
                "Long-term value over short-term exits"
              ].map((principle, index) => (
                <div key={index} className="bg-primary/5 p-4 rounded-lg border border-primary/20">
                  <p className="text-sm font-medium text-foreground">{principle}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-background">
        <div className="container-elegant">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
              Ready to Discuss Real Estate & Hospitality Opportunities?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-10">
              Whether you're an investor seeking yield-generating assets, a developer exploring joint ventures, 
              or a partner interested in Saudi Arabia's hospitality growth, Asyad brings operational discipline 
              and 47 years of experience.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-accent hover:bg-accent-dark text-black font-semibold px-8 py-6 text-lg shadow-gold"
              >
                Discuss Real Estate Opportunities
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-foreground text-black hover:bg-foreground hover:text-white px-8 py-6 text-lg font-semibold"
              >
                Download Portfolio Overview
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
