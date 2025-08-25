import React from 'react'
import { useParams } from 'react-router-dom'
import { services } from '../data/services.js'

export default function ServiceDetails(){
  const { slug } = useParams()
  const svc = services.find(s => s.slug === slug) || services[0]
  return (
    <div className="container section">
      <div className="split">
        <img src={svc.img} alt={svc.title} style={{borderRadius:16, boxShadow:'var(--shadow)'}}/>
        <div>
          <div className="kicker">Service</div>
          <h2>{svc.title}</h2>
          <p className="section-lead">{svc.desc}</p>
          <ul>
            <li>Experienced operators</li>
            <li>Flexible rental plans</li>
            <li>Preventive maintenance & quick support</li>
          </ul>
          <a className="btn" href="/contact-us">Contact Us</a>
        </div>
      </div>
    </div>
  )
}
