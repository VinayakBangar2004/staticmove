import React, { useState } from "react";
import { NavLink } from "react-router-dom";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  
  const handleLinkClick = () => {
    setOpen(false);
  };

  return (
    <>
      <div className="top-bar">
        <span>📍 369, A Rashin Malwadi Ahmednagar Mh 414403 In</span>
        <span>✉️ info@saykarinfratech.com</span>
      </div>

      <nav className="site">
        <div className="container nav-inner">
          {/* Logo / Brand */}
          <div className="brand">
            <img src="/logo.svg" alt="Logo" />
            <span>Company</span>
          </div>

          {/* Hamburger button (visible only on mobile) */}
          <button
            className="hamburger"
            onClick={() => setOpen(!open)}
            aria-label="Toggle navigation"
          >
            {open ? "✖" : "☰"}
          </button>

          {/* Nav Links */}
          <div className={`navlinks ${open ? "open" : ""}`}>
            <NavLink to="/" end>Home</NavLink>
            <NavLink to="/about-us">About Us</NavLink>
            <NavLink to="/our-services">Our Services</NavLink>
            <NavLink to="/machineries-equipments">Machineries</NavLink>
            <NavLink to="/latest-updates">Updates</NavLink>
            <NavLink to="/contact-us">Contact</NavLink>
          </div>
        </div>
      </nav>
    </>
  );
}
