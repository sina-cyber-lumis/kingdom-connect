import { useState, useEffect } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import asyadLogo from "@/assets/asyad-logo.png";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";

const sectors = [
  { name: "Infrastructure & Facility Management", href: "/sectors/infrastructure" },
  { name: "Public-Private Partnerships", href: "/sectors/ppp" },
  { name: "Aviation Support Services", href: "/sectors/aviation" },
  { name: "Energy & Technology", href: "/sectors/energy-technology" },
  { name: "Real Estate & Hospitality", href: "/sectors/real-estate" },
  { name: "Healthcare & Pharmaceutical", href: "/sectors/healthcare" },
];

const aboutLinks = [
  { name: "Our Heritage", href: "/about/heritage" },
  { name: "Governance & Private Equity", href: "/about/governance" },
  { name: "Vision 2030 Partnership", href: "/about/vision-2030" },
];

const approachLinks = [
  { name: "Investment Methodology", href: "/approach/investment-methodology" },
  { name: "Financing & Business Support", href: "/approach/financing-support" },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-white/70 backdrop-blur-xl shadow-lg border-b border-white/20"
          : "bg-transparent"
      }`}
    >
      <div className="container-elegant">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="/" className="flex-shrink-0">
            <img
              src={asyadLogo}
              alt="Asyad Holding Group"
              className="h-8 md:h-10 w-auto"
            />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            <NavigationMenu>
              <NavigationMenuList className="gap-2">
                <NavigationMenuItem>
                  <NavigationMenuTrigger className={`bg-transparent ${isScrolled ? "text-foreground" : "text-primary-foreground"} hover:bg-accent/10`}>
                    About
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-[300px] gap-2 p-4 bg-background">
                      {aboutLinks.map((link) => (
                        <li key={link.name}>
                          <a
                            href={link.href}
                            className="block px-4 py-2 text-sm rounded-md hover:bg-secondary transition-colors text-foreground"
                          >
                            {link.name}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuTrigger className={`bg-transparent ${isScrolled ? "text-foreground" : "text-primary-foreground"} hover:bg-accent/10`}>
                    <a href="/approach" className="hover:text-accent transition-colors">Strategic Approach</a>
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-[300px] gap-2 p-4 bg-background">
                      <li className="border-b border-border pb-2 mb-2">
                        <a
                          href="/approach"
                          className="block px-4 py-2 text-sm font-semibold rounded-md hover:bg-secondary transition-colors text-foreground"
                        >
                          Overview →
                        </a>
                      </li>
                      {approachLinks.map((link) => (
                        <li key={link.name}>
                          <a
                            href={link.href}
                            className="block px-4 py-2 text-sm rounded-md hover:bg-secondary transition-colors text-foreground"
                          >
                            {link.name}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuTrigger className={`bg-transparent ${isScrolled ? "text-foreground" : "text-primary-foreground"} hover:bg-accent/10`}>
                    <a href="/sectors" className="hover:text-accent transition-colors">Sectors</a>
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-[400px] gap-2 p-4 md:grid-cols-2 bg-background">
                      <li className="col-span-2 border-b border-border pb-2 mb-2">
                        <a
                          href="/sectors"
                          className="block px-4 py-2 text-sm font-semibold rounded-md hover:bg-secondary transition-colors text-foreground"
                        >
                          View All Sectors →
                        </a>
                      </li>
                      {sectors.map((sector) => (
                        <li key={sector.name}>
                          <a
                            href={sector.href}
                            className="block px-4 py-2 text-sm rounded-md hover:bg-secondary transition-colors text-foreground"
                          >
                            {sector.name}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <a
                    href="/partners"
                    className={`px-4 py-2 text-sm font-medium transition-colors ${
                      isScrolled ? "text-foreground hover:text-accent" : "text-primary-foreground hover:text-accent-light"
                    }`}
                  >
                    Partners
                  </a>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <a
                    href="#track-record"
                    className={`px-4 py-2 text-sm font-medium transition-colors ${
                      isScrolled ? "text-foreground hover:text-accent" : "text-primary-foreground hover:text-accent-light"
                    }`}
                  >
                    Track Record
                  </a>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>

            <a href="/contact">
              <Button
                variant="outline"
                className={`border-accent text-accent hover:bg-accent hover:text-accent-foreground transition-all ${
                  !isScrolled && "border-accent-light text-accent-light"
                }`}
              >
                Contact Us
              </Button>
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className={`w-6 h-6 ${isScrolled ? "text-foreground" : "text-primary-foreground"}`} />
            ) : (
              <Menu className={`w-6 h-6 ${isScrolled ? "text-foreground" : "text-primary-foreground"}`} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-background border-t border-border"
          >
            <nav className="container-elegant py-6 space-y-4">
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">About</p>
                {aboutLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    className="block py-2 text-foreground hover:text-accent"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.name}
                  </a>
                ))}
              </div>
              <div className="space-y-2 pt-4 border-t border-border">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Strategic Approach</p>
                <a
                  href="/approach"
                  className="block py-2 text-foreground hover:text-accent font-medium"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Overview
                </a>
                {approachLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    className="block py-2 text-foreground hover:text-accent"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.name}
                  </a>
                ))}
              </div>
              <div className="space-y-2 pt-4 border-t border-border">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Sectors</p>
                {sectors.map((sector) => (
                  <a
                    key={sector.name}
                    href={sector.href}
                    className="block py-2 text-foreground hover:text-accent"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {sector.name}
                  </a>
                ))}
              </div>
              <div className="pt-4 border-t border-border">
                <a href="/contact" onClick={() => setIsMobileMenuOpen(false)}>
                  <Button className="w-full bg-accent hover:bg-accent-dark text-accent-foreground">
                    Contact Us
                  </Button>
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
