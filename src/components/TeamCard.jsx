import React from 'react'
export default function TeamCard({img,name,role}){
  return (
    <div className="card">
      <img src={img} alt={name} />
      <div className="body">
        <h3>{name}</h3>
        <div className="small" style={{color:'#556'}}>{role}</div>
      </div>
    </div>
  )
}
