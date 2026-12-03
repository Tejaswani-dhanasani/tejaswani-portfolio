
import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Link, useLocation } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Education", path: "/education" },
    { name: "Skills", path: "/skills" },
    { name: "Projects", path: "/projects" },
    { name: "Experience", path: "/experience" },
    { name: "Certifications", path: "/certifications" }
  ];

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  return (
    <motion.nav
      className="navbar"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <div className="nav-container">

        <Link to="/" className="logo">
          Tejaswani<span>Dhanasani</span>
        </Link>

        <div className="nav-links">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={
                location.pathname === item.path ? "active-link" : ""
              }
            >
              {item.name}
            </Link>
          ))}
        </div>

        <Link to="/contact" className="nav-button">
          Let's Talk
        </Link>

        <button
          className={`menu-toggle ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

      </div>

      <div
        id="mobile-navigation"
        className={`mobile-nav ${menuOpen ? "show-menu" : ""}`}
      >
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={
              location.pathname === item.path ? "active-link" : ""
            }
          >
            {item.name}
          </Link>
        ))}

        <Link to="/contact" className="mobile-contact">
          Let's Talk
        </Link>
      </div>
    </motion.nav>
  );
}

export default Navbar;
