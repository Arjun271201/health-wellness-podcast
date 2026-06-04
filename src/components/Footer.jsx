import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-col">
          <h4>What We Do</h4>
          <ul>
            <li><a href="#">Promote healthy living</a></li>
            <li><a href="#">Expert wellness content</a></li>
            <li><a href="#">Community support</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Get Involved</h4>
          <ul>
            <li><a href="#">Become a subscriber</a></li>
            <li><a href="#">Submit your story</a></li>
            <li><a href="#">Partner with us</a></li>
            <li><a href="#">Volunteer</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>VitaWell</h4>
          <ul>
            <li><a href="#">About us</a></li>
            <li><a href="#">Contact us</a></li>
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Accessibility Statement</a></li>
            <li><a href="#">Terms of Service</a></li>
          </ul>
        </div>
        <div className="footer-logo-col">
          <div className="footer-logo">
            <div className="footer-logo-icon">❤️</div>
            <span className="footer-logo-text">VITA<span className="footer-logo-accent">WELL</span></span>
            <span className="footer-logo-sub">PODCAST</span>
          </div>
          <p className="footer-tagline">Your health. Your journey.<br />Your podcast.</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2024 VitaWell Podcast. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
