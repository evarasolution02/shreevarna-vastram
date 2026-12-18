
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import "./Collections.css";

const categories = [
  "All",
  "Aari Work Saree",
  "Sequence Work Saree",
  "Bead Work Saree",
  "Position Print Saree",
  "Garments",
];

const collections = [
  {
    id: 1,
    title: "Aari Work Sarees",
    category: "Aari Work Saree",
    subtitle: "INTRICATE ARTISTRY",
    image: "/images/collections/aari.jpg",
  },
  {
    id: 2,
    title: "Sequence Work Sarees",
    category: "Sequence Work Saree",
    subtitle: "SHIMMERING ELEGANCE",
    image: "/images/collections/sequence.jpg",
  },
  {
    id: 3,
    title: "Bead Work Sarees",
    category: "Bead Work Saree",
    subtitle: "CRAFTED TO PERFECTION",
    image: "/images/collections/bead.jpg",
  },
  {
    id: 4,
    title: "Position Print Sarees",
    category: "Position Print Saree",
    subtitle: "ART OF PRINTING",
    image: "/images/collections/position-print.jpg",
  },
  {
    id: 5,
    title: "Garments",
    category: "Garments",
    subtitle: "ELEGANCE IN EVERY THREAD",
    image: "/images/collections/garments.jpg",
  },
];

export default function Collections() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredCollections =
    activeCategory === "All"
      ? collections
      : collections.filter(
          (item) => item.category === activeCategory
        );

  return (
    <section className="sv-collections" id="collections">

      {/* =================================
          TOP RIGHT VINTAGE SEWING MACHINE
      ================================= */}

      <div className="sv-thread-machine">

        <svg
          viewBox="0 0 240 170"
          className="sv-sewing-machine-icon"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient
              id="machineGold"
              x1="0"
              y1="0"
              x2="1"
              y2="1"
            >
              <stop offset="0%" stopColor="#E8CC91" />
              <stop offset="50%" stopColor="#B88942" />
              <stop offset="100%" stopColor="#76501F" />
            </linearGradient>

            <linearGradient
              id="machineBody"
              x1="0"
              y1="0"
              x2="1"
              y2="1"
            >
              <stop offset="0%" stopColor="#8D3445" />
              <stop offset="100%" stopColor="#641329" />
            </linearGradient>
          </defs>

          {/* MAIN MACHINE BODY */}

          <path
            d="
              M35 125
              L35 48
              Q35 25 57 25
              L183 25
              Q205 25 205 48
              L205 125
              L164 125
              L164 78
              Q164 62 148 62
              L91 62
              Q77 62 77 78
              L77 125 Z
            "
            fill="url(#machineBody)"
            stroke="url(#machineGold)"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />

          {/* UPPER MACHINE ARM */}

          <path
            d="M53 38 H183 V60 H53 Z"
            fill="#8D3445"
            stroke="url(#machineGold)"
            strokeWidth="2.5"
          />

          <path
            d="M62 47 H174"
            stroke="#E8CC91"
            strokeWidth="1.5"
            opacity="0.8"
          />

          {/* HAND WHEEL */}

          <circle
            cx="205"
            cy="47"
            r="22"
            fill="none"
            stroke="url(#machineGold)"
            strokeWidth="4"
          />

          <circle
            cx="205"
            cy="47"
            r="6"
            fill="#C99A45"
          />

          <path
            d="M205 25 V69 M183 47 H227"
            stroke="#C99A45"
            strokeWidth="1.5"
          />

          {/* THREAD SPOOL */}

          <path
            d="M105 9 V25 M96 9 H114 M96 17 H114"
            stroke="url(#machineGold)"
            strokeWidth="3"
            strokeLinecap="round"
          />

          {/* NEEDLE HOLDER */}

          <path
            d="M69 58 H85 V78 H69 Z"
            fill="#C99A45"
            stroke="#F1D18B"
            strokeWidth="1.5"
          />

          {/* LONG NEEDLE BAR */}

          <path
            d="M77 78 V125"
            stroke="#E8CC91"
            strokeWidth="3"
            strokeLinecap="round"
          />

          {/* NEEDLE TIP */}

          <path
            d="M77 125 L77 136"
            stroke="#76501F"
            strokeWidth="1.8"
            strokeLinecap="round"
          />

          {/* NEEDLE PLATE */}

          <path
            d="M57 126 H103"
            stroke="#E8CC91"
            strokeWidth="3"
            strokeLinecap="round"
          />

          <path
            d="M64 129 H96"
            stroke="#FFF0C9"
            strokeWidth="1"
            opacity="0.8"
          />

          {/* MACHINE BASE */}

          <path
            d="M18 127 H225 V143 H18 Z"
            fill="url(#machineGold)"
            stroke="#A47A35"
            strokeWidth="2"
          />

          <path
            d="M28 134 H215"
            stroke="#FFF0C9"
            strokeWidth="1"
            opacity="0.7"
          />

          {/* MACHINE STAND */}

          <path
            d="M55 143 V153 M190 143 V153"
            stroke="#A47A35"
            strokeWidth="3"
          />

          {/* THREAD START POINT - EXACT NEEDLE TIP */}

          <circle
            cx="77"
            cy="136"
            r="4"
            fill="#E7BD69"
            stroke="#FFF0C9"
            strokeWidth="1"
            data-thread-start
          />

          {/* SHORT THREAD FROM NEEDLE */}

          <path
            d="M77 140 Q75 146 79 151"
            fill="none"
            stroke="#C99A45"
            strokeWidth="1.5"
            strokeLinecap="round"
          />

        </svg>
      </div>

      {/* =================================
          SECTION HEADER
      ================================= */}

      <div className="sv-collection-header">

        <motion.div
          className="sv-collection-heading"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="sv-collection-eyebrow">
            THE WORLD OF SHREEVARNA
          </span>

          <h2>
            A Collection of
            <span> Timeless Beauty.</span>
          </h2>
        </motion.div>

        <motion.div
          className="sv-collection-side-note"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <span>01 — 05</span>
          <div />
          <p>EXPLORE OUR SIGNATURE COLLECTIONS</p>
        </motion.div>

      </div>

      {/* =================================
          CATEGORY FILTER
      ================================= */}

      <div className="sv-collection-filters">

        {categories.map((category) => (
          <button
            key={category}
            className={
              activeCategory === category ? "active" : ""
            }
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}

      </div>

      {/* =================================
          COLLECTION GRID
      ================================= */}

      <motion.div
        className="sv-collection-grid"
        layout
      >

        <AnimatePresence mode="popLayout">

          {filteredCollections.map((item, index) => (
            <motion.article
              key={item.id}
              className={`sv-collection-card ${
                index === 0 && activeCategory === "All"
                  ? "sv-card-featured"
                  : ""
              }`}
              layout
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.45 }}
            >

              <img
                src={item.image}
                alt={item.title}
                className="sv-collection-image"
                loading="lazy"
              />

              <div className="sv-collection-overlay" />

              <span className="sv-card-number">
                0{item.id}
              </span>

              <div className="sv-card-content">

                <span className="sv-card-subtitle">
                  {item.subtitle}
                </span>

                <h3>{item.title}</h3>

                <a
                  href="#bulk-enquiry"
                  className="sv-card-link"
                >
                  <span>EXPLORE COLLECTION</span>
                  <ArrowUpRight size={18} />
                </a>

              </div>

              <div className="sv-card-corner">
                <ArrowUpRight size={20} />
              </div>

            </motion.article>
          ))}

        </AnimatePresence>

      </motion.div>

      {/* =================================
          BOTTOM SECTION
      ================================= */}

      <div className="sv-collection-bottom">

        <div className="sv-collection-bottom-line" />

        <p>
          CRAFTED WITH PASSION. WOVEN WITH HERITAGE.
        </p>

        <a href="#bulk-enquiry">
          DISCUSS WHOLESALE ENQUIRY
          <ArrowRight size={17} />
        </a>

      </div>

    </section>
  );
}
