import { useState } from "react";
import { Link } from "react-router-dom";
import "./ProjectShowcase.css";

import Elay from "../../assets/elay.png";
import Pharmacy from "../../assets/pharmacy1.png";
import Saat from "../../assets/saat.png";
import Akiya from "../../assets/akiya.png";
import Hospital from "../../assets/hospital.jpeg";
import Apple from "../../assets/Apple.png";
import Travel from "../../assets/Travel.png";

const projects = [
  {
    id: "01",
    slug: "elay-trading",
    name: "ELAY TRADING PLC",
    shortTitle: "Laboratory Equipment\nE-Commerce Platform",
    category: "Laboratory Equipment E-Commerce Platform",
    description:
      "A complete redesign of Elay Trading PLC's digital presence, transforming an outdated corporate website into a modern laboratory equipment platform featuring intelligent product browsing, AI-powered assistance, responsive design, and a scalable administration system.",
    stack: ["React", "Node.js", "Express", "MongoDB Atlas"],
    image: Elay,
    role: "Full Stack Developer",
    year: "2026",
    live: "https://elaytrading-frontend-t2q5.vercel.app/",
    details: "/projects/elay-trading",
    hasCaseStudy: true,

  },

  {
    id: "02",
    slug: "pharmacy-ims",
    name: "PHARMACY IMS",
    shortTitle: "Enterprise Inventory\nManagement",
    category: "Enterprise Inventory Management",
    description:
      "An enterprise pharmacy inventory management system developed as a university project featuring supplier management, inventory control, purchasing, sales, reporting, authentication, and an administrative dashboard. The frontend is publicly deployed while backend deployment is in progress.",
    stack: ["React", "ASP.NET Core", "C#", "SQL Server"],
    image: Pharmacy,
    role: "Full Stack Developer",
    year: "2026",
    live: "https://pharmacyinventorymanagement-fronten.vercel.app/",
    details: "/projects/pharmacy-ims",
    hasCaseStudy: true,
  },

  {
    id: "03",
    slug: "saat-trading",
    name: "SAAT TRADING",
    shortTitle: "Corporate\nWebsite",
    category: "Corporate Website",
    description:
      "A modern corporate website powered by Sanity CMS, allowing administrators to manage dynamic content through a flexible headless CMS while maintaining a clean, responsive, and premium user experience.",
    stack: ["React", "Node.js", "Express", "Sanity CMS"],
    image: Saat,
    role: "Frontend Developer",
    year: "2025",
    live: "https://saattrading.vercel.app/",
    details: "/projects/saat-trading",
    hasCaseStudy: false,
  },



  {
    id: "04",
    slug: "hospital-management",
    name: "HOSPITAL MANAGEMENT",
    shortTitle: "Healthcare\nManagement",
    category: "Healthcare Management",
    description:
      "A university capstone project providing patient management, appointments, medical records, billing, authentication, and administrative modules through a complete healthcare management platform.",
    stack: ["React", "Node.js", "Express", "MongoDB"],
    image: Hospital,
    role: "Full Stack Developer",
    year: "2026",
    live: "https://hospital-tan-nine.vercel.app/",
    details: "/projects/hospital-management",
    hasCaseStudy: false,
  },

  {
    id: "05",
    slug: "apple-clone",
    name: "APPLE WEBSITE",
    shortTitle: "React\nFrontend Exercise",
    category: "React Learning Project",
    description:
      "A React-based Apple website recreation developed collaboratively with classmates during my early React learning journey. The project strengthened my understanding of reusable components, responsive layouts, props, state management, and modern frontend development.",
    stack: ["React", "CSS", "JavaScript"],
    image: Apple,
    role: "Frontend Developer",
    year: "2025",
    live: "https://applewebsiteclone-frontend.vercel.app/",
    details: "/projects/apple-clone",
    hasCaseStudy: false,
  },

  {
    id: "06",
    slug: "travel-agency",
    name: "TRAVEL AGENCY",
    shortTitle: "Frontend\nExperiment",
    category: "Frontend Experiment",
    description:
      "A responsive travel agency website created to practice modern layouts, JavaScript interactions, responsive design, and polished user interface development.",
    stack: ["HTML", "CSS", "JavaScript"],
    image: Travel,
    role: "Frontend Developer",
    year: "2025",
    live: "https://travelagency-xi.vercel.app/",
    details: "/projects/travel-agency",
    hasCaseStudy: false,
  },
];

export default function ProjectShowcase() {
  const [activeProject, setActiveProject] = useState(projects[0]);

  return (
    <main className="project-page">
    <section className="project-showcase">
      <div className="project-header">
        <p className="section-label">PROJECTS</p>

        <h2>
          Selected work that transforms ideas into modern digital products.
        </h2>
      </div>

      <div className="project-layout">
        {/* LEFT SIDE */}

        <div className="project-list">
          {projects.map((project) => (
            <div
              key={project.id}
              className={`project-item ${
                activeProject.id === project.id ? "active" : ""
              }`}
              onMouseEnter={() => setActiveProject(project)}
            >
              <span className="project-number">{project.id}</span>

              <div className="project-text">
                <h3>{project.name}</h3>

                <p>
                  {project.shortTitle.split("\n").map((line, index) => (
                    <span key={index}>
                      {line}
                      <br />
                    </span>
                  ))}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* RIGHT SIDE */}

        <div className="project-preview">
          <div className="browser-window">
            <div className="browser-top">
              <div className="browser-dots">
                <span></span>
                <span></span>
                <span></span>
              </div>

              <span className="browser-title">Project Preview</span>
            </div>

            <div className="browser-image">
              <img
                src={activeProject.image}
                alt={activeProject.name}
              />
            </div>
          </div>

          <div className="preview-content">
            <span className="preview-category">
              {activeProject.category}
            </span>

            <h2>{activeProject.name}</h2>

            <div className="tech-pills">
              {activeProject.stack.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>

            <p className="preview-description">
              {activeProject.description}
            </p>

            <div className="preview-meta">
              <div>
                <span>Role</span>
                <strong>{activeProject.role}</strong>
              </div>

              <div>
                <span>Year</span>
                <strong>{activeProject.year}</strong>
              </div>
            </div>

           <div className="preview-actions">

    {activeProject.hasCaseStudy && (
    <Link
        to={activeProject.details}
        className="primary-action"
    >
        <span>View Detail</span>
        <span>→</span>
    </Link>
)}

    {activeProject.live && (
        <Link
            to={activeProject.live}
            className="secondary-action"
        ><span>
  {["02", "04"].includes(activeProject.id)
    ? "Visit Frontend Demo"
    
    : "Visit Live Website"}
</span>

            <span>↗</span>
        </Link>
    )}

</div>
          </div>
        </div>
      </div>
    </section>
    </main>
  );
}