import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import { siteData } from "../../data/siteData";
import Logo from "../common/Logo";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (isOpen) setIsOpen(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 backdrop-blur-xl shadow-[0_10px_30px_-15px_rgba(7,11,20,0.12)] border-b border-primary/15 py-2"
          : "bg-white/95 backdrop-blur-md border-b border-slate-100 py-3"
      }`}
    >
      <div className="container mx-auto px-4 md:px-8 max-w-7xl flex items-center justify-between">
        <Link to="/" className="flex items-center">
          <Logo />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {siteData.navigation.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`relative py-1 text-xs uppercase tracking-[0.18em] font-semibold transition-colors hover:text-primary ${
                  isActive ? "text-primary" : "text-secondary/75"
                }`}
              >
                {item.name}
                <span
                  className={`absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-primary to-primary-light transition-all duration-300 ${
                    isActive ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            );
          })}
          <a
            href={`tel:${siteData.contact.phone}`}
            className="inline-flex items-center gap-2 bg-secondary text-white px-5 py-2.5 rounded-full text-xs uppercase tracking-[0.14em] font-semibold border border-primary/30 hover:bg-primary hover:border-primary shadow-md hover:shadow-primary/25 transition-all duration-300 hover:-translate-y-0.5"
          >
            <Phone size={14} className="text-primary-light" />
            <span>Call Us</span>
          </a>
        </nav>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-text p-2 -mr-2"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 w-full bg-white shadow-lg border-t border-border md:hidden"
          >
            <div className="flex flex-col py-4">
              {siteData.navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`px-8 py-3 font-medium ${
                    location.pathname === item.path
                      ? "text-primary bg-primary/5"
                      : "text-text"
                  }`}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
