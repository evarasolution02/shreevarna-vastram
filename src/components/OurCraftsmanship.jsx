
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import "./OurCraftsmanship.css";

const processSteps = [
  {
    number: "01",
    title: "Fabric Selection",
    subtitle: "THE FOUNDATION",
    description: "Selecting the right fabric, texture and quality for every creation.",
    image: "/images/process/p1.png",
  },
  {
    number: "02",
    title: "Design Sketching",
    subtitle: "THE FIRST IDEA",
    description: "Transforming creative ideas into beautiful patterns and sketches.",
    image: "/images/process/p2.png",
  },
  {
    number: "03",
    title: "Digital Design",
    subtitle: "ART MEETS TECHNOLOGY",
    description: "Preparing detailed digital designs for accurate machine execution.",
    image: "/images/process/p3.png",
  },
  {
    number: "04",
    title: "Machine Work",
    subtitle: "BRINGING ART TO LIFE",
    description: "Creating intricate embroidery and decorative work with precision.",
    image: "/images/process/p4.png",
  },
  {
    number: "05",
    title: "Thread Cutting",
    subtitle: "THE FINE DETAILS",
    description: "Removing extra threads for a neat and refined finish.",
    image: "/images/process/p5.png",
  },
  {
    number: "06",
    title: "Quality Check",
    subtitle: "QUALITY FIRST",
    description: "Inspecting the workmanship, fabric and detailing of every saree.",
    image: "/images/process/p6.png",
  },
  {
    number: "07",
    title: "Finishing & Ironing",
    subtitle: "THE FINAL TOUCH",
    description: "Careful finishing and ironing for a beautiful presentation.",
    image: "/images/process/p7.png",
  },
  {
    number: "08",
    title: "Premium Packaging",
    subtitle: "PACKED WITH CARE",
    description: "Folding and packing every saree with attention and care.",
    image: "/images/process/p8.png",
  },
  {
    number: "09",
    title: "Dispatch",
    subtitle: "READY TO TRAVEL",
    description: "Preparing completed orders for delivery to our wholesale partners.",
    image: "/images/process/p9.png",
  },
];

export default function OurCraftsmanship() {
  return (
    <section className="sv-process" id="craftsmanship">
      <div className="sv-process-container">

        <div className="sv-process-heading">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="sv-process-eyebrow">
              <span></span> BEHIND EVERY CREATION
            </span>

            <h2>
              From Fabric
              <br />
              <em>To Perfection.</em>
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            Every saree has a story behind it. Discover the careful
            process, skilled craftsmanship and attention to detail
            that goes into every creation at Shreevarna Vastram.
          </motion.p>
        </div>

        <div className="sv-process-grid">
          {processSteps.map((step, index) => (
            <motion.article
              className="sv-process-card"
              key={step.number}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
            >
              <div className="sv-process-card-image">
                <img src={step.image} alt={step.title} loading="lazy" />

                <span className="sv-process-number">
                  {step.number}
                </span>

                <span className="sv-process-card-arrow">
                  <ArrowUpRight size={19} />
                </span>
              </div>

              <div className="sv-process-card-content">
                <span>{step.subtitle}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="sv-process-footer">
          <span>SHREEVARNA VASTRAM</span>
          <p>CRAFTED WITH CARE. FINISHED WITH PERFECTION.</p>
        </div>

      </div>
    </section>
  );
}
