import React, { useState, useEffect } from "react";
import { Link, useLocation, useOutlet } from "react-router-dom";
import { Menu, Moon, Sun, ArrowRight } from "lucide-react";
import { useTheme } from "../lib/theme";
import { cn } from "../lib/utils";
import { AnimatePresence, motion } from "motion/react";

export function Layout() {
  const { theme, setTheme } = useTheme();
  const location = useLocation();
  const outlet = useOutlet();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > window.innerHeight * 0.85);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isHome = location.pathname === "/";
  const transparentHeader = isHome && !scrolled;

  const navLinks = [
    { name: "Accueil", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Réalisations", path: "/portfolio" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <div className="flex flex-col min-h-screen font-sans bg-surface text-on-surface">
      {/* TopNavBar */}
      <nav className={cn(
        "fixed top-0 z-50 w-full transition-all duration-300",
        transparentHeader ? "bg-transparent border-transparent" : "bg-surface/90 backdrop-blur-md border-b border-surface-container"
      )}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex justify-between items-center">
          <Link to="/" className={cn(
            "font-display text-2xl font-bold tracking-tight transition-colors",
            transparentHeader ? "text-white" : "text-primary"
          )}>
            Plombier<span className={cn(
              "font-sans font-light ml-1 transition-opacity",
              transparentHeader ? "opacity-90" : "opacity-50"
            )}>Express</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={cn(
                    "font-semibold text-sm uppercase tracking-widest transition-colors duration-300 relative py-1",
                    isActive ? "text-copper" : transparentHeader ? "text-white/80 hover:text-white" : "text-on-surface-muted hover:text-primary"
                  )}
                >
                  {link.name}
                  {isActive && (
                    <motion.div
                      layoutId="nav-indicator"
                      className="absolute bottom-0 left-0 w-full h-[2px] bg-copper"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}

            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className={cn(
                "p-2 ml-4 rounded-full transition-colors",
                transparentHeader ? "text-white/80 hover:text-white hover:bg-white/10" : "text-on-surface-muted hover:text-primary hover:bg-surface-container"
              )}
              aria-label="Toggle dark mode"
            >
              {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            <Link
              to="/contact"
              className={cn(
                "hidden lg:flex items-center gap-2 px-6 py-3 text-sm font-semibold uppercase tracking-widest rounded transition-all duration-300 border-b-2 border-transparent hover:border-copper hover:shadow-lg",
                transparentHeader ? "bg-white text-midnight" : "bg-primary text-on-primary"
              )}
            >
              Réserver un Artisan
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="md:hidden flex items-center">
             <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className={cn(
                "p-2 rounded-full transition-colors mr-2",
                transparentHeader ? "text-white/80 hover:text-white hover:bg-white/10" : "text-on-surface-muted hover:text-primary transition-colors"
              )}
            >
              {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={cn(
                "p-2",
                transparentHeader ? "text-white" : "text-primary"
              )}
            >
              <Menu size={24} />
            </button>
          </div>
        </div>

        {/* Mobile menu logic could go here */}
      </nav>

      <main className={cn("flex-grow flex flex-col relative z-10 w-full overflow-hidden", !isHome && "pt-[80px]")}>
        <AnimatePresence mode="wait">
          {outlet && React.cloneElement(outlet as React.ReactElement, { key: location.pathname })}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="bg-midnight text-on-midnight py-16 px-4 sm:px-6 lg:px-8 mt-auto z-20 relative">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-on-midnight/10 pb-12 mb-8">
          <div className="md:col-span-1">
            <Link to="/" className="font-display text-2xl font-bold block mb-4">
              Plombier<br />Express
            </Link>
            <p className="text-on-midnight/70 text-sm max-w-xs leading-relaxed">
              L'excellence en chaque goutte. Un service de plomberie d'élite pour des intérieurs d'exception.
            </p>
          </div>
          
          <div className="col-span-1">
            <h4 className="font-semibold text-sm uppercase tracking-widest mb-6">Services</h4>
            <ul className="space-y-3 text-on-midnight/70 text-sm">
              <li><Link to="/services" className="hover:text-copper transition-colors">Installations Complètes</Link></li>
              <li><Link to="/services" className="hover:text-copper transition-colors">Rénovation Luxe</Link></li>
              <li><Link to="/services" className="hover:text-copper transition-colors">Plans d'Entretien</Link></li>
              <li><Link to="/services" className="hover:text-copper transition-colors">Interventions d'Urgence</Link></li>
            </ul>
          </div>
          
          <div className="col-span-1">
            <h4 className="font-semibold text-sm uppercase tracking-widest mb-6">Légal</h4>
            <ul className="space-y-3 text-on-midnight/70 text-sm">
              <li><a href="#" className="hover:text-copper transition-colors">Politique de Confidentialité</a></li>
              <li><a href="#" className="hover:text-copper transition-colors">Conditions Générales de Vente</a></li>
            </ul>
          </div>
          
          <div className="col-span-1">
            <h4 className="font-semibold text-sm uppercase tracking-widest mb-6">Contact</h4>
            <Link to="/contact" className="inline-block border border-on-midnight/30 text-center w-full py-4 text-sm font-semibold uppercase tracking-widest hover:bg-on-midnight hover:text-midnight transition-colors">
              Demander une Consultation
            </Link>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto text-sm text-on-midnight/50 flex flex-col md:flex-row justify-between items-center">
          <p>© 2026 Plombier Express. L'excellence dans chaque goutte.</p>
        </div>
      </footer>
    </div>
  );
}
