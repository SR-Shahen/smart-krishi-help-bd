
import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="main-footer">
      <div className="footer-content">
        <div className="footer-brand">
          <h2>🌱 Smart Krishi Help BD</h2>
          <p>
            Helping Bangladeshi farmers through agricultural information
            and technology.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/crops">Crop Information</Link>
          <Link to="/diseases">Crop Diseases</Link>
          <Link to="/location">Location</Link>
          <Link to="/ask-for-help">Ask for Help</Link>
          <Link to="/about">About Us</Link>
        </div>

        <div className="footer-contact">
          <h3>Our Purpose</h3>
          <p>Digital agricultural support for Bangladesh.</p>
          <p>Available in Bengali and English.</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 Smart Krishi Help BD. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
