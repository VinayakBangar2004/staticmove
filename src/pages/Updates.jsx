import React from 'react'

const posts = [
  { title:'New Excavator Added to Fleet', date:'2025-08-01', excerpt:'We expanded our fleet with a long-boom model optimized for deep reach operations.' },
  { title:'Project Milestone Achieved', date:'2025-07-10', excerpt:'Successfully completed drainage works ahead of schedule.' },
  { title:'Kawathe yemai road', date:'2025-12-3', excerpt:'Successfully completed road work.' },

]

export default function Updates(){
  return (
    <div className="container section">
      <h2>Latest Updates</h2>
      <div className="grid">
        {posts.map((p,i) => (
          <div key={i} className="card">
            <div className="body">
              <div className="kicker">{new Date(p.date).toDateString()}</div>
              <h3>{p.title}</h3>
              <p className="small" style={{color:'#556'}}>{p.excerpt}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
