import React from 'react'
export default function MachineCard({img,title,desc}){
  return (
    <div className="card">
      <img src={img} alt={title} />
      <div className="body">
        <div className="kicker">Equipment</div>
        <h3>{title}</h3>
        <p className="small" style={{color:'#556'}}>{desc}</p>
      </div>
    </div>
  )
}
