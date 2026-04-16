import React from 'react'
import './Card.css'
import category from '../../assets/category.js'

const Card = ({ name, img_name }) => {
  return (
    <div className="card">
      <img 
        src={category[img_name]} 
        alt={name} 
        className="card-image" 
      />
      <p className="card-title">{name}</p>
    </div>
  )
}

export default Card
