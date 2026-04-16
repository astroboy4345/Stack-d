import React, { useRef } from 'react'
import './Carousel.css'
import Card from '../Card/Card'

const Carousel = () => {
  const boxRef = useRef(null)

  const nextBtn = () => {
    let width = boxRef.current.clientWidth
    boxRef.current.scrollLeft += width
  }

  const prevBtn = () => {
    let width = boxRef.current.clientWidth
    boxRef.current.scrollLeft -= width
  }

  return (
    <div className="main-carousel">
        <h3>Category of Books You may want : </h3>
    <div className="carousel-container">
      <div className="prev-btn" onClick={prevBtn}><p>&lt;</p></div>
      <div className="carousel" ref={boxRef}>
        <Card name="Engineering" img_name="eng" />
        <Card name="Medical" img_name="med" />
        <Card name="Management" img_name="man" />
        <Card name="Law" img_name="law" />
        <Card name="Commerce" img_name="com" />
        <Card name="Arts" img_name="arts" />
        <Card name="Geography" img_name="geo" />
        <Card name="History" img_name="his" />
        <Card name="Fashion" img_name="fashion" />
        <Card name="Science" img_name="science" />
        <Card name="Defence" img_name="def"/>
      </div>
       <div className="next-btn" onClick={nextBtn}><p>&gt;</p></div>
    </div>
    </div>
  )
}

export default Carousel
