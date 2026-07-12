// Contact.jsx
import "./Contact.css";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import toast from "react-hot-toast";
import axios from "axios";

const choices = [
  {
    id: "idea",
    title: "A new idea",
    subject: "Building a new product",
    reflection: "Starting from zero.",
  },
  {
    id: "existing",
    title: "Improving an existing product",
    subject: "Improving an existing product",
    reflection: "Building on what exists.",
  },
  {
    id: "other",
    title: "Something else",
    subject: "General conversation",
    reflection: "Open to conversation.",
  },
];

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  show: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      delay,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

export default function Contact() {
  const [selected, setSelected] = useState(choices[0]);
const [formData, setFormData] = useState({
  name: "",
  contactMethod: "email",
  contact: "",
  subject: choices[0].subject,
  message: "",
});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [status, setStatus] = useState("Draft");
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
   const { name, contact, subject, message } = formData;

const hasName = name.trim().length > 0;
const hasContact = contact.trim().length > 0;
const hasMessage = message.trim().length > 0;

if (loading) {
  setStatus("Delivering...");
} else if (success) {
  setStatus("Delivered");
} else if (hasName && hasContact && hasMessage) {
  setStatus("Ready");
} else if (hasName || hasContact || hasMessage) {
  setStatus("Writing...");
} else {
  setStatus("Draft");
}
  }, [formData, loading, success]);

  const handleChoice = (choice) => {
    setSelected(choice);
    setFormData((prev) => ({
      ...prev,
      subject: choice.subject,
    }));
  };

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  setLoading(true);

  try {
    console.log(import.meta.env.VITE_API_URL);
    const response = await axios.post(
      `${import.meta.env.VITE_API_URL}/api/contact`,
      formData
    );

    if (response.data.success) {
      setLoading(false);

      setIsFading(true);

      setTimeout(() => {
        setSuccess(true);
        setIsFading(false);

       setFormData({
  name: "",
  contactMethod: "email",
  contact: "",
  subject: selected.subject,
  message: "",
});
      }, 500);
    }
  } catch (error) {
    console.error(error);

    setLoading(false);

    toast.error(
      "Couldn't deliver your message. Please try again."
    );
  }
};

  const getStatusDot = () => {
    if (success) return "status-dot delivered";
    if (loading) return "status-dot delivering";
    if (status === "Ready") return "status-dot ready";
    if (status === "Writing...") return "status-dot writing";
    return "status-dot";
  };
const contactLabels = {
  email: "Email Address",
  telegram: "Telegram Username",
  phone: "Phone Number",
};

const contactPlaceholders = {
  email: "you@example.com",
  telegram: "@username",
  phone: "+2519XXXXXXXX",
};
  return (
    <main className="contact-page">
      {/* ================= HERO ================= */}
      <section className="contact-hero">
        <motion.span
          className="contact-label"
          variants={fadeUp}
          initial="hidden"
          animate="show"
        >
          Contact
        </motion.span>

        <motion.h1
          className="contact-title"
          custom={0.15}
          variants={fadeUp}
          initial="hidden"
          animate="show"
        >
          One conversation
          <br />
          can begin
          <br />
          an entire product.
        </motion.h1>

        <motion.p
          className="contact-description"
          custom={0.3}
          variants={fadeUp}
          initial="hidden"
          animate="show"
        >
          Every meaningful project begins somewhere.
          Sometimes with a rough sketch, sometimes with a detailed vision,
          and sometimes with nothing more than an idea that refuses to be
          ignored. Wherever you're starting, I'd be glad to hear about it.
        </motion.p>
      </section>

      {/* ================= NOTEBOOK ================= */}
      <motion.section
        className={`notebook ${isFading ? "fading-up" : ""} ${success ? "completed" : ""}`}
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
      >
        <div className="notebook-inner">
          {/* Conversation Section */}
          <div className="notebook-header">
            <span className="section-label">Conversation</span>
            
            <div className="draft-status">
              <span className={getStatusDot()}></span>
              {status}
            </div>
          </div>

          <div className="conversation-options">
            {choices.map((choice, index) => (
              <motion.button
                key={choice.id}
                type="button"
                onClick={() => handleChoice(choice)}
                className={`conversation-option ${
                  selected.id === choice.id ? "active" : ""
                }`}
                whileHover={{ x: 6 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="conversation-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                
                <span className="conversation-text">
                  {choice.title}
                </span>
                
                <span className="conversation-accent"></span>
              </motion.button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.p
              key={selected.id}
              className="conversation-reflection"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              {selected.reflection}
            </motion.p>
          </AnimatePresence>

          <div className="notebook-divider"></div>

          {/* Writing Desk Section */}
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="input-group">
              <label htmlFor="name">Name</label>
              <input
                id="name"
                type="text"
                name="name"
                autoComplete="off"
                value={formData.name}
                onChange={handleChange}
                required
                disabled={success}
                placeholder="Your name"
              />
            </div>

          <div className="input-group">

  <label>Preferred Contact</label>

  <div className="contact-methods">

    {["email", "telegram", "phone"].map((method) => (

      <button
        key={method}
        type="button"
        className={`contact-method ${
          formData.contactMethod === method ? "active" : ""
        }`}
        onClick={() =>
          setFormData((prev) => ({
            ...prev,
            contactMethod: method,
            contact: "",
          }))
        }
      >
        {method.charAt(0).toUpperCase() + method.slice(1)}
      </button>

    ))}

  </div>

</div>
<div className="input-group">

  <label htmlFor="contact">

    {contactLabels[formData.contactMethod]}

  </label>

  <input
    id="contact"
    type="text"
    name="contact"
    autoComplete="off"
    value={formData.contact}
    onChange={handleChange}
    required
    disabled={success}
    placeholder={
      contactPlaceholders[
        formData.contactMethod
      ]
    }
  />

</div>
            <div className="input-group">
              <label htmlFor="subject">Subject</label>
              <input
                id="subject"
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                disabled={success}
              />
            </div>

            <div className="input-group message-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows="5"
                value={formData.message}
                onChange={handleChange}
                placeholder="Write as much or as little as you'd like..."
                required
                disabled={success}
              />
            </div>

            <motion.button
              type="submit"
              className="submit-button"
              whileHover={{ x: 6 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              disabled={loading || success}
            >
              <span>
                {loading ? "Delivering..." : success ? "Delivered" : "Deliver Message"}
              </span>
              <ArrowRight size={18} />
            </motion.button>
          </form>
        </div>
      </motion.section>

      {/* ================= SUCCESS ================= */}
      
      {/* ================= SUCCESS ================= */}
<AnimatePresence>
  {success && (
    <motion.div
      className="success-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      onClick={() => setSuccess(false)} // Click overlay to close
    >
      <motion.div
        className="success-content"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 20 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()} // Prevent closing when clicking content
      >
        {/* Subtle close button */}
        <button 
          onClick={() => setSuccess(false)}
          className="success-close"
          aria-label="Close success message"
        >
          ×
        </button>
        
        <motion.div
          className="success-icon"
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <Check size={28} strokeWidth={2.5} />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          Delivered.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.5 }}
        >
          Your message is on its way.
          Thank you for taking the time to write.
          I'll read it personally.
        </motion.p>
      </motion.div>
    </motion.div>
  )}
</AnimatePresence>
    </main>
  );
}