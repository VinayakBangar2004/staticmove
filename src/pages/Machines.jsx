import React from 'react'
import MachineCard from '../components/MachineCard.jsx'
import { machines } from '../data/machines.js'

export default function Machines(){
  return (
    <div className="container section">
      <h2>Machineries & Equipments</h2>
      <p className="section-lead">A capable fleet to match diverse site conditions.</p>
      <div className="grid grid-3">
        {machines.map((m,i) => <MachineCard key={i} {...m} />)}
      </div>
    </div>
  )
}
