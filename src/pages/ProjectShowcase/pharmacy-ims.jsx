import { useState } from 'react';
import { Link } from 'react-router-dom';

// ---------------------------------------------------------------------------
// SCREENSHOTS
// ---------------------------------------------------------------------------
import dashboardOverview from '../../assets/dashboard-overview.png';
import stockAlerts from '../../assets/stock-alerts.png';
import reportingSystem from '../../assets/reporting-system.png';
import medicineManagement from '../../assets/medicine-management.png';
import StaffDashboard from '../../assets/staff-dashboard.png';
import purchaseManagement from '../../assets/purchase-management.png';
import supplierManagement from '../../assets/supplier-management.png';
import SellingMedicine from '../../assets/selling-medicine.png';
import salesManagement from '../../assets/sales-management.png';
import userManagement from '../../assets/user-management.png';
import authLogin from '../../assets/authentication-login.png';

// Replace with your deployed frontend URL.
const LIVE_DEMO_URL = 'https://your-pharmacy-frontend.vercel.app';

// ---------------------------------------------------------------------------
// CONTENT — edit captions/notes freely; nothing else needs to change.
// ---------------------------------------------------------------------------
const screenshotGroups = [
  {
    id: 'dashboard',
    label: 'Dashboard & reporting',
    tag: 'Admin',
    images: [
      {
        src: dashboardOverview,
        caption: 'Central dashboard',
        note: 'Real-time view of stock levels, sales, and system activity in one place.',
      },
      {
        src: stockAlerts,
        caption: 'Stock alerts',
        note: 'Flags medicines running low or approaching expiry before they become a problem.',
      },
      {
        src: reportingSystem,
        caption: 'Reports & analytics',
        note: 'Generates business reports on sales and inventory trends.',
      },
    ],
  },
  {
    id: 'inventory',
    label: 'Inventory & purchasing',
    tag: 'Operations',
    images: [
      {
        src: medicineManagement,
        caption: 'Medicine management',
        note: 'Add, edit, and organize the full medicine catalog.',
      },
      {
        src: StaffDashboard,
        caption: 'Inventory tracking',
        note: 'Tracks stock movement across every transaction.',
      },
      {
        src: purchaseManagement,
        caption: 'Purchase management',
        note: 'Records incoming stock and purchase orders.',
      },
      {
        src: supplierManagement,
        caption: 'Supplier management',
        note: 'Maintains supplier records and purchase history.',
      },
      {
        src: SellingMedicine,
        caption: 'Category management',
        note: 'Organizes medicines into categories for faster lookup.',
      },
    ],
  },
  {
    id: 'access',
    label: 'Sales & access control',
    tag: 'Admin / Staff',
    images: [
      {
        src: salesManagement,
        caption: 'Sales management',
        note: 'Records transactions and links them to inventory in real time.',
      },
      {
        src: userManagement,
        caption: 'User management',
        note: 'Admins assign roles and permissions across the team.',
      },
      {
        src: authLogin,
        caption: 'Authentication',
        note: 'Secure, role-based login gates access to sensitive modules.',
      },
    ],
  },
];

const techStack = [
  { group: 'Frontend', items: ['React'] },
  { group: 'Backend', items: ['ASP.NET Core Web API', 'C#'] },
  { group: 'Database', items: ['SQL Server'] },
];

const coreModules = [
  'Authentication & authorization',
  'Dashboard',
  'User management',
  'Supplier management',
  'Category management',
  'Medicine management',
  'Purchase management',
  'Sales management',
  'Inventory tracking',
  'Stock alerts',
  'Reporting system',
  'Responsive user interface',
];

const keyFeatures = [
  'Secure role-based authentication and authorization',
  'Real-time inventory monitoring',
  'Complete CRUD operations across all modules',
  'Purchase and supplier workflow management',
  'Medicine stock tracking and low-stock alerts',
  'Sales recording and transaction management',
  'Business reports and analytics',
  'Centralized administration dashboard',
  'Responsive interface for desktop and tablet devices',
];

const developmentHighlights = [
  'Built entirely from scratch',
  'Full-stack architecture with separate frontend, backend, and database layers',
  'RESTful API for communication between client and server',
  'SQL Server database for reliable data management',
  'Enterprise-focused architecture emphasizing scalability and maintainability',
];

const projectStatus = [
  { label: 'Frontend deployed and available for demonstration', done: true },
  { label: 'Backend completed', done: true },
  { label: 'Database completed', done: true },
  { label: 'Backend deployment planned', done: false },
];

export default function PharmacyProject() {
  const [activeGroupId, setActiveGroupId] = useState(screenshotGroups[0].id);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const activeGroup =
    screenshotGroups.find((g) => g.id === activeGroupId) ?? screenshotGroups[0];
  const activeImage = activeGroup.images[activeImageIndex] ?? activeGroup.images[0];

  function selectGroup(id) {
    setActiveGroupId(id);
    setActiveImageIndex(0);
  }

  return (
    <main className="pharmacy-case-study">
      <style>{`
        /* =========================================================
           Scoped under .pharmacy-case-study so nothing here leaks
           onto other pages. Colors/patterns mirror ProjectShowcase.css
           (teal #6BD9D3, purple #7C3AED/#8B5CF6, same button + browser
           mockup + project-list styling) so this page matches the rest
           of the portfolio. No custom fonts are imported — it inherits
           whatever font the site already uses.
        ========================================================= */

        .pharmacy-case-study {
          min-height: 100vh;
          background: #ECFAF9;
          color: #1e1e1e;
          overflow-x: hidden;
        }

        .pharmacy-case-study .case-study {
          width: min(1400px, 92%);
          margin: 0 auto;
          padding: 8rem 0;
        }

        /* ---- HEADER ---- */
        .pharmacy-case-study .case-study-header { max-width: 760px; margin-bottom: 2.5rem; }

        .pharmacy-case-study .section-label {
          display: inline-block;
          margin-bottom: 1rem;
          font-size: .82rem;
          font-weight: 600;
          letter-spacing: .25em;
          color: #6BD9D3;
        }

        .pharmacy-case-study .case-study-header h1 {
          font-size: clamp(2.4rem, 4vw, 4.5rem);
          line-height: 1.05;
          font-weight: 500;
          color: #171717;
          letter-spacing: -.04em;
        }

        /* ---- INTRO ---- */
        .pharmacy-case-study .preview-description {
          max-width: 720px;
          line-height: 1.9;
          font-size: 1.05rem;
          color: #666;
          margin-bottom: 2.5rem;
        }

        .pharmacy-case-study .preview-description.small {
          font-size: .95rem;
          line-height: 1.75;
          margin-bottom: 1.4rem;
        }

        .pharmacy-case-study .preview-category {
          display: inline-block;
          margin-bottom: 1.4rem;
          color: #6BD9D3;
          font-size: .85rem;
          letter-spacing: .14em;
          text-transform: uppercase;
          font-weight: 600;
        }

        .pharmacy-case-study .tech-pills { display: flex; flex-wrap: wrap; gap: .7rem; margin-bottom: 2rem; }

        .pharmacy-case-study .tech-pills span {
          display: inline-flex;
          align-items: center;
          gap: .4rem;
          padding: .55rem 1rem;
          border-radius: 999px;
          background: white;
          border: 1px solid rgba(0,0,0,.08);
          font-size: .82rem;
          color: #444;
          transition: background .3s ease, color .3s ease, border .3s ease;
        }

        .pharmacy-case-study .tech-pills span:hover { background: #6BD9D3; color: white; border-color: #6BD9D3; }
        .pharmacy-case-study .tech-pills.modules-pills span:hover .pill-index { color: white; }

        .pharmacy-case-study .pill-index { font-size: .72rem; font-weight: 600; color: #999; transition: color .3s ease; }

        .pharmacy-case-study .preview-meta { display: flex; gap: 3.5rem; margin-bottom: 2.5rem; flex-wrap: wrap; }

        .pharmacy-case-study .preview-meta span {
          display: block;
          margin-bottom: .45rem;
          font-size: .78rem;
          letter-spacing: .15em;
          text-transform: uppercase;
          color: #999;
        }

        .pharmacy-case-study .preview-meta strong { font-size: 1rem; font-weight: 600; color: #171717; }

        .pharmacy-case-study .preview-actions {
          margin-top: 1rem;
          margin-bottom: 4rem;
          display: flex;
          align-items: center;
          gap: 1.5rem;
          flex-wrap: wrap;
        }

        /* ---- PRIMARY ACTION ---- */
        .pharmacy-case-study .primary-action {
          display: inline-flex;
          align-items: center;
          justify-content: space-between;
          gap: 2rem;
          padding: 1rem 1.6rem;
          min-width: 200px;
          background: #ECFAF9;
          color: black;
          border-radius: 16px;
          text-decoration: none;
          font-size: .95rem;
          font-weight: 600;
          box-shadow: 0 14px 35px rgba(139,92,246,.28);
          transition: transform .35s ease, box-shadow .35s ease, background .35s ease;
        }

        .pharmacy-case-study .primary-action:hover {
          background: #7C3AED;
          color: #fff;
          transform: translateY(-4px);
          box-shadow: 0 22px 45px rgba(139,92,246,.38);
        }

        .pharmacy-case-study .primary-action span:last-child { font-size: 1.15rem; transition: transform .35s ease; }
        .pharmacy-case-study .primary-action:hover span:last-child { transform: translateX(4px); }

        /* ---- SECONDARY ACTION ---- */
        .pharmacy-case-study .secondary-action {
          position: relative;
          display: inline-flex;
          align-items: center;
          gap: .55rem;
          color: #171717;
          text-decoration: none;
          font-size: .96rem;
          font-weight: 500;
          border: solid #6BD9D3 1px;
          padding: 1rem 1.6rem;
          border-radius: 16px;
          transition: color .3s ease, transform .3s ease;
        }

        .pharmacy-case-study .secondary-action:hover { color: #8B5CF6; transform: translateX(4px); }
        .pharmacy-case-study .secondary-action span:last-child { font-size: 1rem; transition: transform .35s ease; }
        .pharmacy-case-study .secondary-action:hover span:last-child { transform: translate(3px, -3px); }

        /* ---- SHARED SECTION RHYTHM ---- */
        .pharmacy-case-study .case-study-block { padding-top: 4.5rem; border-top: 1px solid rgba(0,0,0,.07); }
        .pharmacy-case-study .case-study-block h3,
        .pharmacy-case-study .case-study-block h4 { font-weight: 500; letter-spacing: -.02em; color: #171717; }

        /* ---- PROJECT STATUS ---- */
        .pharmacy-case-study .status-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
          gap: 1rem;
        }

        .pharmacy-case-study .status-card {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1.3rem 1.5rem;
          background: white;
          border: 1px solid rgba(0,0,0,.05);
          border-radius: 16px;
          box-shadow: 0 8px 24px rgba(0,0,0,.05);
        }

        .pharmacy-case-study .status-mark {
          width: 34px; height: 34px; flex-shrink: 0;
          border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          font-size: 1rem; font-weight: 700;
        }

        .pharmacy-case-study .status-card.is-done .status-mark { background: rgba(107, 217, 211, .18); color: #1a9a91; }
        .pharmacy-case-study .status-card.is-pending .status-mark { background: rgba(124, 58, 237, .12); color: #7C3AED; }
        .pharmacy-case-study .status-label { font-size: .92rem; color: #444; font-weight: 500; }
        .pharmacy-case-study .status-card.is-pending .status-label { color: #888; }

        /* ---- OVERVIEW / GOAL ---- */
        .pharmacy-case-study .info-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 1.5rem;
        }

        .pharmacy-case-study .info-card {
          background: white;
          border: 1px solid rgba(0,0,0,.05);
          border-radius: 20px;
          padding: 2rem;
          box-shadow: 0 8px 24px rgba(0,0,0,.05);
        }

        .pharmacy-case-study .info-number { display: inline-block; font-size: .82rem; font-weight: 700; color: #6BD9D3; margin-bottom: .8rem; }
        .pharmacy-case-study .info-card h3 { font-size: 1.15rem; margin-bottom: .7rem; }
        .pharmacy-case-study .info-card p { color: #666; font-size: .95rem; line-height: 1.75; }

        /* ---- SCREENSHOT EXPLORER ---- */
        .pharmacy-case-study .module-note { max-width: 640px; color: #666; font-size: .95rem; line-height: 1.75; margin-bottom: 2.5rem; }

        .pharmacy-case-study .project-layout {
          display: grid;
          grid-template-columns: 340px 1fr;
          gap: 3rem;
          align-items: start;
        }

        .pharmacy-case-study .project-list { display: flex; flex-direction: column; }

        .pharmacy-case-study .project-item {
          display: flex;
          gap: 1.4rem;
          padding: 1.6rem 0;
          cursor: pointer;
          border-bottom: 1px solid rgba(0,0,0,.07);
          transition: color .35s ease, transform .35s ease, opacity .35s ease;
        }

        .pharmacy-case-study .project-number { min-width: 78px; font-size: .78rem; font-weight: 600; letter-spacing: .04em; color: #999; }

        .pharmacy-case-study .project-text h3 { font-size: 1.05rem; font-weight: 600; letter-spacing: -.01em; color: #9c9c9c; transition: .35s; }
        .pharmacy-case-study .project-text p { margin-top: .5rem; font-size: .82rem; color: #a8a8a8; transition: .35s; }

        .pharmacy-case-study .project-item:hover { transform: translateX(10px); }
        .pharmacy-case-study .project-item.active { transform: translateX(16px); }
        .pharmacy-case-study .project-item.active .project-number { color: #6BD9D3; }
        .pharmacy-case-study .project-item.active .project-text h3 { color: #171717; }
        .pharmacy-case-study .project-item.active .project-text p { color: #555; }

        .pharmacy-case-study .project-preview { position: sticky; top: 110px; }

        .pharmacy-case-study .browser-window {
          overflow: hidden;
          background: white;
          border-radius: 26px;
          box-shadow: 0 12px 45px rgba(0,0,0,.08);
          border: 1px solid rgba(0,0,0,.05);
        }

        .pharmacy-case-study .browser-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1rem 1.4rem;
          background: #fafafa;
          border-bottom: 1px solid rgba(0,0,0,.05);
        }

        .pharmacy-case-study .browser-dots { display: flex; gap: .45rem; }
        .pharmacy-case-study .browser-dots span { width: 11px; height: 11px; border-radius: 50%; background: #d3d3d3; }
        .pharmacy-case-study .browser-title { font-size: .82rem; color: #888; }

        .pharmacy-case-study .browser-image { aspect-ratio: 20 / 10; overflow: hidden; }
        .pharmacy-case-study .browser-image img { width: 100%; height: 100%; object-fit: scale-down; display: block; }

        .pharmacy-case-study .preview-content { margin-top: 1.75rem; }
        .pharmacy-case-study .preview-content h4 { font-size: 1.05rem; margin-bottom: .4rem; }

        .pharmacy-case-study .thumb-row { display: flex; gap: .6rem; flex-wrap: wrap; }

        .pharmacy-case-study .thumb {
          width: 76px; height: 54px; padding: 0;
          border-radius: 10px;
          border: 1.5px solid rgba(0,0,0,.08);
          overflow: hidden;
          cursor: pointer;
          background: white;
          transition: border-color .25s ease, transform .25s ease;
        }

        .pharmacy-case-study .thumb:hover { transform: translateY(-3px); }
        .pharmacy-case-study .thumb.active { border-color: #6BD9D3; box-shadow: 0 0 0 1px #6BD9D3; }
        .pharmacy-case-study .thumb img { width: 100%; height: 100%; object-fit: cover; }

        /* ---- TECH STACK ---- */
        .pharmacy-case-study .tech-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 1.25rem;
        }

        .pharmacy-case-study .tech-card {
          background: white;
          border: 1px solid rgba(0,0,0,.05);
          border-radius: 20px;
          padding: 1.75rem;
          box-shadow: 0 8px 24px rgba(0,0,0,.05);
        }

        .pharmacy-case-study .tech-card h4 { font-size: 1rem; margin-bottom: 1rem; }
        .pharmacy-case-study .tech-card .tech-pills { margin-bottom: 0; }

        /* ---- KEY FEATURES ---- */
        .pharmacy-case-study .feature-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: 1.25rem;
        }

        .pharmacy-case-study .feature-card {
          background: white;
          border: 1px solid rgba(0,0,0,.05);
          border-radius: 20px;
          padding: 1.6rem;
          box-shadow: 0 8px 24px rgba(0,0,0,.05);
        }

        .pharmacy-case-study .feature-card .info-number { color: #6BD9D3; }
        .pharmacy-case-study .feature-card p { color: #666; font-size: .92rem; line-height: 1.7; margin: 0; }

        /* ---- DEVELOPMENT HIGHLIGHTS ---- */
        .pharmacy-case-study .highlight-list { display: grid; gap: 0; max-width: 760px; }

        .pharmacy-case-study .highlight-item {
          display: flex;
          gap: 1.4rem;
          padding: 1.3rem 0;
          border-bottom: 1px solid rgba(0,0,0,.07);
          transition: transform .35s ease;
        }

        .pharmacy-case-study .highlight-item:hover { transform: translateX(10px); }
        .pharmacy-case-study .highlight-item .project-number { color: #6BD9D3; }
        .pharmacy-case-study .highlight-item p { color: #555; font-size: .95rem; margin: 0; }

        /* ---- CLOSING CTA ---- */
        .pharmacy-case-study .case-study-cta {
          margin-top: 5rem;
          padding: 3.5rem;
          background: white;
          border-radius: 26px;
          border: 1px solid rgba(0,0,0,.05);
          box-shadow: 0 12px 45px rgba(0,0,0,.06);
          text-align: center;
        }

        .pharmacy-case-study .case-study-cta h2 {
          font-size: clamp(1.8rem, 3vw, 2.6rem);
          font-weight: 500;
          letter-spacing: -.03em;
          color: #171717;
          margin-bottom: 1rem;
        }

        .pharmacy-case-study .case-study-cta .preview-description { margin: 0 auto 2rem; text-align: center; }
        .pharmacy-case-study .case-study-cta .preview-actions { justify-content: center; margin-bottom: 0; }

        /* ---- TABLET ---- */
        @media (max-width: 1100px) {
          .pharmacy-case-study .project-layout { grid-template-columns: 1fr; gap: 2.5rem; }
          .pharmacy-case-study .project-preview { position: relative; top: 0; }
        }

        /* ---- MOBILE ---- */
        @media (max-width: 768px) {
          .pharmacy-case-study .case-study { width: min(92%, 700px); padding: 5rem 0; }
          .pharmacy-case-study .case-study-header { margin-bottom: 2rem; }
          .pharmacy-case-study .case-study-block { padding-top: 3rem; }
          .pharmacy-case-study .preview-meta { gap: 2rem; }
          .pharmacy-case-study .project-item { gap: 1rem; padding: 1.2rem 0; }
          .pharmacy-case-study .project-item.active { transform: translateX(8px); }
          .pharmacy-case-study .case-study-cta { padding: 2.25rem 1.5rem; }
        }
      `}</style>

      <section className="case-study">
        {/* HEADER */}
        <div className="case-study-header">
          <p className="section-label">CASE STUDY</p>
          <h1>Pharmacy inventory management system</h1>
        </div>

        {/* INTRO */}
        <p className="preview-description">
          A full-stack platform built to digitize daily pharmacy operations — centralizing
          medicine inventory, purchasing, suppliers, sales, reporting, and user
          administration in one secure, scalable system.
        </p>

        <div className="tech-pills">
          {['React', 'ASP.NET Core', 'C#', 'SQL Server'].map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>

       
      

        

        {/* OVERVIEW + GOAL */}
        <div className="case-study-block">
          <p className="preview-category">Overview</p>
          <div className="info-grid">
            <div className="info-card">
              <span className="info-number">01</span>
              <h3>Overview</h3>
              <p>
                Designed to replace manual inventory processes, the platform improves stock
                visibility, reduces operational errors, and gives administrators real-time
                insight into pharmacy activity. Only the frontend is deployed publicly — the
                complete backend and database have been fully developed alongside it.
              </p>
            </div>
            <div className="info-card">
              <span className="info-number">02</span>
              <h3>Goal</h3>
              <p>
                Build a modern enterprise solution that manages medicines, inventory,
                purchases, suppliers, sales, and reports — while keeping data consistent,
                secure, and maintainable through a robust full-stack architecture.
              </p>
            </div>
          </div>
        </div>

        {/* SCREENSHOT EXPLORER */}
        <div className="case-study-block">
          <p className="preview-category">Inside the system</p>
          <p className="module-note">
            The admin and staff-facing modules below aren&apos;t part of the public
            deployment — these screenshots show what they look like in practice.
          </p>

          <div className="project-layout">
            <div className="project-list">
              {screenshotGroups.map((group) => (
                <div
                  key={group.id}
                  className={`project-item ${activeGroupId === group.id ? 'active' : ''}`}
                  onClick={() => selectGroup(group.id)}
                >
                  <span className="project-number">{group.tag}</span>
                  <div className="project-text">
                    <h3>{group.label}</h3>
                    <p>{group.images.length} screens</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="project-preview">
              <div className="browser-window">
                <div className="browser-top">
                  <div className="browser-dots">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                  <span className="browser-title">{activeGroup.label}</span>
                </div>
                <div className="browser-image">
                  <img src={activeImage.src} alt={activeImage.caption} />
                </div>
              </div>

              <div className="preview-content">
                <h4>{activeImage.caption}</h4>
                <p className="preview-description small">{activeImage.note}</p>

                <div className="thumb-row">
                  {activeGroup.images.map((img, i) => (
                    <button
                      key={img.caption}
                      type="button"
                      className={`thumb ${i === activeImageIndex ? 'active' : ''}`}
                      onClick={() => setActiveImageIndex(i)}
                      aria-label={img.caption}
                      aria-pressed={i === activeImageIndex}
                    >
                      <img src={img.src} alt="" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* TECH STACK */}
        <div className="case-study-block">
          <p className="preview-category">Tech stack</p>
          <div className="tech-grid">
            {techStack.map((t) => (
              <div key={t.group} className="tech-card">
                <h4>{t.group}</h4>
                <div className="tech-pills">
                  {t.items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CORE MODULES */}
        <div className="case-study-block">
          <p className="preview-category">Core modules</p>
          <div className="tech-pills modules-pills">
            {coreModules.map((m, i) => (
              <span key={m}>
                {m}
              </span>
            ))}
          </div>
        </div>

        {/* KEY FEATURES */}
        <div className="case-study-block">
          <p className="preview-category">Key features</p>
          <div className="feature-grid">
            {keyFeatures.map((f, i) => (
              <div key={f} className="feature-card">
                <p>{f}</p>
              </div>
            ))}
          </div>
        </div>

       

        {/* CLOSING CTA */}
        <div className="case-study-cta">
          <h2>Want to see the full system?</h2>
          <p className="preview-description">
            I can walk you through the admin dashboard, backend API, and database design in
            a short call.
          </p>
          <div className="preview-actions">
            <Link to="/contact" className="primary-action">
              <span>Contact me</span>
              <span>→</span>
            </Link>
            <a href={LIVE_DEMO_URL} target="_blank" rel="noreferrer" className="secondary-action">
              <span>Visit Frontend Demo</span>
              <span>↗</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}