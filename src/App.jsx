import React, { useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  useLocation,
} from "react-router-dom";

import Home from "./Home";
import Contact from "./Contact";
import Massage from "./massage";
import About from "./About";
import LogoImg from "./assets/logo.png"; // Make sure file exists

// ✅ Navbar Component
function Navbar() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Massage", path: "/massage" },
    { name: "Contact", path: "/contact" },
    { name: "About", path: "/about" },
  ];

  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "14px 30px",
        background: "linear-gradient(90deg, #1e3a8a 0%, #2563eb 100%)",
        color: "white",
        boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
        position: "sticky",
        top: 0,
        zIndex: 100,
      }}
    >
      {/* Logo */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          cursor: "pointer",
          transition: "transform 0.3s ease",
        }}
        className="logo-container"
      >
        <img
          src={LogoImg}
          alt="WebDevPro Logo"
          style={{
            width: "40px",
            height: "40px",
            objectFit: "cover",
            borderRadius: "8px",
            marginRight: "10px",
          }}
        />
        <span
          style={{
            fontWeight: "700",
            fontSize: "1.5rem",
            color: "white",
          }}
        >
          WebDevPro
        </span>

        <style>{`
          .logo-container:hover {
            transform: scale(1.1);
          }
        `}</style>
      </div>

      {/* Desktop Menu */}
      <div
        className="desktop-menu"
        style={{
          display: "flex",
          gap: "25px",
        }}
      >
        {navLinks.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            style={{
              position: "relative",
              color: location.pathname === link.path ? "#facc15" : "white",
              textDecoration: "none",
              fontWeight: "600",
              fontSize: "1rem",
              transition: "all 0.3s ease",
            }}
          >
            {link.name}
            <span
              style={{
                position: "absolute",
                bottom: "-4px",
                left: 0,
                width: location.pathname === link.path ? "100%" : "0%",
                height: "2px",
                backgroundColor: "#facc15",
                borderRadius: "2px",
                transition: "width 0.3s ease",
              }}
            ></span>
          </Link>
        ))}
      </div>

      {/* Hamburger Icon */}
      <div
        className="hamburger"
        onClick={() => setMenuOpen(!menuOpen)}
        style={{
          display: "none",
          flexDirection: "column",
          cursor: "pointer",
          gap: "5px",
        }}
      >
        <span
          style={{
            width: "25px",
            height: "3px",
            background: "white",
            transition: "0.3s",
          }}
        ></span>
        <span
          style={{
            width: "25px",
            height: "3px",
            background: "white",
            transition: "0.3s",
          }}
        ></span>
        <span
          style={{
            width: "25px",
            height: "3px",
            background: "white",
            transition: "0.3s",
          }}
        ></span>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          style={{
            position: "absolute",
            top: "65px",
            right: "20px",
            backgroundColor: "#2563eb",
            borderRadius: "8px",
            boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
            display: "flex",
            flexDirection: "column",
            padding: "10px 20px",
            gap: "10px",
          }}
        >
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setMenuOpen(false)}
              style={{
                color: location.pathname === link.path ? "#facc15" : "white",
                textDecoration: "none",
                fontWeight: "600",
              }}
            >
              {link.name}
            </Link>
          ))}
        </div>
      )}

      {/* Responsive Styles */}
      <style>{`
        @media (max-width: 768px) {
          .desktop-menu {
            display: none;
          }
          .hamburger {
            display: flex;
          }
        }
      `}</style>
    </nav>
  );
}

// ✅ Main App Component
function App() {
  return (
    <Router>
      <div style={{ fontFamily: "system-ui, Arial" }}>
        <Navbar />
        <div style={{ padding: "20px" }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/massage" element={<Massage />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;

