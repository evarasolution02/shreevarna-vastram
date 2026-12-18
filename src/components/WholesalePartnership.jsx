
import { useState } from "react";
import { motion } from "framer-motion";
import {
  Store,
  Layers3,
  Handshake,
  MessageCircle,
  ArrowUpRight,
  Phone,
  Mail,
} from "lucide-react";
import "./WholesalePartnership.css";

const benefits = [
  {
    icon: Store,
    title: "Wholesale Collections",
    text: "Explore saree collections for your business.",
  },
  {
    icon: Layers3,
    title: "Multiple Designs",
    text: "Discover different styles and work categories.",
  },
  {
    icon: Handshake,
    title: "Business Partnership",
    text: "Let's grow together with Shreevarna.",
  },
];

export default function WholesalePartnership() {
  const [form, setForm] = useState({
    name: "",
    business: "",
    phone: "",
    city: "",
    collection: "",
    quantity: "",
    message: "",
  });

  const whatsappNumber = "917572992990";

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const message = `
Hello Shreevarna Vastram!

I am interested in your wholesale collection.

Name: ${form.name}
Business Name: ${form.business}
WhatsApp Number: ${form.phone}
City: ${form.city}
Required Collection: ${form.collection}
Estimated Quantity: ${form.quantity}
Message: ${form.message || "Not provided"}

Please share more details about your wholesale collection.
`;

    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank");
  };

  return (
    <section className="sv-partnership" id="bulk-enquiry">
      <div className="sv-partnership-inner">

        {/* LEFT CONTENT */}
        <motion.div
          className="sv-partnership-content"
          initial={{ opacity: 0, x: -35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="sv-partnership-eyebrow">
            <span></span> WHOLESALE PARTNERSHIP
          </span>

          <h2>
            Let's Build
            <br />
            <em>Something Beautiful.</em>
          </h2>

          <p className="sv-partnership-description">
            Looking for beautiful saree collections for your business?
            Connect with Shreevarna Vastram and explore wholesale
            opportunities with us.
          </p>

          {/* CONTACT DETAILS */}
          <div className="sv-partnership-contact-details">

            <a
              href="tel:+917572992990"
              className="sv-partnership-contact-item"
            >
              <div className="sv-partnership-contact-icon">
                <Phone size={19} />
              </div>

              <div>
                <span>CALL / WHATSAPP</span>
                <strong>+91 757 299 2990</strong>
              </div>

              <ArrowUpRight
                size={17}
                className="sv-partnership-contact-arrow"
              />
            </a>

            <a
              href="mailto:shreevarana.vastram@gmail.com"
              className="sv-partnership-contact-item"
            >
              <div className="sv-partnership-contact-icon">
                <Mail size={19} />
              </div>

              <div>
                <span>EMAIL US</span>
                <strong>shreevarana.vastram@gmail.com</strong>
              </div>

              <ArrowUpRight
                size={17}
                className="sv-partnership-contact-arrow"
              />
            </a>

          </div>

          {/* BENEFITS */}
          <div className="sv-partnership-benefits">
            {benefits.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  className="sv-partnership-benefit"
                  key={item.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.12,
                  }}
                >
                  <div className="sv-partnership-benefit-icon">
                    <Icon size={19} strokeWidth={1.4} />
                  </div>

                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <div className="sv-partnership-note">
            <MessageCircle size={17} />
            <span>LET'S START A BUSINESS CONVERSATION</span>
          </div>
        </motion.div>

        {/* RIGHT ENQUIRY FORM */}
        <motion.div
          className="sv-enquiry-card"
          initial={{ opacity: 0, x: 35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          <div className="sv-enquiry-heading">
            <span>CONNECT WITH US</span>
            <h3>Bulk Enquiry</h3>
            <p>Share your details. Let's discuss your requirements.</p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="sv-enquiry-grid">

              <div className="sv-enquiry-field">
                <label>Your Name *</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="sv-enquiry-field">
                <label>Business Name *</label>
                <input
                  type="text"
                  name="business"
                  placeholder="Your store / business"
                  value={form.business}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="sv-enquiry-field">
                <label>WhatsApp Number *</label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="Enter mobile number"
                  value={form.phone}
                  onChange={handleChange}
                  pattern="[0-9]{10}"
                  maxLength="10"
                  required
                />
              </div>

              <div className="sv-enquiry-field">
                <label>City *</label>
                <input
                  type="text"
                  name="city"
                  placeholder="Your city"
                  value={form.city}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="sv-enquiry-field">
                <label>Required Collection *</label>
                <select
                  name="collection"
                  value={form.collection}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select collection</option>
                  <option value="Aari Work Saree">Aari Work Saree</option>
                  <option value="Sequence Work Saree">Sequence Work Saree</option>
                  <option value="Bead Work Saree">Bead Work Saree</option>
                  <option value="Position Print Saree">Position Print Saree</option>
                  <option value="Garments">Garments</option>
                  <option value="All Collections">All Collections</option>
                </select>
              </div>

              <div className="sv-enquiry-field">
                <label>Estimated Quantity *</label>
                <select
                  name="quantity"
                  value={form.quantity}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select quantity</option>
                  <option value="10–25 Pieces">10–25 Pieces</option>
                  <option value="25–50 Pieces">25–50 Pieces</option>
                  <option value="50–100 Pieces">50–100 Pieces</option>
                  <option value="100+ Pieces">100+ Pieces</option>
                </select>
              </div>

              <div className="sv-enquiry-field sv-enquiry-full">
                <label>Additional Requirements</label>
                <textarea
                  name="message"
                  placeholder="Tell us about your requirements..."
                  rows="3"
                  value={form.message}
                  onChange={handleChange}
                />
              </div>

            </div>

            <button type="submit" className="sv-enquiry-submit">
              SEND WHOLESALE ENQUIRY
              <ArrowUpRight size={18} />
            </button>

            <p className="sv-enquiry-privacy">
              <MessageCircle size={13} />
              Your enquiry will open directly in WhatsApp.
            </p>
          </form>
        </motion.div>

      </div>

      {/* BOTTOM FOOTER */}
      <div className="sv-partnership-footer">
        <span>SHREEVARNA VASTRAM</span>
        <p>YOUR BUSINESS. OUR CRAFT. ONE PARTNERSHIP.</p>
        <span>WHOLESALE ENQUIRIES</span>
      </div>
    </section>
  );
}
