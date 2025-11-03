import React from "react";
import { Link } from "react-router-dom";
import "./footer.css";
import logo from "../photos/logo.jpg";

const Footer = () => {
  return (
    <footer className="footer-section">
      <div className="footer-container">

        {/* Brand and About */}
        <div className="footer-column brand">
          <img src={logo} alt="Logo" className="footer-logo" />
          <h5>Happy Calculation</h5>
          <p>Making every calculation easier, faster, and smarter with our intuitive tools.</p>
        </div>

        {/* Quick Links */}
        <div className="footer-column links">
          <h6>Quick Links</h6>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/calculator">Calculator</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><Link to="/faq">FAQ</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="footer-column contact">
          <h6>Contact Us</h6>
          <p>Email: <a href="mailto:happycalculation@gmail.com">happycalculation@gmail.com</a></p>
          <p>Phone: <a href="tel:+91600587870">+91 600 587 870</a></p>
          <p>Address: Chennai, Tamil Nadu, India</p>
        </div>

        {/* Newsletter & Social */}
        <div className="footer-column subscribe">
          <h6>Newsletter</h6>
          <form>
            <input type="email" placeholder="Enter your email" />
            <button type="submit">Subscribe</button>
          </form>
          <div className="social-icons">
  <a href="https://www.facebook.com/yourprofile" target="_blank" rel="noopener noreferrer">
    <i className="bi bi-facebook"></i>
  </a>
  <a href="https://twitter.com/yourhandle" target="_blank" rel="noopener noreferrer">
    <i className="bi bi-twitter"></i>
  </a>
  <a href="https://www.instagram.com/yourprofile" target="_blank" rel="noopener noreferrer">
    <i className="bi bi-instagram"></i>
  </a>
  <a href="https://www.linkedin.com/in/yourprofile" target="_blank" rel="noopener noreferrer">
    <i className="bi bi-linkedin"></i>
  </a>
</div>

        </div>

      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Happy Calculation. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
