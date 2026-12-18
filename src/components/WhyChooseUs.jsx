
import { motion } from "framer-motion";
import { Sparkles, Gem, Globe2, ArrowUpRight } from "lucide-react";
import "./WhyChooseUs.css";

const highlights = [
  {
    icon: Sparkles,
    title: "22 Years of Experience",
    text: "Experience built through generations of creativity.",
  },
  {
    icon: Gem,
    title: "Saree Craftsmanship",
    text: "Beautiful designs. Exceptional detailing.",
  },
  {
    icon: Globe2,
    title: "Online Presence",
    text: "Our collections, now reaching the digital world.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="sv-legacy" id="who-we-are">
      <div className="sv-legacy-inner">

        {/* LEFT: EXPERIENCE */}
        <motion.div
          className="sv-legacy-experience"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="sv-legacy-eyebrow">
            OUR HERITAGE
          </span>

          <div className="sv-legacy-number">
            22<span>+</span>
          </div>

          <h3>Years of Experience</h3>

          <div className="sv-legacy-gold-line"></div>
          

          <p>
            A journey of passion, artistry and timeless saree craftsmanship.
          </p>

          <span className="sv-legacy-since">
            ESTABLISHED IN <strong>2005</strong>
          </span>
        </motion.div>

        {/* CENTER: BRAND STORY */}
        <motion.div
          className="sv-legacy-story"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          <span className="sv-legacy-eyebrow">
            FROM OUR ROOTS TO NEW HORIZONS
          </span>

          <h2>
            A Legacy of Art.
            <br />
            <em>A Vision for Tomorrow.</em>
          </h2>

          <div className="sv-legacy-journey">
            <span>MADHAV ART</span>
            <i>→</i>
            <span>MADHAV FASHION</span>
            <i>→</i>
            <span>SHREEVARNA</span>
          </div>

          <div className="sv-legacy-highlights">
            {highlights.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  className="sv-legacy-highlight"
                  key={item.title}
                  initial={{ opacity: 0, x: 25 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                >
                  <div className="sv-legacy-icon">
                    <Icon size={20} strokeWidth={1.4} />
                  </div>

                  <div>
                    <h4>{item.title}</h4>
                    <p>{item.text}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* RIGHT: MADHAV LOGO */}
        
{/* RIGHT: PREMIUM MADHAV EMBLEM */}
<motion.div
  className="sv-legacy-logo-area"
  initial={{ opacity: 0, scale: 0.85 }}
  whileInView={{ opacity: 1, scale: 1 }}
  viewport={{ once: true }}
  transition={{ duration: 1 }}
>
  <div className="sv-emblem-glow"></div>

  <div className="sv-emblem-ring sv-emblem-ring-one"></div>
  <div className="sv-emblem-ring sv-emblem-ring-two"></div>

  <div className="sv-emblem-content">
    <span className="sv-emblem-label">OUR BEGINNING</span>

    <div className="sv-emblem-logo">
      <img
        src="/images/madhav-logo.jpeg"
        alt="Madhav Sarees"
      />
    </div>

    <div className="sv-emblem-line">
      <span></span>
      <i>✦</i>
      <span></span>
    </div>

    <h3>Madhav Sarees</h3>
    <p>THE ROOTS OF OUR LEGACY</p>
  </div>

  <div className="sv-emblem-orbit-dot"></div>
</motion.div>


      </div>

      <div className="sv-legacy-footer">
       <span></span>
      <i>✦</i>
      <span></span>
      </div>
    </section>
  );
}
