import "./Footer.css";
import Services from "../Home/services";

export default function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* CTA */}

        <div className="footer-hero">

          <span className="footer-tag">
            LET'S BUILD SOMETHING GREAT
          </span>

          <h2 className="footer-title">
            Have an idea worth building?
            <br />
            <span>Let's create it together.</span>
          </h2>

          <a
            href="mailto:hasnareshad14@gmail.com"
            className="footer-button"
          >
            Start a Conversation
          </a>

        </div>

        {/* Divider */}

        <div className="footer-divider"></div>

        {/* Footer Content */}

        <div className="footer-content">

          <div className="footer-brand">

            <h3>Hasna.</h3>

            <p>
              Full Stack Developer crafting modern web
              applications with thoughtful design,
              scalable architecture and AI-powered solutions.
            </p>

            <a href="mailto:hasnareshad14@gmail.com">
              hasnareshad14@gmail.com
            </a>

          </div>

          <div className="footer-links">

            <div>

              <span>Navigation</span>

              <a href="/">Home</a>

              <a href={Services}>What I Offer</a>

              <a href="projects">Projects</a>

              <a href="about">About</a>
                <a href="contact">Contact</a>

            </div>

           <div>

  <span>Connect</span>

  <a
    href="https://github.com/Noorly2118"
    target="_blank"
    rel="noreferrer"
  >
    GitHub
  </a>

  <a
    href="https://www.linkedin.com/in/hasna-reshad-90b686378"
    target="_blank"
    rel="noreferrer"
  >
    LinkedIn
  </a>

  <a href="mailto:hasnareshad14@gmail.com">
    Email
  </a>

  <a
    href="https://www.upwork.com/freelancers/~01e234ad8eac422492?mp_source=share"
    target="_blank"
    rel="noreferrer"
  >
    Upwork
  </a>

  

</div>

          </div>

        </div>

        {/* Bottom */}

        <div className="footer-bottom">

          <p>
            © 2026 Hasna. All rights reserved.
          </p>

          <p>
            Designed & Developed with React.
          </p>

        </div>

      </div>

    </footer>
  );
}