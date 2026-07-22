import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-panel">
        <div className="footer-column footer-brand">
          <div className="footer-brand-row">
            <div className="footer-logo">SPH</div>
            <div>
              <p className="footer-name">Smart Project Hub</p>
              <p className="footer-copy">
                Smart Project Hub is an all-in-one engineering platform where students can purchase projects, access study materials, explore business solutions, connect through the Social Hub, and discover rooms using Room Rent Hub.
              </p>
            </div>
          </div>

          <div className="footer-social-links">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              F
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              I
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              in
            </a>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              GH
            </a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
              YT
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="X">
              X
            </a>
          </div>
        </div>

        <div className="footer-column footer-links">
          <h3>Quick Links</h3>
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/">Projects</Link>
            </li>
            <li>
              <Link to="/business">Business</Link>
            </li>
            <li>
              <Link to="/study-material/computer-science">Study Material</Link>
            </li>
            <li>
              <Link to="/social">Social Hub</Link>
            </li>
            <li>
              <a href="https://roomrentai.netlify.app" target="_blank" rel="noopener noreferrer">
                Room Rent Hub
              </a>
            </li>
            <li>
              <Link to="/profile">About</Link>
            </li>
            <li>
              <Link to="/request-quote">Contact</Link>
            </li>
          </ul>
        </div>

        

        <div className="footer-column footer-support">
          <h3>Support</h3>
          <ul>
            <li>
              <Link to="/business">FAQ</Link>
            </li>
            <li>
              <Link to="/business">Help Center</Link>
            </li>
            <li>
              <Link to="/business">Privacy Policy</Link>
            </li>
            <li>
              <Link to="/business">Terms & Conditions</Link>
            </li>
          </ul>

          <div className="footer-contact-details">
            <a href="mailto:support@smartprojecthub.com">support@smartprojecthub.com</a>
            <span>India</span>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 Smart Project Hub. All Rights Reserved.</p>
        <p>Made with ❤️ for Engineering Students.</p>
      </div>
    </footer>
  );
}

export default Footer;