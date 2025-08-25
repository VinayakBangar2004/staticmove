import React from 'react'

export default function About(){
  return (
    <div className="container section">
      <h2>About Us</h2>
      <p className="section-lead">
        Replace this with your official company description. Outline your track record in excavator rentals and infrastructure projects, your safety culture, and your uptime/service commitments.
      </p>
      <div className="split">
        <div className="card">
          <div className="body">
            <div className="kicker">Why Choose Us</div>
            <h3>Expertise & Reliability</h3>
            <p>Skilled operators, well-maintained fleet, and project-first mindset.</p>
          </div>
        </div>
        <div className="card">
          <div className="body">
            <div className="kicker">Coverage</div>
            <h3>Regional Operations</h3>
            <p>Support for construction, mining and infrastructure works.</p>
          </div>
        </div>
      </div>
    </div>
  )
}
