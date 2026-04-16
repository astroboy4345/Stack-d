import React, { useRef, useEffect, useState } from 'react'
import Slider from '../Slider/Slider'
import './Home.css'
import Carousel from '../Carousel/Carousel'
import About from '../About/About'
import Navbar from '../Navbar/Navbar'
import Footer from '../Footer/Footer'

const Home = () => {
  const aboutRef = useRef(null)
  const [act, setAct] = useState(false) 

  useEffect(() => {
    if (act) {
      aboutRef.current?.scrollIntoView({ behavior: 'smooth' })
      setAct(false) 
    }
  }, [act])

  return (
    <div className='Home'>
      <Navbar act={act} setAct={setAct} />
      <Slider />
      <Carousel />
      <div ref={aboutRef}>
       <About />
       <Footer/>
      </div>
    </div>
  )
}

export default Home
