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
  { name: "Infrastructure & Facility Management", href: "#sectors" },
  { name: "Public-Private Partnerships", href: "#sectors" },
  { name: "Aviation Support Services", href: "#sectors" },
  { name: "Energy & Technology", href: "#sectors" },
  { name: "Real Estate & Hospitality", href: "#sectors" },
  { name: "Healthcare & Pharmaceutical", href: "#sectors" },
];

const aboutLinks = [
  { name: "Our Heritage", href: "#about" },
  { name: "Governance & Private Equity", href: "#about" },
  { name: "Vision 2030 Partnership", href: "#vision" },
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
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/95 backdrop-blur-md shadow-soft border-b border-border"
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
                    <ul className="grid w-[300px] gap-2 p-4">
                      {aboutLinks.map((link) => (
                        <li key={link.name}>
                          <a
                            href={link.href}
                            className="block px-4 py-2 text-sm rounded-md hover:bg-secondary transition-colors"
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
                    Sectors
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-[400px] gap-2 p-4 md:grid-cols-2">
                      {sectors.map((sector) => (
                        <li key={sector.name}>
                          <a
                            href={sector.href}
                            className="block px-4 py-2 text-sm rounded-md hover:bg-secondary transition-colors"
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
                    href="#partnerships"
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

            <Button
              variant="outline"
              className={`border-accent text-accent hover:bg-accent hover:text-accent-foreground transition-all ${
                !isScrolled && "border-accent-light text-accent-light"
              }`}
            >
              Contact Us
            </Button>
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
                <Button className="w-full bg-accent hover:bg-accent-dark text-accent-foreground">
                  Contact Us
                </Button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
