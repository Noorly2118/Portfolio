import "./About.css";
import { motion } from "framer-motion";
import { ArrowDownRight } from "lucide-react";

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const skillsRow1 = [
  "React",
  "JavaScript",
 "C#",
 "C++",
  "CSS3",
  "HTML5",
  "Framer Motion",
  "Responsive Design",
  "Vite",
];

const skillsRow2 = [
  "Node.js",
  "Express",
  "MongoDB",
  "MySQL",
  "REST APIs",
  "ASP.NET CORE", "WPF",
  "Git",
  "GitHub",
  "Postman",
];

const skillsRow3 = [
  "UI Design",
  "UX Thinking",
  "Performance",
  "Accessibility",
  "Problem Solving",
  "Figma",
  "Clean Code",
  "API Integration",
];

export default function About() {
  return (
    <main className="about-page">
      {/* Background Glow */}
      <div className="about-glow"></div>

      {/* ===========================
            EDITORIAL HERO
      ============================ */}

      <section className="about-hero">

       

        <motion.h1
          className="hero-title2"
          variants={fadeUp}
          initial="hidden"
          animate="show"
        >
          ABOUT ME
        
        </motion.h1>

        <motion.p
          className="hero-description"
          variants={fadeUp}
          initial="hidden"
          animate="show"
        >
          I believe great digital products aren't created by adding
          more. They emerge by removing distractions until only the
          essential remains. Every interface should feel inevitable,
          every interaction should have purpose, and every detail
          should earn its place.
        </motion.p>

        <motion.div
          className="hero-bottom"
          variants={fadeUp}
          initial="hidden"
          animate="show"
        >
          <hr />
          <div className="hero-line"></div>
        </motion.div>

      </section>

      {/* ==========================================
                SKILLS
========================================== */}

<section className="skills-section">

  <motion.div
    className="skills-header"
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8 }}
  >


    <h2>
      The tools evolve.
      <br />
      The mindset remains.
    </h2>

  </motion.div>

  <div className="marquee">

    <div className="marquee-track left">

      {[...skillsRow1, ...skillsRow1].map((skill, index) => (
        <div className="skill-pill" key={index}>
          {skill}
        </div>
      ))}

    </div>

  </div>

  <div className="marquee">

    <div className="marquee-track right">

      {[...skillsRow2, ...skillsRow2].map((skill, index) => (
        <div className="skill-pill" key={index}>
          {skill}
        </div>
      ))}

    </div>

  </div>

  <div className="marquee">

    <div className="marquee-track left slow">

      {[...skillsRow3, ...skillsRow3].map((skill, index) => (
        <div className="skill-pill" key={index}>
          {skill}
        </div>
      ))}

    </div>

  </div>

  <motion.p
    className="skills-quote"
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    viewport={{ once: true }}
    transition={{ delay: .3 }}
  >
    Great products aren't defined by the tools behind them.
    They're defined by the decisions that shape them.
  </motion.p>

</section>

      {/* ===========================
      PHILOSOPHY
=========================== */}

<section className="philosophy">

  <motion.div
    className="philosophy-editorial"
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: .8 }}
  >

    <h2>
      Design isn't
      <br />
      decoration.
    </h2>

    <p>
      It is the invisible layer between people and technology.
      The best interfaces don't demand attention. They quietly
      guide people toward what matters.
    </p>

  </motion.div>

  <div className="philosophy-grid">

    {[
      {
        title: "Clarity",
        text: "Remove before adding. Simplicity isn't less work. It's better work."
      },
      {
        title: "Craft",
        text: "Small details create confidence. People notice quality even when they can't explain it."
      },
      {
        title: "Purpose",
        text: "Every interaction should exist for a reason, not simply because it looks impressive."
      }
    ].map((item, index) => (

      <motion.article

        key={index}

        className="philosophy-card"

        initial={{ opacity: 0, y: 40 }}

        whileInView={{ opacity: 1, y: 0 }}

        viewport={{ once: true }}

        transition={{
          duration: .7,
          delay: index * .15
        }}

      >

        <span>{item.title}</span>

        <p>{item.text}</p>

      </motion.article>

    ))}

  </div>

</section>

{/* ==========================================
                JOURNEY
========================================== */}

<section className="journey">

  <motion.div
    className="journey-heading"
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: .8 }}
  >

    <span>JOURNEY</span>

    <h2>
      Every project
      <br />
      shaped the next.
    </h2>

  </motion.div>

  {[
    {
      year: "2024",
      title: "Discovered Programming",
      description:
        "Curiosity quickly became an obsession. I started learning how software works, experimenting with code, and understanding the logic behind every application."
    },

    {
      year: "2025",
      title: "Built My First Projects",
      description:
        "Created websites, broke things, rebuilt them, and slowly developed the confidence that only comes from making real projects."
    },

    {
      year: "2026",
      title: "Design Became My Focus",
      description:
        "I stopped thinking only about writing code and started thinking about the experience people have while using software."
    },

    {
      year: "Today",
      title: "Building Digital Experiences",
      description:
        "Now I combine design, frontend engineering, and thoughtful interaction to build products that are elegant, useful, and memorable."
    }

  ].map((item, index) => (

    <motion.article

      key={index}

      className="journey-item"

      initial={{ opacity: 0, y: 60 }}

      whileInView={{ opacity: 1, y: 0 }}

      viewport={{ once: true, amount: .3 }}

      transition={{
        duration: .7,
        delay: index * .15
      }}

    >

      <div className="journey-year">

        {item.year}

      </div>

      <div className="journey-content">

        <h3>{item.title}</h3>

        <p>{item.description}</p>

      </div>

    </motion.article>

  ))}

</section>

{/* ==========================================
                ABOUT CTA
========================================== */}

<motion.section
  className="about-cta"
  initial={{ opacity: 0, y: 60 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.8 }}
>
  <div className="cta-glow"></div>

  <div className="cta-content">

    <div className="cta-left">

      <span className="cta-label">
        LET'S BUILD SOMETHING
      </span>

      <h2>
        Like the way I think
        <br />
        about products?
      </h2>

      <p>
        I'm always excited to collaborate on thoughtful digital
        experiences that combine elegant design with solid
        engineering.
      </p>

    </div>

    <div className="cta-right">

      <a
        href="/contact"
        className="cta-button"
      >
        <span>Start a Conversation</span>

        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
        >
          <path
            d="M7 17L17 7M17 7H8M17 7V16"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

      </a>

      <small>
        Available for freelance & full-time opportunities
      </small>

    </div>

  </div>

</motion.section>

    </main>
  );
}