
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useRef } from "react";
import "./Hero.css";

export default function Hero() {
  const heroRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);

  const headingLines = [
    "Elegance Woven",
    "Into Every Thread."
  ];

  return (
    <section className="sv-hero" ref={heroRef}>

      {/* TEMPORARY TEXTILE BACKGROUND */}
      
{/* SAREE EMBROIDERY VIDEO */}
<motion.div
  className="sv-hero-background"
  style={{ y: imageY }}
>
  <video
    className="sv-hero-video"
    autoPlay
    muted
    loop
    playsInline
    preload="metadata"
  >
    <source
      src="/videos/saree-embroidery.mp4"
      type="video/mp4"
    />
  </video>
</motion.div>


      {/* DARK OVERLAY */}
      <div className="sv-hero-overlay" />

      {/* DECORATIVE BORDER */}
      <div className="sv-hero-frame" />

      {/* HERO CONTENT */}
      <motion.div
        className="sv-hero-content"
        style={{ y: contentY }}
      >

        <motion.div
          className="sv-hero-eyebrow"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 2.5 }}
        >
          <span />
          THE ART OF INDIAN TEXTILES
          <span />
        </motion.div>

        <h1 className="sv-hero-title">
          {headingLines.map((line, index) => (
            <span className="sv-title-line" key={index}>
              <motion.span
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{
                  duration: 1.1,
                  delay: 2.7 + index * 0.2,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          className="sv-hero-description"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 3.1 }}
        >
          Discover the beauty of timeless Indian textiles,
          exquisite craftsmanship and collections created
          for those who appreciate true elegance.
        </motion.p>

        <motion.div
          className="sv-hero-actions"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 3.3 }}
        >
          <a href="#collections" className="sv-hero-primary">
            Explore Collections
            <ArrowUpRight size={18} />
          </a>

          <a href="#contact" className="sv-hero-secondary">
            Wholesale Enquiry
          </a>
        </motion.div>

      </motion.div>

      {/* BOTTOM INFORMATION */}
      <motion.div
        className="sv-hero-bottom"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3.5 }}
      >
        <span>INDIAN TEXTILE HERITAGE</span>

        <a href="#collections" className="sv-scroll-indicator">
          SCROLL TO DISCOVER
          <ArrowDown size={16} />
        </a>

        <span>CRAFTED WITH ELEGANCE</span>
      </motion.div>

     

    </section>
  );
}
