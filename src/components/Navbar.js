
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const navItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Education", path: "/education" },
    { name: "Skills", path: "/skills" },
    { name: "Projects", path: "/projects" },
    { name: "Experience", path: "/experience" },
    { name: "Certifications", path: "/certifications" }
  ];

  return (
    <motion.nav
      className="navbar"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <div className="nav-container">

        <Link to="/" className="logo">
          Tejaswani<span>Dhanasani</span>
        </Link>

        <div className="nav-links">
          {navItems.map((item) => (
            <motion.div
              key={item.path}
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.2 }}
            >
              <Link
                to={item.path}
                style={{ textDecoration: "none" }}
              >
                {item.name}
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Link to="/contact" className="nav-button">
            Let's Talk
          </Link>
        </motion.div>

      </div>
    </motion.nav>
  );
}

export default Navbar;
