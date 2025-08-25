import React from 'react'
export default function ServiceCard({img,title,desc,to}){
  return (
    <a href={to} className="card">
      <img src={img} alt={title} />
      <div className="body">
        <div className="kicker">Service</div>
        <h3>{title}</h3>
        <p className="small" style={{color:'#556'}}>{desc}</p>
      </div>
    </a>
  )
}
