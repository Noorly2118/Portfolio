import { useState } from "react";
import "./services.css";

const services = [
  {
    id: 1,
    number: "01",
    title: "Modern Web Applications",
    short: "Responsive websites and web applications.",

    description:
      "Building modern web applications that combine elegant interfaces with outstanding performance. Every experience is carefully designed to be responsive, accessible, and enjoyable across every device.",

    features: [
      "Responsive Design",
      "React Development",
      "Performance Optimization",
      "Accessibility"
    ],

    quote:
      "Fast experiences create lasting impressions."
  },

  {
    id: 2,
    number: "02",
    title: "Backend Development",
    short: "Secure APIs and scalable architecture.",

    description:
      "Designing robust backend systems that power modern applications through secure APIs, authentication, efficient databases, and clean architecture built for growth.",

    features: [
      "REST APIs",
      "Authentication",
      "Database Design",
      "Node.js & Express"
    ],

    quote:
      "Strong architecture is invisible until it matters."
  },

  {
    id: 3,
    number: "03",
    title: "E-Commerce Solutions",
    short: "Complete online business solutions.",

    description:
      "Creating complete commerce platforms with inventory management, dashboards, payment integration, customer management, and scalable business workflows.",

    features: [
      "Inventory Management",
      "Admin Dashboard",
      "Order Processing",
      "Payment Integration"
    ],

    quote:
      "Every click should move a customer closer to checkout."
  },

  {
    id: 4,
    number: "04",
    title: "AI Integration",
    short: "Smart automation and AI assistants.",

    description:
      "Integrating intelligent assistants, automation, and AI-powered workflows that improve customer experience while reducing repetitive business tasks.",

    features: [
      "AI Chatbots",
      "Automation",
      "OpenAI APIs",
      "Workflow Optimization"
    ],

    quote:
      "Automation should feel effortless, not mechanical."
  }
];

export default function Services() {

  const [active, setActive] = useState(services[0]);
const [fade, setFade] = useState(false);

const handleHover = (service) => {

    if(service.id === active.id) return;

    setFade(true);

    setTimeout(()=>{

        setActive(service);

        setFade(false);

    },250);

}
  return (

    <section className="services">

      <div className="services-container">

        <span className="services-tag">
          WHAT I OFFER
        </span>

        <h2 className="services-heading">
          Crafting thoughtful digital products through
          design, development and intelligent solutions.
        </h2>

        <div className="services-grid">

          {/* LEFT */}

          <div className="services-list">

            {services.map((service) => (

              <div
                key={service.id}
                className={`service-item ${
                  active.id === service.id ? "active" : ""
                }`}
                onMouseEnter={() => setActive(service)}
              >

                <span className="service-number">
                  {service.number}
                </span>

                <div>

                  <h3>{service.title}</h3>

                  <p>{service.short}</p>

                </div>

              </div>

            ))}

          </div>

          {/* RIGHT */}

          <div className="service-preview">

            <span className="preview-label">
              {active.title}
            </span>

            <p className="preview-description">
              {active.description}
            </p>

            <div className="preview-divider"></div>

            <div className="preview-features">

              {active.features.map((item) => (

                <span key={item}>
                  {item}
                </span>

              ))}

            </div>

            <blockquote>

              "{active.quote}"

            </blockquote>

          </div>

        </div>

      </div>

    </section>

  );

}