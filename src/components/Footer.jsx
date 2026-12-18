import { motion } from "framer-motion";
import { ArrowUpRight, MessageCircle, MapPin } from "lucide-react";

import { SiInstagram } from "@icons-pack/react-simple-icons";
import "./Footer.css";

const quickLinks = [
  { name: "Home", href: "#home" },
  { name: "Who We Are", href: "#who-we-are" },
  { name: "Our Collections", href: "#collections" },
  { name: "Our Craftsmanship", href: "#craftsmanship" },
  { name: "FAQ", href: "#faq" },
];

const collections = [
  { name: "Aari Work Saree", href: "#aari-work" },
  { name: "Sequence Work Saree", href: "#sequence-work" },
  { name: "Bead Work Saree", href: "#beads" },
  { name: "Position Print Saree", href: "#position-print" },
  { name: "Garments", href: "#garments" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="sv-footer">
      {/* TOP CTA */}
      <motion.div
        className="sv-footer-cta"
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <div>
          <span>LET'S CONNECT</span>
          <h2>
            Your Next Collection
            <br />
            <em>Starts Here.</em>
          </h2>
        </div>

        <a href="#bulk-enquiry" className="sv-footer-cta-btn">
          SEND AN ENQUIRY
          <ArrowUpRight size={18} />
        </a>
      </motion.div>

      {/* FOOTER MAIN */}
      <div className="sv-footer-main">
        {/* BRAND */}
        <div className="sv-footer-brand">
          <a href="#home" className="sv-footer-logo">
            <img src="/images/logo.png" alt="Shreevarna Vastram" />
          </a>

          <p>
            A beautiful expression of saree artistry, thoughtful designs and
            timeless elegance.
          </p>

          <div className="sv-footer-socials">
            <a
              href="https://www.instagram.com/shreevarana.vastram/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="sv-footer-social"
            >
              <SiInstagram size={17} />
            </a>

            <a
              href="#bulk-enquiry"
              aria-label="WhatsApp enquiry"
              className="sv-footer-social"
            >
              <MessageCircle size={17} />
            </a>
          </div>
        </div>

        {/* QUICK LINKS */}
        <div className="sv-footer-column">
          <h3>Explore</h3>

          {quickLinks.map((link) => (
            <a key={link.name} href={link.href}>
              {link.name}
            </a>
          ))}
        </div>

        {/* COLLECTIONS */}
        <div className="sv-footer-column">
          <h3>Our Collections</h3>

          {collections.map((link) => (
            <a key={link.name} href={link.href}>
              {link.name}
            </a>
          ))}
        </div>

        {/* CONTACT */}
        <div className="sv-footer-contact">
          <h3>Let's Do Business</h3>

          <p>
            Looking for wholesale saree collections? Connect with us for your
            business requirements.
          </p>

          <a href="#bulk-enquiry" className="sv-footer-contact-link">
            Wholesale Enquiry
            <ArrowUpRight size={16} />
          </a>

          <div className="sv-footer-location">
            <MapPin size={16} />
            <span>Connect with us for business enquiries.</span>
          </div>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="sv-footer-bottom">
        <p>© {currentYear} Shreevarna Vastram. All Rights Reserved.</p>

        <span>CRAFTED WITH CARE & ELEGANCE</span>

        <a href="#home" className="sv-footer-back-top">
          BACK TO TOP ↑
        </a>
      </div>
    </footer>
  );
}
