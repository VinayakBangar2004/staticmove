import React from 'react'
import ServiceCard from '../components/ServiceCard.jsx'
import { services } from '../data/services.js'

export default function Services(){
  return (
    <div className="container section">
      <h2>Our Services</h2>
      <p className="section-lead">Top-notch work with quick turnaround and safety-first execution.</p>
      <div className="grid grid-3">
        {services.map(s => (
          <ServiceCard key={s.slug} img={s.img} title={s.title} desc={s.desc} to={`/services/${s.slug}`} />
        ))}
      </div>
    </div>
  )
}
