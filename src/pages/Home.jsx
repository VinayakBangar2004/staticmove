import React from 'react'
import ServiceCard from '../components/ServiceCard.jsx'
import Gallery from '../components/Gallery.jsx'
import ContactForm from '../components/ContactForm.jsx'
import { services } from '../data/services.js'
import { gallery } from '../data/gallery.js'


export default function Home(){
  return (

    <div className="container">
       <video autoPlay muted loop playsInline className="background-video">
        <source src="/background.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      <div className="content">
        <h1>Welcome to Saykar Infratech</h1>
        <p>Building your dreams with strength and trust</p>
        <p>Fortified by precision, powered by reliability — Saykar Infratech is your steadfast partner in transforming aspirations into enduring reality.</p>
      </div>
  
      <section className="section">
        <h2>Our Services</h2>
        <p className="section-lead">High-quality services for construction and infrastructure projects.</p>
        <div className="grid grid-3">
          {services.map(s => (
            <ServiceCard key={s.slug} img={s.img} title={s.title} desc={s.desc} to={`/services/${s.slug}`} />
          ))}
        </div>
      </section>
      <section className="section">
        <h2>Project Gallery</h2>
        <Gallery items={gallery} />
      </section>
      <section className="section" id="quote">
        <h2>Request a Quote</h2>
        <ContactForm />
      </section>
    </div>
  )
}
