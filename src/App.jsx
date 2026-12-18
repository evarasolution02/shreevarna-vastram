import { useEffect, useRef } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Preloader from "./components/Preloader";
import Collections from "./components/Collections";
import OurCraftsmanship from "./components/OurCraftsmanship";
import WhyChooseUs from "./components/WhyChooseUs";
import WholesalePartnership from "./components/WholesalePartnership";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";
import FloatingContact from "./components/FloatingContact";
import ThreadJourney from "./components/ThreadJourney";

function App() {
  const mainRef = useRef(null);

  /* ---------- SMOOTH SCROLL ---------- */
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2, // vadhare = vadhare smooth / dhimu
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
    });

    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    // #bulk-enquiry jevi anchor links pan smooth jay
    const onClick = (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;

      const hash = link.getAttribute("href");
      if (!hash || hash === "#") return;

      const el = document.querySelector(hash);
      if (!el) return;

      e.preventDefault();
      lenis.scrollTo(el, { offset: -80 });
    };

    document.addEventListener("click", onClick);

    return () => {
      document.removeEventListener("click", onClick);
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <>
      <Preloader />
      <Navbar />

      <main ref={mainRef} className="sv-main-content">
        <Hero />
        <Collections />
        <WhyChooseUs />
        <OurCraftsmanship />
        <WholesalePartnership />
        <FAQ />
        <Footer />

        {/* GOLDEN THREAD OVERLAY */}
        <ThreadJourney containerRef={mainRef} />

        <FloatingContact />
      </main>
    </>
  );
}

export default App;