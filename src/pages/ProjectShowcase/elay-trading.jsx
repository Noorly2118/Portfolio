import OldElay from "../../assets/elay-old.png";
import NewElay from "../../assets/elay-new.png";
import ElayHero from "../../assets/elay.png";

export default function ElayTrading() {
  return (
    <>
      <style>{`
        /* ===================================
           CASE STUDY
        =================================== */
body{
          background-color: #ECFAF9;
}
        .case-study {
          width: min(1180px, 92%);
          margin: 20px auto 0;
          padding: 5rem 0 7rem;
          
        }

        /* ===================================
           HERO
        =================================== */

        .case-hero {
          max-width: 760px;
          margin-bottom: 3rem;
        }

        .case-label {
          display: inline-block;
          font-size: 0.8rem;
          font-weight: 600;
          letter-spacing: 0.22em;
          color: #1A9E94;
        }

        .case-hero h1 {
          font-size: clamp(2.8rem, 5vw, 4.5rem);
          line-height: 1;
          font-weight: 600;
          letter-spacing: -0.05em;
          color: #171717;
        }

        .case-subtitle {
          margin-top: 1.5rem;
          font-size: 1.18rem;
          line-height: 1.9;
          color: #666;
          max-width: 700px;
        }

        /* ===================================
           META
        =================================== */

        .case-meta {
          display: flex;
          gap: 4rem;
          margin-top: 2.5rem;
          flex-wrap: wrap;
        }

        .case-meta span {
          display: block;
          margin-bottom: 0.45rem;
          font-size: 0.72rem;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: #999;
        }

        .case-meta strong {
          font-size: 1rem;
          color: #171717;
        }

        /* ===================================
           HERO PREVIEW
        =================================== */

        .hero-preview {
          margin-bottom: 5rem;
        }

        .browser-window {
          overflow: hidden;
          border-radius: 24px;
          background: #fff;
          border: 1px solid rgba(0, 0, 0, 0.06);
          box-shadow: 0 20px 55px rgba(0, 0, 0, 0.08);
        }

        .browser-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1rem 1.4rem;
          background: #fafafa;
          border-bottom: 1px solid rgba(0, 0, 0, 0.05);
        }

        .browser-dots {
          display: flex;
          gap: 0.45rem;
        }

        .browser-dots span {
          width: 11px;
          height: 11px;
          border-radius: 50%;
          background: #d0d0d0;
        }

        .browser-top span:last-child {
          font-size: 0.82rem;
          color: #888;
        }

        .browser-image {
          aspect-ratio: 16/9;
          overflow: hidden;
          background: #f5f5f5;
        }

        .browser-image img {
          width: 100%;
          height: 100%;
          display: block;
          object-fit: contain;
          object-position: center;
        }

        /* ===================================
           OVERVIEW
        =================================== */

        .overview-section {
          display: grid;
          grid-template-columns: 2fr 360px;
          gap: 4rem;
          align-items: start;
        }

        .small-label {
          display: inline-block;
          margin-bottom: 1rem;
          font-size: 0.8rem;
          font-weight: 600;
          letter-spacing: 0.18em;
          color: #1A9E94;
        }

        .overview-content h2 {
          font-size: 2rem;
          line-height: 1.2;
          color: #171717;
          margin-bottom: 1.8rem;
          letter-spacing: -0.03em;
        }

        .overview-content p {
          margin-bottom: 1.6rem;
          font-size: 1.08rem;
          line-height: 1.95;
          color: #666;
        }

        /* ===================================
           INFO CARD
        =================================== */

        .project-info {
          position: sticky;
          top: 110px;
        }

        .info-card {
          background: #fff;
          border: 1px solid rgba(0, 0, 0, 0.06);
          border-radius: 20px;
          padding: 2rem;
          box-shadow: 0 10px 35px rgba(0, 0, 0, 0.05);
        }

        .info-row {
          display: flex;
          justify-content: space-between;
          gap: 1rem;
          padding: 1rem 0;
          border-bottom: 1px solid rgba(0, 0, 0, 0.05);
        }

        .info-row:last-child {
          border: none;
          padding-bottom: 0;
        }

        .info-row span {
          color: #888;
          font-size: 0.85rem;
        }

        .info-row strong {
          color: #171717;
          text-align: right;
          font-size: 0.92rem;
        }

        /* ===================================
           BEFORE & AFTER
        =================================== */

        .comparison-section {
          margin-top: 7rem;
        }

        .section-heading {
          max-width: 720px;
          margin: 0 auto 3.5rem;
          text-align: center;
        }

        .section-heading h2 {
          margin: 0.8rem 0 1rem;
          font-size: 2.3rem;
          line-height: 1.15;
          color: #171717;
          letter-spacing: -0.04em;
        }

        .section-heading p {
          color: #666;
          line-height: 1.8;
          font-size: 1.05rem;
        }

        .comparison-showcase {
          display: grid;
          grid-template-columns: 1fr auto 1fr;
          gap: 2rem;
          align-items: center;
        }

        .comparison-browser {
          overflow: hidden;
          background: #fff;
          border-radius: 22px;
          border: 1px solid rgba(0, 0, 0, 0.06);
          box-shadow: 0 18px 50px rgba(0, 0, 0, 0.08);
        }

        .browser-label {
          font-size: 0.82rem;
          color: #888;
        }

        .comparison-image {
          aspect-ratio: 16/10;
          overflow: hidden;
          background: #f5f5f5;
        }

        .comparison-image img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          object-position: center;
          display: block;
          transition: 0.45s ease;
        }

        .comparison-browser:hover img {
          transform: scale(1.02);
        }

        .comparison-divider {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1rem;
        }

        .comparison-divider span {
          font-size: 0.72rem;
          letter-spacing: 0.25em;
          color: #1A9E94;
          font-weight: 600;
        }

        .divider-line {
          width: 1px;
          height: 90px;
          background: rgba(0, 0, 0, 0.12);
        }

        .divider-arrow {
          width: 54px;
          height: 54px;
          border-radius: 50%;
          display: grid;
          place-items: center;
          background: #1A9E94;
          color: #fff;
          font-size: 1.3rem;
          box-shadow: 0 15px 35px rgba(139, 92, 246, 0.28);
        }

        .browser-heading {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .browser-heading h3 {
          font-size: 1rem;
          font-weight: 600;
          color: #171717;
        }

        /* ===================================
           STORY
        =================================== */

        .story-section {
          margin-top: 7rem;
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 3rem;
        }

        .story-block {
          background: #fff;
          border-radius: 22px;
          padding: 2.8rem;
          border: 1px solid rgba(0, 0, 0, 0.06);
          box-shadow: 0 10px 35px rgba(0, 0, 0, 0.05);
        }

        .story-block h2 {
          margin: 1rem 0 1.5rem;
          font-size: 2rem;
          line-height: 1.15;
          color: #171717;
          letter-spacing: -0.03em;
        }

        .story-block p {
          margin-bottom: 1.4rem;
          color: #666;
          font-size: 1.05rem;
          line-height: 1.95;
        }

        .story-block p:last-child {
          margin-bottom: 0;
        }

        /* ===================================
           FEATURES
        =================================== */

        .feature-section {
          margin-top: 7rem;
        }

        .feature-section h2 {
          margin: 0.8rem 0 3rem;
          font-size: 2.3rem;
          letter-spacing: -0.03em;
          color: #171717;
        }

        .feature-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.5rem;
        }

        .feature-item {
          background: #fff;
          border-radius: 22px;
          padding: 2rem;
          border: 1px solid rgba(0, 0, 0, 0.06);
          transition: 0.35s;
        }

        .feature-item:hover {
          transform: translateY(-6px);
          box-shadow: 0 15px 40px rgba(0, 0, 0, 0.08);
        }

        .feature-item span {
          color: #1A9E94;
          font-size: 0.8rem;
          font-weight: 700;
          letter-spacing: 0.18em;
        }

        .feature-item h3 {
          margin: 1rem 0;
          color: #171717;
          font-size: 1.2rem;
        }

        .feature-item p {
          color: #666;
          line-height: 1.8;
        }

        /* ===================================
           TECHNOLOGY
        =================================== */

        .technology-section {
          margin-top: 7rem;
        }

        .technology-section h2 {
          margin: 0.8rem 0 2.5rem;
          font-size: 2.2rem;
          color: #171717;
        }

        .technology-pills {
          display: flex;
          flex-wrap: wrap;
          gap: 1rem;
        }

        .technology-pills span {
          padding: 0.8rem 1.4rem;
          border-radius: 999px;
          background: #fff;
          border: 1px solid rgba(0, 0, 0, 0.06);
          color: #444;
          transition: 0.3s;
          cursor: default;
        }

        .technology-pills span:hover {
          background: #1A9E94;
          color: #fff;
        }

        /* ===================================
           CTA
        =================================== */

        .case-cta {
          margin-top: 8rem;
          padding: 4rem;
          border-radius: 28px;
          background: #fff;
          border: 1px solid rgba(0, 0, 0, 0.06);
          text-align: center;
        }

        .case-cta h2 {
          max-width: 700px;
          margin: 1rem auto 2.5rem;
          font-size: 2.5rem;
          line-height: 1.2;
          color: #171717;
        }

        .visit-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 1rem 2.2rem;
          border-radius: 999px;
          background: #1A9E94;
          color: #fff;
          text-decoration: none;
          font-weight: 600;
          transition: 0.35s;
          border: none;
          cursor: pointer;
        }

        .visit-btn:hover {
          transform: translateY(-4px);
          box-shadow: 0 18px 45px rgba(139, 92, 246, 0.35);
        }

        /* ===================================
           RESPONSIVE
        =================================== */

        @media (max-width: 980px) {
          .overview-section {
            grid-template-columns: 1fr;
          }

          .project-info {
            position: relative;
            top: 0;
          }

          .feature-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .comparison-showcase {
            grid-template-columns: 1fr;
          }

          .comparison-divider {
            flex-direction: row;
            justify-content: center;
          }

          .divider-line {
            width: 70px;
            height: 1px;
          }

          .divider-arrow {
            transform: rotate(90deg);
          }
        }

        @media (max-width: 900px) {
          .story-section {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 768px) {
          .case-study {
            padding: 4rem 0;
          }

          .case-hero h1 {
            font-size: 2.6rem;
          }

          .case-subtitle {
            font-size: 1rem;
          }

          .case-meta {
            gap: 2rem;
          }

          .feature-grid {
            grid-template-columns: 1fr;
          }

          .case-cta {
            padding: 2.5rem;
          }

          .case-cta h2 {
            font-size: 2rem;
          }
        }
      `}</style>

      <main className="case-study">
        {/* ==========================
            HERO
        =========================== */}

        <section className="case-hero">
          <div className="case-label">CASE STUDY</div>
          <h1>ELAY TRADING PLC</h1>
          <p className="case-subtitle">
            Redesigning the digital experience of an Ethiopian laboratory
            equipment supplier through a modern e-commerce platform built
            from the ground up.
          </p>

          <div className="case-meta">
            <div>
              <span>ROLE</span>
              <strong>Full Stack Developer</strong>
            </div>
            <div>
              <span>YEAR</span>
              <strong>2026</strong>
            </div>
            <div>
              <span>STATUS</span>
              <strong>Live Project</strong>
            </div>
          </div>
        </section>

        {/* ==========================
            HERO PREVIEW
        =========================== */}

        <section className="hero-preview">
          <div className="browser-window">
            <div className="browser-top">
              <div className="browser-dots">
                <span></span>
                <span></span>
                <span></span>
              </div>
              <span>elaytrading.com</span>
            </div>
            <div className="browser-image">
              <img src={ElayHero} alt="Elay Trading Homepage" />
            </div>
          </div>
        </section>

        {/* ==========================
            OVERVIEW
        =========================== */}

        <section className="overview-section">
          <div className="overview-content">
            <span className="small-label">PROJECT OVERVIEW</span>
            <h2>
              A complete transformation from a static corporate website
              into a scalable laboratory equipment platform.
            </h2>
            <p>
              Elay Trading PLC previously relied on a static website that
              contained outdated information and products that were no
              longer available. Product updates required manual website
              modifications, making day-to-day management difficult for the
              business owner.
            </p>
            <p>
              I redesigned and rebuilt the entire platform from scratch,
              introducing a modern administrative dashboard that allows the
              company to manage products, categories, customer orders and
              content independently while providing customers with a clean,
              responsive online shopping experience.
            </p>
          </div>

          {/* ==========================
              SIDEBAR
          =========================== */}

          <aside className="project-info">
            <div className="info-card">
              <div className="info-row">
                <span>Client</span>
                <strong>Elay Trading PLC</strong>
              </div>
              <div className="info-row">
                <span>Industry</span>
                <strong>Scientific Equipment</strong>
              </div>
              <div className="info-row">
                <span>Project Type</span>
                <strong>E-Commerce Platform</strong>
              </div>
              <div className="info-row">
                <span>Role</span>
                <strong>Full Stack Developer</strong>
              </div>
              <div className="info-row">
                <span>Duration</span>
                <strong>Personal Project</strong>
              </div>
              <div className="info-row">
                <span>Status</span>
                <strong>Live</strong>
              </div>
            </div>
          </aside>
        </section>

        {/* ==========================
            BEFORE / AFTER
        =========================== */}

        <section className="comparison-section">
          <div className="section-heading">
            <span className="small-label">BEFORE & AFTER</span>
            <h2>
              A complete redesign focused on usability, maintainability and business growth.
            </h2>
            <p>
              Rather than making small visual improvements, the project was
              rebuilt from the ground up to modernize the user experience
              and give the business complete control over its online
              presence.
            </p>
          </div>

          <div className="comparison-showcase">
            {/* BEFORE */}
            <article className="comparison-browser">
              <div className="browser-top">
                <div className="browser-dots">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
                <span className="browser-label">Previous Website</span>
              </div>
              <div className="comparison-image">
                <img src={OldElay} alt="Previous Elay Trading Website" />
              </div>
            </article>

            {/* CENTER */}
            <div className="comparison-divider">
              <span>REDESIGN</span>
              <div className="divider-line"></div>
              <div className="divider-arrow">→</div>
            </div>

            {/* AFTER */}
            <article className="comparison-browser">
              <div className="browser-top">
                <div className="browser-dots">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
                <span className="browser-label">New Platform</span>
              </div>
              <div className="comparison-image">
                <img src={NewElay} alt="New Elay Trading Website" />
              </div>
            </article>
          </div>
        </section>

        {/* ==========================
            CHALLENGE & SOLUTION
        =========================== */}

        <section className="story-section">
          <div className="story-block">
            <span className="small-label">THE CHALLENGE</span>
            <h2>Giving the business complete control over its products.</h2>
            <p>
              The previous website primarily served as a static online
              brochure. Product information became outdated over time,
              unavailable products remained visible, and every content
              update required manually editing the website.
            </p>
            <p>
              This made maintaining an accurate product catalog difficult
              and prevented the company from managing its inventory and
              digital presence efficiently.
            </p>
          </div>

          <div className="story-block">
            <span className="small-label">THE SOLUTION</span>
            <h2>Building a scalable platform from the ground up.</h2>
            <p>
              I redesigned and developed the platform from scratch using a
              modern full-stack architecture that gives administrators
              complete control over products, categories, orders and
              website content through a secure dashboard.
            </p>
            <p>
              Customers can now browse laboratory equipment, search
              products, place orders online using multiple payment
              methods, while administrators generate reports and manage
              the business without modifying application code.
            </p>
          </div>
        </section>

        {/* ==========================
            KEY FEATURES
        =========================== */}

        <section className="feature-section">
          <span className="small-label">KEY FEATURES</span>
          <h2>Built for both customers and administrators.</h2>

          <div className="feature-grid">
            <div className="feature-item">
              <span>01</span>
              <h3>Product Management</h3>
              <p>
                Create, update and organize laboratory products through an intuitive dashboard.
              </p>
            </div>
            <div className="feature-item">
              <span>02</span>
              <h3>Category Management</h3>
              <p>
                Organize products into structured categories for easier browsing.
              </p>
            </div>
            <div className="feature-item">
              <span>03</span>
              <h3>Online Ordering</h3>
              <p>
                Customers can browse products, manage carts and submit orders online.
              </p>
            </div>
            <div className="feature-item">
              <span>04</span>
              <h3>Payment Options</h3>
              <p>
                Supports multiple Ethiopian payment methods during checkout.
              </p>
            </div>
            <div className="feature-item">
              <span>05</span>
              <h3>Administrative Dashboard</h3>
              <p>
                Secure dashboard for managing products, orders, categories and website content.
              </p>
            </div>
            <div className="feature-item">
              <span>06</span>
              <h3>Reporting</h3>
              <p>
                Business reports help monitor products and customer activity.
              </p>
            </div>
          </div>
        </section>

        {/* ==========================
            TECHNOLOGY
        =========================== */}

        <section className="technology-section">
          <div>
            <span className="small-label">TECHNOLOGY</span>
            <h2>Modern technologies powering the platform.</h2>
          </div>

          <div className="technology-pills">
            {[
              "React",
              "Node.js",
              "Express",
              "MongoDB Atlas",
              "JWT Authentication",
              "Cloudinary",
              "Axios",
              "CSS",
              "REST API",
            ].map((tech) => (
              <span key={tech}>{tech}</span>
            ))}
          </div>
        </section>

        {/* ==========================
            CTA
        =========================== */}

        <section className="case-cta">
          <span className="small-label">EXPERIENCE THE PROJECT</span>
          <h2>
            Explore the live platform and experience the complete redesign.
          </h2>

          <div className="cta-buttons">
            <a
              href="YOUR_LIVE_LINK"
              target="_blank"
              rel="noreferrer"
              className="visit-btn"
            >
              Visit Live Website →
            </a>
          </div>
        </section>
      </main>
    </>
  );
}