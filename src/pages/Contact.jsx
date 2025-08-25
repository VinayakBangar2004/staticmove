import React from 'react'
import ContactForm from '../components/ContactForm.jsx'

export default function Contact(){
  return (
    <div className="container section">
      <h2>Contact Us</h2>
      <p className="section-lead">Tell us about your requirements and timeline.</p>
          {/* ✅ Contact Info Cards */}
      <div className="contact-info" style={{display:"flex", gap:"20px", justifyContent:"center", margin:"40px 0"}}>
        
        {/* Phone Card */}
        <div className="card" style={{flex:"1", textAlign:"center", padding:"20px", boxShadow:"0 4px 12px rgba(0,0,0,0.1)", borderRadius:"10px"}}>
          <div style={{background:"#0b0e1d", color:"#fff", width:"60px", height:"60px", display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto", borderRadius:"6px"}}>
            📞
          </div>
          <h3>Phone Number</h3>
          <p>+91 97660 36666</p>
          <p>+91 99701 17111</p>
        </div>

        {/* Email Card */}
        <div className="card" style={{flex:"1", textAlign:"center", padding:"20px", boxShadow:"0 4px 12px rgba(0,0,0,0.1)", borderRadius:"10px"}}>
          <div style={{background:"#0b0e1d", color:"#fff", width:"60px", height:"60px", display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto", borderRadius:"6px"}}>
            ✉️
          </div>
          <h3>Email Address</h3>
          <p>info@saykarinfratech.com</p>
        </div>

        {/* Address Card */}
        <div className="card" style={{flex:"1", textAlign:"center", padding:"20px", boxShadow:"0 4px 12px rgba(0,0,0,0.1)", borderRadius:"10px"}}>
          <div style={{background:"#0b0e1d", color:"#fff", width:"60px", height:"60px", display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto", borderRadius:"6px"}}>
            📍
          </div>
          <h3>Address</h3>
          <p>369, A Rashin Malwadi<br/>Ahmednagar Mh 414403 In</p>
        </div>
      </div>
      <ContactForm />
      <div style={{marginTop:16}} className="small">
        Tip: replace the form handler with your API endpoint or a service like Formspree.
      </div>
    </div>
  )
}
