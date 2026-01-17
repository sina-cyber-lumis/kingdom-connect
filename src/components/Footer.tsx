import { Linkedin, Twitter, Mail, Phone, MapPin } from "lucide-react";
import asyadLogo from "@/assets/asyad-logo.png";

const aboutLinks = [
  { name: "Our Heritage", href: "#" },
  { name: "Governance & Private Equity", href: "#" },
  { name: "Vision 2030 Partnership", href: "#" },
  { name: "Strategic Approach", href: "#" },
];

const sectorLinks = [
  { name: "Infrastructure & Facility Mgmt", href: "#" },
  { name: "Public-Private Partnerships", href: "#" },
  { name: "Aviation Support Services", href: "#" },
  { name: "Energy & Technology", href: "#" },
  { name: "Real Estate & Hospitality", href: "#" },
  { name: "Healthcare & Pharmaceutical", href: "#" },
];

const quickLinks = [
  { name: "Global Partners", href: "#" },
  { name: "Vision 2030 Alignment", href: "#" },
  { name: "Strategic Approach", href: "#" },
  { name: "News & Insights", href: "#" },
  { name: "Download Profile", href: "#" },
];

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      {/* Main Footer */}
      <div className="container-elegant py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* About Asyad */}
          <div>
            <img
              src={asyadLogo}
              alt="Asyad Holding Group"
              className="h-8 mb-6 brightness-0 invert opacity-80"
            />
            <p className="text-primary-foreground/70 text-sm leading-relaxed mb-6">
              A multi-sector investment platform with 47 years of operational discipline, 
              building Saudi Arabia's future through strategic partnerships.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="w-10 h-10 bg-primary-foreground/10 rounded-lg flex items-center justify-center hover:bg-accent transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-primary-foreground/10 rounded-lg flex items-center justify-center hover:bg-accent transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Our Sectors */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-6">Our Sectors</h4>
            <ul className="space-y-3">
              {sectorLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-primary-foreground/70 hover:text-accent transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-primary-foreground/70 hover:text-accent transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Us */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-6">Contact Us</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                <p className="text-sm text-primary-foreground/70">
                  Asyad Holding Group<br />
                  Riyadh, Saudi Arabia
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-accent flex-shrink-0" />
                <a
                  href="tel:+966xxxxxxxxx"
                  className="text-sm text-primary-foreground/70 hover:text-accent transition-colors"
                >
                  +966 XX XXX XXXX
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-accent flex-shrink-0" />
                <a
                  href="mailto:info@asyadgroup.com"
                  className="text-sm text-primary-foreground/70 hover:text-accent transition-colors"
                >
                  info@asyadgroup.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-primary-foreground/10">
        <div className="container-elegant py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-primary-foreground/50">
              © 2025 Asyad Holding Group. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a
                href="#"
                className="text-sm text-primary-foreground/50 hover:text-accent transition-colors"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="text-sm text-primary-foreground/50 hover:text-accent transition-colors"
              >
                Terms of Use
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
