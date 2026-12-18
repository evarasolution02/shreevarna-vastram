
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MessageCircle,
  Phone,
  X,
  ChevronLeft,
} from "lucide-react";
import { SiInstagram } from "@icons-pack/react-simple-icons";
import "./FloatingContact.css";

export default function FloatingContact() {
  const [open, setOpen] = useState(false);

  // Replace with actual business number
  const phoneNumber = "7572992990";

  const contactOptions = [
    {
      name: "WhatsApp",
      icon: <MessageCircle size={19} />,
      link: `https://wa.me/${phoneNumber}`,
      className: "whatsapp",
    },
    {
      name: "Call Now",
      icon: <Phone size={19} />,
      link: `tel:+${phoneNumber}`,
      className: "call",
    },
    {
      name: "Instagram",
      icon: <SiInstagram size={19} />,
      link: "https://www.instagram.com/shreevarana.vastram/",
      className: "instagram",
    },
  ];

  return (
    <div className="sv-floating-contact">
      <AnimatePresence>
        {open && (
          <motion.div
            className="sv-floating-options"
            initial={{ opacity: 0, x: 30, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 30, scale: 0.9 }}
            transition={{ duration: 0.25 }}
          >
            {contactOptions.map((item) => (
              <a
                key={item.name}
                href={item.link}
                target={item.name === "Instagram" || item.name === "WhatsApp" ? "_blank" : undefined}
                rel="noopener noreferrer"
                className={`sv-floating-option ${item.className}`}
              >
                <span>{item.icon}</span>
                <strong>{item.name}</strong>
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        className="sv-floating-main"
        onClick={() => setOpen(!open)}
        whileTap={{ scale: 0.9 }}
        aria-label="Toggle contact options"
      >
        <AnimatePresence mode="wait">
          <motion.span
            key={open ? "close" : "open"}
            initial={{ rotate: -90, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            exit={{ rotate: 90, opacity: 0 }}
          >
            {open ? <X size={25} /> : <MessageCircle size={25} />}
          </motion.span>
        </AnimatePresence>
      </motion.button>
    </div>
  );
}
