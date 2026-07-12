import { useEffect, useRef, useState } from "react";

import hero1 from "../../assets/hero3.jpg";
import hero2 from "../../assets/hero2.jpg";
import hero3 from "../../assets/hero1.jpg";
import hero4 from "../../assets/hero4.jpg";
import { Link } from "react-router-dom";
import "./Hero.css";


const SLIDE_DURATION = 5000;
const FADE_DURATION = 500;

const slides = [
  {
    image: hero1,
    label: "INTRODUCTION",
    title: "Hi, I'm Hasna.",
    description:
      "A Full Stack Developer passionate about creating elegant digital experiences using React, Node.js, Express and modern technologies.",
    primary: {
      text: "View Projects",
      link: "/projects",
    },

    secondary: {
      text: "Contact Me",
      link: "/contact",
    },
  
  },
  {
    image: hero2,
    label: "FRONTEND",
    title: "Hi, I'm Hasna.",
    description:
      "I build responsive, accessible and modern interfaces that provide excellent user experiences across all devices.",
    primary: {
      text: "See UI Projects",
      link: "/projects?category=frontend",
    },

    secondary: {
      text: "Learn More",
      link: "/about",
    },
    
  },
  {
    image: hero3,
    label: "BACKEND",
    title: "Hi, I'm Hasna.",
    description:
      "Designing scalable REST APIs, authentication systems and efficient databases for production-ready applications.",
     primary: {
      text: "Backend Projects",
      link: "/projects",
    },

    secondary: {
      text: "GitHub",
      link: "https://github.com/Noorly2118",
      external: true,
    },
  },
  {
    image: hero4,
    label: "PROBLEM SOLVING",
    title: "Turning Ideas Into Reality",
    description:
      "From concept to deployment, I enjoy solving challenging problems and building software that makes an impact.",
   primary: {
  text: "Learn More",
      link: "/about",
},

secondary: {
    text: "Start a Project",
  link: "/contact",
},
  },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [previous, setPrevious] = useState(null);
  const [isPaused, setIsPaused] = useState(false);
  const [fadeText, setFadeText] = useState(false);

  const timer = useRef();

  const changeSlide = (index) => {
    if (index === current) return;

    clearInterval(timer.current);

    setFadeText(true);
    setPrevious(current);

    setTimeout(() => {
      setCurrent(index);
      setFadeText(false);

      setTimeout(() => {
        setPrevious(null);
      }, FADE_DURATION);

    }, 120);
  };

  const nextSlide = () => {
    changeSlide((current + 1) % slides.length);
  };

  const prevSlide = () => {
    changeSlide(
      current === 0 ? slides.length - 1 : current - 1
    );
  };

  useEffect(() => {
    if (isPaused) return;

    timer.current = setInterval(() => {
      nextSlide();
    }, SLIDE_DURATION);

    return () => clearInterval(timer.current);
  }, [current, isPaused]);

  const slide = slides[current];

  return (
    <section className="hero">
      <div className="hero-container">

     
        <h1 className="hero-title">
           FULL STACK   DEVELOPER 
         
        </h1>

        <p className="hero-description">
          I design and develop modern web applications with a strong focus on
          performance, user experience and clean architecture.
        </p>

        <div
          className="hero-slider"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >

          {/* LEFT */}

          <div className="slider-content">

            <div className={`slider-content-inner ${fadeText ? "fade" : ""}`}>

              <span className="slider-label">
                {slide.label}
              </span>

              <h2>{slide.title}</h2>

              <p>{slide.description}</p>

              <div className="slider-buttons">
{slide.primary.external ? (
  <a
    href={slide.primary.link}
    target="_blank"
    rel="noopener noreferrer"
    className="primary-btn"
  >
    {slide.primary.text}
  </a>
) : (
  <Link
    to={slide.primary.link}
    className="primary-btn"
  >
    {slide.primary.text}
  </Link>
)}

{slide.secondary.external ? (
  <a
    href={slide.secondary.link}
    target="_blank"
    rel="noopener noreferrer"
    className="secondary-btn"
  >
    {slide.secondary.text}
  </a>
) : slide.secondary.download ? (
  <a
    href={slide.secondary.link}
    download
    className="secondary-btn"
  >
    {slide.secondary.text}
  </a>
) : (
  <Link
    to={slide.secondary.link}
    className="secondary-btn"
  >
    {slide.secondary.text}
  </Link>
)}

              </div>

            </div>

            <div className="slider-footer">

              <div className="progress-track">

                <div
                  key={current}
                  className={`progress-fill ${isPaused ? "paused" : ""}`}
                />

              </div>

            </div>

          </div>

          {/* RIGHT */}

          <div className="slider-image">

            {previous !== null && (
              <img
                src={slides[previous].image}
                className="hero-image previous-image"
                alt=""
              />
            )}

            <img
              src={slide.image}
              className="hero-image current-image"
              alt={slide.title}
            />

            <div className="slider-navigation">

              <button onClick={prevSlide}>
                &#10094;
              </button>

              <button onClick={nextSlide}>
                &#10095;
              </button>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}