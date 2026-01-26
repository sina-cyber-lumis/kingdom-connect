import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";
import { 
  Phone,
  Mail,
  Globe,
  MapPin,
  Clock,
  FileText,
  Building2,
  Handshake,
  Users,
  Landmark,
  Send,
  Download,
  CheckCircle2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { z } from "zod";

const inquiryTypes = [
  { icon: Handshake, title: "Joint Ventures & Strategic Partnerships", description: "Global corporations seeking Saudi market entry across our six business sectors" },
  { icon: Users, title: "Co-Investment Opportunities", description: "Institutional investors, family offices, sovereign wealth funds interested in co-investing in Vision 2030-aligned projects" },
  { icon: Landmark, title: "PPP & Infrastructure Projects", description: "Government entities and public authorities exploring public-private partnerships" },
  { icon: Building2, title: "Market Entry Support", description: "International brands requiring local partner for regulatory navigation, operational execution, and market access" },
];

const sectorEmails = [
  { sector: "Infrastructure & PPP", email: "infrastructure@asyadgroup.com" },
  { sector: "Aviation Services", email: "aviation@asyadgroup.com" },
  { sector: "Energy & Technology", email: "energy@asyadgroup.com" },
  { sector: "Real Estate & Hospitality", email: "realestate@asyadgroup.com" },
  { sector: "Healthcare & Pharmaceutical", email: "healthcare@asyadgroup.com" },
];

const otherEmails = [
  { label: "Media & Press", email: "media@asyadgroup.com" },
  { label: "Investor Relations", email: "ir@asyadgroup.com" },
  { label: "Careers", email: "careers@asyadgroup.com" },
];

const responseSteps = [
  { step: "Acknowledgment", description: "We acknowledge receipt of your inquiry within 48 business hours" },
  { step: "Initial Review", description: "Our team reviews your inquiry and determines the appropriate point of contact" },
  { step: "Follow-Up", description: "A representative from the relevant business sector or corporate development team will contact you to discuss next steps" },
  { step: "Meeting", description: "For qualified opportunities, we schedule an in-person or virtual meeting to explore potential collaboration" },
];

const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100, "Name must be less than 100 characters"),
  company: z.string().trim().min(1, "Company is required").max(200, "Company must be less than 200 characters"),
  email: z.string().trim().email("Invalid email address").max(255, "Email must be less than 255 characters"),
  phone: z.string().trim().max(30, "Phone must be less than 30 characters").optional(),
  country: z.string().trim().max(100, "Country must be less than 100 characters").optional(),
  interest: z.string().min(1, "Please select an area of interest"),
  message: z.string().trim().min(10, "Message must be at least 10 characters").max(2000, "Message must be less than 2000 characters"),
});

export default function Contact() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    country: "",
    interest: "",
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: "" }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    const result = contactSchema.safeParse(formData);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.errors.forEach(err => {
        if (err.path[0]) {
          fieldErrors[err.path[0] as string] = err.message;
        }
      });
      setErrors(fieldErrors);
      return;
    }

    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    toast({
      title: "Inquiry Submitted",
      description: "Thank you for your inquiry. We will respond within 48 business hours.",
    });
    
    setFormData({
      name: "",
      company: "",
      email: "",
      phone: "",
      country: "",
      interest: "",
      message: "",
    });
    setIsSubmitting(false);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="relative min-h-[50vh] flex items-center overflow-hidden bg-primary">
          <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-primary-dark" />
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(212,175,55,0.3),transparent_50%)]" />
          </div>
          
          <div className="relative z-10 container-elegant pt-32 pb-16">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-4xl"
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/20 text-accent-light text-sm font-medium mb-6">
                <Mail className="w-4 h-4" />
                Get In Touch
              </span>
              
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight mb-6">
                Let's Discuss{" "}
                <span className="text-accent-light">Opportunities</span>
              </h1>
              
              <p className="text-lg md:text-xl text-primary-foreground/80 max-w-3xl leading-relaxed">
                Whether you're a global corporation seeking Saudi market entry, an investor evaluating partnerships, 
                or a government entity exploring collaboration, we're ready to engage.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Partnership Inquiries */}
        <section className="py-20 bg-secondary/30">
          <div className="container-elegant">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
                Partnership Inquiries
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                We welcome discussions about strategic opportunities aligned with our business sectors.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
              {inquiryTypes.map((type, index) => (
                <motion.div
                  key={type.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="h-full border-border/50 hover:border-accent/30 transition-colors">
                    <CardContent className="p-6">
                      <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                        <type.icon className="w-6 h-6 text-accent" />
                      </div>
                      <h3 className="font-semibold text-foreground mb-2">{type.title}</h3>
                      <p className="text-sm text-muted-foreground">{type.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Card className="max-w-3xl mx-auto border-border/50">
                <CardContent className="p-8">
                  <h3 className="font-display text-2xl font-bold text-foreground mb-6">Submit Your Inquiry</h3>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="name">Name *</Label>
                        <Input
                          id="name"
                          value={formData.name}
                          onChange={(e) => handleChange("name", e.target.value)}
                          placeholder="Your full name"
                          className={errors.name ? "border-destructive" : ""}
                        />
                        {errors.name && <p className="text-sm text-destructive">{errors.name}</p>}
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="company">Company/Organization *</Label>
                        <Input
                          id="company"
                          value={formData.company}
                          onChange={(e) => handleChange("company", e.target.value)}
                          placeholder="Your company name"
                          className={errors.company ? "border-destructive" : ""}
                        />
                        {errors.company && <p className="text-sm text-destructive">{errors.company}</p>}
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="email">Email *</Label>
                        <Input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => handleChange("email", e.target.value)}
                          placeholder="your@email.com"
                          className={errors.email ? "border-destructive" : ""}
                        />
                        {errors.email && <p className="text-sm text-destructive">{errors.email}</p>}
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone</Label>
                        <Input
                          id="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => handleChange("phone", e.target.value)}
                          placeholder="+966 X XXX XXXX"
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="country">Country</Label>
                        <Input
                          id="country"
                          value={formData.country}
                          onChange={(e) => handleChange("country", e.target.value)}
                          placeholder="Your country"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="interest">Area of Interest *</Label>
                        <Select value={formData.interest} onValueChange={(value) => handleChange("interest", value)}>
                          <SelectTrigger className={errors.interest ? "border-destructive" : ""}>
                            <SelectValue placeholder="Select an area" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="infrastructure">Infrastructure & Facility Management</SelectItem>
                            <SelectItem value="ppp">Public-Private Partnerships</SelectItem>
                            <SelectItem value="aviation">Aviation Support Services</SelectItem>
                            <SelectItem value="energy">Energy & Technology</SelectItem>
                            <SelectItem value="realestate">Real Estate & Hospitality</SelectItem>
                            <SelectItem value="healthcare">Healthcare & Pharmaceutical</SelectItem>
                            <SelectItem value="general">General Inquiry</SelectItem>
                          </SelectContent>
                        </Select>
                        {errors.interest && <p className="text-sm text-destructive">{errors.interest}</p>}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">Message *</Label>
                      <Textarea
                        id="message"
                        value={formData.message}
                        onChange={(e) => handleChange("message", e.target.value)}
                        placeholder="Tell us about your inquiry..."
                        rows={5}
                        className={errors.message ? "border-destructive" : ""}
                      />
                      {errors.message && <p className="text-sm text-destructive">{errors.message}</p>}
                    </div>

                    <Button
                      type="submit"
                      size="lg"
                      disabled={isSubmitting}
                      className="w-full bg-accent hover:bg-accent-dark text-foreground font-semibold"
                    >
                      {isSubmitting ? (
                        "Submitting..."
                      ) : (
                        <>
                          <Send className="mr-2 w-5 h-5" />
                          Submit Inquiry
                        </>
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </section>

        {/* Headquarters & Contact Details */}
        <section className="py-20 bg-background">
          <div className="container-elegant">
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Headquarters */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <h2 className="font-display text-3xl font-bold text-foreground mb-8">Headquarters</h2>
                <Card className="border-border/50">
                  <CardContent className="p-8">
                    <div className="flex items-start gap-4 mb-6">
                      <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                        <MapPin className="w-6 h-6 text-accent" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground text-lg mb-2">Asyad Holding Group</h3>
                        <p className="text-muted-foreground leading-relaxed">
                          Al Khobar<br />
                          Eastern Province<br />
                          Kingdom of Saudi Arabia
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                        <Clock className="w-6 h-6 text-accent" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground text-lg mb-2">Office Hours</h3>
                        <p className="text-muted-foreground">
                          Sunday - Thursday: 8:00 AM - 5:00 PM (AST)<br />
                          Friday - Saturday: Closed
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Contact Details */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <h2 className="font-display text-3xl font-bold text-foreground mb-8">Contact Details</h2>
                <div className="grid grid-cols-3 gap-4 mb-8">
                  <Card className="border-border/50">
                    <CardContent className="p-6 text-center">
                      <Phone className="w-8 h-8 text-accent mx-auto mb-3" />
                      <h4 className="font-semibold text-foreground text-sm mb-1">Telephone</h4>
                      <p className="text-xs text-muted-foreground">Main switchboard</p>
                    </CardContent>
                  </Card>
                  <Card className="border-border/50">
                    <CardContent className="p-6 text-center">
                      <Mail className="w-8 h-8 text-accent mx-auto mb-3" />
                      <h4 className="font-semibold text-foreground text-sm mb-1">Email</h4>
                      <p className="text-xs text-muted-foreground">info@asyadgroup.com</p>
                    </CardContent>
                  </Card>
                  <Card className="border-border/50">
                    <CardContent className="p-6 text-center">
                      <Globe className="w-8 h-8 text-accent mx-auto mb-3" />
                      <h4 className="font-semibold text-foreground text-sm mb-1">Online</h4>
                      <p className="text-xs text-muted-foreground">www.asyadgroup.com</p>
                    </CardContent>
                  </Card>
                </div>

                <Card className="border-border/50">
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-foreground mb-4">Sector-Specific Inquiries</h3>
                    <div className="space-y-2 mb-6">
                      {sectorEmails.map((item) => (
                        <div key={item.sector} className="flex justify-between items-center text-sm">
                          <span className="text-muted-foreground">{item.sector}:</span>
                          <a href={`mailto:${item.email}`} className="text-accent hover:text-accent-dark transition-colors">
                            {item.email}
                          </a>
                        </div>
                      ))}
                    </div>
                    <div className="border-t border-border pt-4 space-y-2">
                      {otherEmails.map((item) => (
                        <div key={item.label} className="flex justify-between items-center text-sm">
                          <span className="text-muted-foreground">{item.label}:</span>
                          <a href={`mailto:${item.email}`} className="text-accent hover:text-accent-dark transition-colors">
                            {item.email}
                          </a>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Company Resources */}
        <section className="py-20 bg-secondary/30">
          <div className="container-elegant">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
                Company Resources
              </h2>
              <p className="text-lg text-muted-foreground">
                Download comprehensive information about Asyad
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
              >
                <Card className="h-full border-border/50 hover:border-accent/30 transition-colors">
                  <CardContent className="p-8">
                    <FileText className="w-12 h-12 text-accent mb-4" />
                    <h3 className="font-display text-xl font-bold text-foreground mb-3">Company Profile</h3>
                    <p className="text-muted-foreground mb-4">Comprehensive overview of Asyad Holding Group:</p>
                    <ul className="space-y-2 mb-6">
                      <li className="flex items-center gap-2 text-sm text-muted-foreground">
                        <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0" />
                        47-year operational history
                      </li>
                      <li className="flex items-center gap-2 text-sm text-muted-foreground">
                        <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0" />
                        Six business sectors and portfolio companies
                      </li>
                      <li className="flex items-center gap-2 text-sm text-muted-foreground">
                        <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0" />
                        Global partnerships
                      </li>
                      <li className="flex items-center gap-2 text-sm text-muted-foreground">
                        <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0" />
                        Track record and major projects
                      </li>
                    </ul>
                    <Button className="w-full bg-accent hover:bg-accent-dark text-foreground font-semibold">
                      <Download className="mr-2 w-4 h-4" />
                      Download PDF
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full border-border/50 hover:border-accent/30 transition-colors">
                  <CardContent className="p-8">
                    <FileText className="w-12 h-12 text-accent mb-4" />
                    <h3 className="font-display text-xl font-bold text-foreground mb-3">Sector Overviews</h3>
                    <p className="text-muted-foreground mb-4">Detailed information on specific business sectors:</p>
                    <ul className="space-y-2 mb-6">
                      <li className="flex items-center gap-2 text-sm text-muted-foreground">
                        <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0" />
                        Infrastructure & Facility Management
                      </li>
                      <li className="flex items-center gap-2 text-sm text-muted-foreground">
                        <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0" />
                        Public-Private Partnerships
                      </li>
                      <li className="flex items-center gap-2 text-sm text-muted-foreground">
                        <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0" />
                        Aviation, Energy & Technology
                      </li>
                      <li className="flex items-center gap-2 text-sm text-muted-foreground">
                        <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0" />
                        Real Estate & Healthcare
                      </li>
                    </ul>
                    <Button className="w-full bg-accent hover:bg-accent-dark text-foreground font-semibold">
                      <Download className="mr-2 w-4 h-4" />
                      Download Sector Materials
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </section>

        {/* What to Expect */}
        <section className="py-20 bg-primary">
          <div className="container-elegant">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
                What to Expect
              </h2>
              <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto">
                Our Response Process
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              {responseSteps.map((step, index) => (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="relative"
                >
                  <div className="bg-primary-foreground/10 backdrop-blur-sm rounded-xl p-6 h-full border border-primary-foreground/20">
                    <div className="w-10 h-10 rounded-full bg-accent text-foreground font-bold flex items-center justify-center mb-4">
                      {index + 1}
                    </div>
                    <h3 className="font-semibold text-primary-foreground mb-2">{step.step}</h3>
                    <p className="text-sm text-primary-foreground/70">{step.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center text-primary-foreground/80 max-w-3xl mx-auto"
            >
              We respond to all serious inquiries. Given our focus on strategic partnerships and substantial projects, 
              we prioritize inquiries that align with our six business sectors and Vision 2030 objectives.
            </motion.p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
