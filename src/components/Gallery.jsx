import React from 'react'

export default function Gallery({items= []}){
  return (
    <div className="gallery">
      {items.map((src,i) => <img key={i} src={src} alt={'Gallery '+(i+1)} />)}
    </div>
  )
}
