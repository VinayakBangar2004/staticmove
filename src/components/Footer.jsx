import React from 'react'
import { NavLink } from 'react-router-dom'

export default function Footer(){
  return (
    <footer className="site">
      <div className="container footer-inner">
        <div className="footer-columns">
          <div>
            <img src="/logo.svg" alt="Logo" style={{height:30}}/>
            <p className="small" style={{maxWidth:420}}>
              Replace this text with your official company overview.
            </p>
            <div className="badge-list">
              <span className="tag">Earthmovers</span>
              <span className="tag">Mining</span>
              <span className="tag">Infrastructure</span>
            </div>
          </div>
          <div>
            <h4>Company</h4>
            <ul className="clean small">
              <li><NavLink to="/about-us">About</NavLink></li>
              <li><NavLink to="/our-services">Services</NavLink></li>
              <li><NavLink to="/machineries-equipments">Machineries</NavLink></li>
              <li><NavLink to="/contact-us">Contact</NavLink></li>
            </ul>
          </div>
          <div>
            <h4>Resources</h4>
            <ul className="clean small">
              <li><NavLink to="/latest-updates">Latest Updates</NavLink></li>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms</a></li>
            </ul>
          </div>
          <div>
            <h4>Contact</h4>
            <ul className="clean small">
              <li>Address line 1</li>
              <li>City, State, PIN</li>
              <li>+91 00000 00000</li>
              <li><a href="mailto:info@example.com">info@example.com</a></li>
            </ul>
          </div>
        </div>
        <div className="small" style={{marginTop:16}}>© <span>{new Date().getFullYear()}</span> Company. All rights reserved.</div>
      </div>
    </footer>
  )
}
