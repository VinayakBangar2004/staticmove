import React from 'react'
import { NavLink } from 'react-router-dom'

export default function Navbar(){
  return (
    <>
     <div className="top-bar">
        <span>📍 369, A Rashin Malwadi Ahmednagar Mh 414403 In</span>
        <span>✉️ info@saykarinfratech.com</span>
      </div>
    <nav className="site">
      <div className="container nav-inner">
        <div className="brand">
          <img src="/logo.svg" alt="Logo" />
          <span>Company</span>
        </div>
        <div className="navlinks">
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
  )
}
