import React from "react";
import Pharmacy from "../../assets/pharmacy.jpg"
import ecommerce from "../../assets/ecommerce.jpg"
import saat from "../../assets/saat2.png"

const Featured = () => {
  return (
    <section className="featured-work">
      <div className="featured-container">

        {/* HEADER */}
        <div className="featured-header">
          <h2>
            Software crafted
            <br />
            for real businesses.
          </h2>

          <p>
            A selection of projects focused on practical solutions,
            scalable architecture, and clean user experience.
          </p>
        </div>

        {/* GRID */}
        <div className="projects-grid">

          {/* PROJECT 1 */}
          <a href="/projects" className="project-card">
            <img src={ecommerce} alt="Pharmacy IMS" />
            <div className="overlay">
              <span>01 / E-COMMERCE</span>
              <h3>Elay Trading</h3>
              <p>View Case Study →</p>
            </div>
          </a>

          {/* PROJECT 2 */}
          <a href="/projects" className="project-card">
            <img src={saat} alt="Pharmacy IMS" />
            <div className="overlay">
              <span>02 / CORPORATE</span>
              <h3>Saat Trading</h3>
              <p>View Case Study →</p>
            </div>
          </a>

          {/* PROJECT 3 */}
          <a href="/projects" className="project-card">
            <img src={Pharmacy} alt="Pharmacy IMS" />
            <div className="overlay">
              <span>03 / INVENTORY</span>
              <h3>Pharmacy IMS</h3>
              <p>View Case Study →</p>
            </div>
          </a>

        </div>

        {/* FOOTER */}
        <div className="featured-footer">
          <a href="/projects" className="view-projects">
            View All Projects <span>→</span>
          </a>
        </div>

      </div>

      {/* STYLES */}
      <style>{`
        .featured-work {
          background: #ecfaf9;
          padding: 100px 0;
          overflow-x: hidden; /* Prevent horizontal scroll */
        }

        .featured-container {
          width: min(1400px, 92%);
          margin: auto;
          box-sizing: border-box;
          padding: 0 10px; /* Add breathing room */
        }

        /* HEADER */
        .featured-header {
          max-width: 760px;
          margin-bottom: 60px;
          margin-top: -25vh;
        }

        .section-label {
          font-size: 0.75rem;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: #777;
          display: inline-block;
          margin-bottom: 18px;
        }

        .featured-header h2 {
          font-size: clamp(3rem, 7vw, 5.8rem);
          line-height: 0.95;
          font-weight: 700;
          color: #111;
          letter-spacing: -0.04em;
          margin-bottom: 25px;
          word-wrap: break-word;
        }

        .featured-header p {
          max-width: 620px;
          font-size: 1.05rem;
          line-height: 1.8;
          color: #666;
        }

        /* GRID */
        .projects-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 32px;
        }

        /* CARD */
        .project-card {
          position: relative;
          overflow: hidden;
          border-radius: 24px;
          aspect-ratio: 4 / 5;
          display: block;
          text-decoration: none;
          transition: all 0.5s ease;
          width: 100%;
          max-width: 100%;
        }

        .project-card img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: .7s ease;
        }

        .overlay {
          position: absolute;
          inset: 0;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          padding: 30px;
          background: linear-gradient(
            to top,
            rgba(0,0,0,.75),
            rgba(0,0,0,.15),
            transparent
          );
          color: white;
          opacity: 0;
          transition: .45s ease;
          pointer-events: none; /* Prevent overlay from blocking clicks */
        }

        .overlay span {
          font-size: .7rem;
          letter-spacing: .2em;
          margin-bottom: 10px;
        }

        .overlay h3 {
          font-size: 2rem;
          margin-bottom: 8px;
          word-wrap: break-word;
        }

        .overlay p {
          opacity: .8;
        }

        .project-card:hover img {
          transform: scale(1.08);
        }

        .project-card:hover .overlay {
          opacity: 1;
        }

        /* HOVER */
        .project-card:hover {
          transform: translateY(-10px);
        }

        /* FOOTER */
        .featured-footer {
          margin-top: 80px;
          display: flex;
          justify-content: center;
        }

        .view-projects {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          font-weight: 500;
          text-decoration: none;
          color: #111;
          font-size: 1.1rem;
        }

        .view-projects span {
          transition: transform 0.3s ease;
        }

        .view-projects:hover span {
          transform: translateX(6px);
        }

        /* =============================================
           ✅ MOBILE RESPONSIVE - FIXED OVERFLOW
           ============================================= */

        /* --- TABLETS --- */
        @media (max-width: 1024px) {
          .featured-work {
            padding: 80px 0;
          }

          .projects-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 24px;
          }

          .featured-header {
            margin-top: -15vh;
            margin-bottom: 40px;
          }

          .featured-header h2 {
            font-size: clamp(2.5rem, 6vw, 4rem);
          }
        }

        /* --- PHONES --- */
        @media (max-width: 768px) {
          .featured-work {
            padding: 60px 0;
            overflow-x: hidden;
          }

          .featured-container {
            width: 94%;
            padding: 0 8px;
          }

          .featured-header {
            margin-top: -8vh;
            margin-bottom: 35px;
            max-width: 100%;
          }

          .featured-header h2 {
            font-size: clamp(2rem, 7vw, 2.8rem);
            line-height: 1.05;
            margin-bottom: 18px;
          }

          .featured-header p {
            font-size: 0.95rem;
            line-height: 1.7;
            max-width: 100%;
          }

          .projects-grid {
            grid-template-columns: 1fr;
            gap: 20px;
            width: 100%;
          }

          .project-card {
            aspect-ratio: 14 / 19;
            border-radius: 20px;
            width: 100%;
            max-width: 100%;
          }

          .project-card img {
            width: 100%;
            height: 100%;
          }

          .overlay {
            padding: 24px 20px;
            opacity: 0;
             background: linear-gradient(
              to top,
              rgba(0,0,0,.8),
              rgba(0,0,0,.2),
              transparent
            );
          }

          .overlay span {
            font-size: 0.6rem;
            letter-spacing: 0.15em;
            margin-bottom: 6px;
          }

          .overlay h3 {
            font-size: 1.5rem;
            margin-bottom: 4px;
          }

          .overlay p {
            font-size: 0.85rem;
            opacity: 0.9;
          }

          .project-card:hover {
            transform: translateY(-4px);
          }
            
        .project-card:hover .overlay {
          opacity: 1;
        }

          .project-card:hover img {
            transform: scale(1.04);
          }

         

          .featured-footer {
            margin-top: 50px;
          }

          .view-projects {
            font-size: 1rem;
          }
        }

        /* --- SMALL PHONES --- */
        @media (max-width: 480px) {
          .featured-work {
            padding: 40px 0;
          }

          .featured-container {
            width: 96%;
            padding: 0 4px;
          }

          .featured-header {
            margin-top: -4vh;
            margin-bottom: 28px;
          }

          .featured-header h2 {
            font-size: clamp(1.6rem, 6vw, 2.2rem);
            line-height: 1.1;
          }

          .featured-header p {
            font-size: 0.85rem;
            line-height: 1.6;
          }

          .projects-grid {
            gap: 16px;
          }

          .project-card {
            aspect-ratio: 16 / 10;
            border-radius: 16px;
          }
            .project-card:hover{
            transform:translateY(-2)
            }
             .project-card:hover .overlay {
          opacity: 1;
        }

          .overlay {
            padding: 18px 16px;
            opacity:0;
          }
      
       

          .overlay span {
            font-size: 0.5rem;
            letter-spacing: 0.12em;
            margin-bottom: 4px;
          }

          .overlay h3 {
            font-size: 1.2rem;
            margin-bottom: 2px;
          }

          .overlay p {
            font-size: 0.75rem;
          }

          .featured-footer {
            margin-top: 36px;
          }

          .view-projects {
            font-size: 0.9rem;
            gap: 6px;
          }
        }
      `}</style>
    </section>
  );
};

export default Featured;