
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import "./FAQ.css";

const questions = [
  {
    question: "Does Shreevarna Vastram offer wholesale sarees?",
    answer:
      "Yes, Shreevarna Vastram welcomes wholesale enquiries from retailers, resellers and business partners. Contact us to explore our collections.",
  },
  {
    question: "What types of sarees are available?",
    answer:
      "Our collections include Aari Work, Sequence Work, Bead Work and Position Print sarees, along with garments.",
  },
  {
    question: "How can I enquire about wholesale orders?",
    answer:
      "Simply fill out the Bulk Enquiry form on our website. Your enquiry will open directly in WhatsApp so you can connect with our team.",
  },
  {
    question: "Is there a minimum order quantity?",
    answer:
      "Minimum order requirements may vary depending on the collection. Please contact us with your requirements for more details.",
  },
  {
    question: "How can I get product prices and details?",
    answer:
      "Share the collection or designs you are interested in through WhatsApp. Our team can assist you with pricing and product information.",
  },
  {
    question: "Do you accept orders from different cities?",
    answer:
      "You can send us your wholesale enquiry from your city through our website or WhatsApp. Our team will discuss the available order and dispatch arrangements with you.",
  },
];

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState(0);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="sv-faq" id="faq">
      <div className="sv-faq-container">

        {/* LEFT INTRO */}
        <motion.div
          className="sv-faq-intro"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="sv-faq-eyebrow">
            <span></span> WE'RE HERE TO HELP
          </span>

          <h2>
            Frequently
            <br />
            Asked <em>Questions.</em>
          </h2>

          <p>
            Find answers to common questions about our
            saree collections and wholesale enquiries.
          </p>

          <a href="#bulk-enquiry" className="sv-faq-contact">
            HAVE MORE QUESTIONS?
            <span>CONTACT US ↗</span>
          </a>

          <div className="sv-faq-decoration">Q.</div>
        </motion.div>

        {/* RIGHT ACCORDION */}
        <motion.div
          className="sv-faq-list"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          {questions.map((item, index) => {
            const isOpen = activeIndex === index;

            return (
              <div
                className={`sv-faq-item ${isOpen ? "active" : ""}`}
                key={item.question}
              >
                <button
                  className="sv-faq-question"
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={isOpen}
                >
                  <span className="sv-faq-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="sv-faq-question-text">
                    {item.question}
                  </span>

                  <span className="sv-faq-toggle">
                    {isOpen ? <Minus size={17} /> : <Plus size={17} />}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      className="sv-faq-answer-wrapper"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: "easeInOut" }}
                    >
                      <p className="sv-faq-answer">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </motion.div>

      </div>

      <div className="sv-faq-footer">
        <span>SHREEVARNA VASTRAM</span>
        <p>EVERY DETAIL MATTERS.</p>
        <span>HERE TO HELP YOU</span>
      </div>

     <div className="sv-thread-end"><span /></div>
    </section>
  );
}
