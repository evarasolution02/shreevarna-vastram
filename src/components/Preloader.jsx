
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./Preloader.css";

export default function Preloader() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShow(false);
    }, 3400);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="sv-preloader"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.02,
            filter: "blur(8px)",
          }}
          transition={{
            duration: 0.9,
            ease: "easeInOut",
          }}
        >
          {/* Background Glow */}
          <div className="sv-preloader-glow" />

          {/* Outer Ring */}
          <motion.div
            className="sv-preloader-ring"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 0.5, scale: 1 }}
            transition={{ duration: 2 }}
          />

          {/* Inner Ring */}
          <motion.div
            className="sv-preloader-ring sv-ring-inner"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.35 }}
            transition={{
              duration: 2,
              delay: 0.4,
            }}
          />

          {/* Main Content */}
          <div className="sv-preloader-content">

            {/* Brand Logo */}
            <motion.div
              className="sv-preloader-logo-wrap"
              initial={{
                opacity: 0,
                y: 25,
                scale: 0.85,
                filter: "blur(8px)",
              }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
                filter: "blur(0px)",
              }}
              transition={{
                duration: 1.3,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <motion.img
                src="/images/logo.png"
                alt="Shreevarna Vastram"
                className="sv-preloader-logo"
              />
            </motion.div>

            {/* Golden Divider */}
            <motion.div
              className="sv-preloader-divider"
              initial={{
                opacity: 0,
                scaleX: 0,
              }}
              animate={{
                opacity: 1,
                scaleX: 1,
              }}
              transition={{
                duration: 1.1,
                delay: 1.1,
              }}
            >
              <span className="sv-divider-line" />

              <motion.span
                className="sv-divider-diamond"
                initial={{
                  rotate: 0,
                  scale: 0,
                }}
                animate={{
                  rotate: 45,
                  scale: 1,
                }}
                transition={{
                  duration: 0.7,
                  delay: 1.5,
                }}
              />

              <span className="sv-divider-line" />
            </motion.div>

            {/* Tagline */}
            <motion.p
              className="sv-preloader-tagline"
              initial={{
                opacity: 0,
                y: 12,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 1,
                delay: 1.8,
              }}
            >
              THE ART OF TIMELESS ELEGANCE
            </motion.p>

            {/* Brand Caption */}
            <motion.span
              className="sv-preloader-caption"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.65 }}
              transition={{
                duration: 1,
                delay: 2.3,
              }}
            >
              SHREEVARNA VASTRAM
            </motion.span>

          </div>

          {/* Bottom Progress */}
          <div className="sv-preloader-progress">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{
                duration: 3.2,
                ease: "linear",
              }}
            />
          </div>

        </motion.div>
      )}
    </AnimatePresence>
  );
}
