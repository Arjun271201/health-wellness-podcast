import React, { useState } from "react";
import "./Navbar.css";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <div className="logo-icon">❤️</div>
        <div className="logo-text-wrap">
          <span className="logo-main">VITA<span className="logo-accent">WELL</span></span>
          <span className="logo-sub">PODCAST</span>
        </div>
      </div>

      <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
        <span></span><span></span><span></span>
      </button>

      <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
        {["Home", "About Us", "Episodes", "Topics", "Contact"].map((item) => (
          <li key={item}>
            <a href="#" onClick={() => setMenuOpen(false)}>{item}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;
