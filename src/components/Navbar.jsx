import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import "./Navbar.css";

const leftLinks = [
  { name: "Position Print", href: "#position-print" },
  { name: "Beads", href: "#beads" },
  { name: "Aari Work", href: "#aari-work" },
  { name: "Sequence Work", href: "#sequence-work" },
  { name: "Garments", href: "#garments" },
];

const rightLinks = [{ name: "Who We Are", href: "#who-we-are" }];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <motion.header className={`sv-header ${scrolled ? "sv-scrolled" : ""}`}>
        <div className="sv-nav-container">
          {/* Left Menu */}
          <nav className="sv-nav-left">
            {leftLinks.map((link) => (
              <a key={link.name} href={link.href} className="sv-nav-link">
                {link.name}
              </a>
            ))}
          </nav>

          {/* Center Logo */}
          <a href="/" className="sv-logo">
            <img src="/images/logo.png" alt="Shreevarna Vastram" />
          </a>

          {/* Right Menu */}
          <nav className="sv-nav-right">
            {rightLinks.map((link) => (
              <a key={link.name} href={link.href} className="sv-nav-link">
                {link.name}
              </a>
            ))}

            <a href="#bulk-enquiry" className="sv-enquiry-btn">
              Bulk Enquiry
              <ArrowUpRight size={15} />
            </a>
          </nav>

          {/* Mobile Toggle */}
          <button
            className="sv-mobile-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X size={25} /> : <Menu size={25} />}
          </button>
        </div>
      </motion.header>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="sv-mobile-menu"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            {[
              ...leftLinks,
              ...rightLinks,
              { name: "Bulk Enquiry", href: "#bulk-enquiry" },
            ].map((link, index) => (
              <motion.a
                key={link.name}
                href={link.href}
                onClick={closeMenu}
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.07 }}
              >
                {link.name}
                <ArrowUpRight size={17} />
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
