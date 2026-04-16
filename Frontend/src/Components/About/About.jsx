import React from 'react'
import img1 from '../../assets/video-calling.png'
import img2 from '../../assets/listening.png'
import img3 from '../../assets/laptop.png'
import './About.css'

const About = () => {
  return (
    <>
      <div className="About">
        <div className="about-main-line">
          <h1 className="gradient-text">Stack’d – A Campus Marketplace for Students</h1>
        </div>
        <div className="about-para">
          <p>Are you a college student who finds yourself surrounded by stuff that just keeps piling up every semester? It starts with a stack of used textbooks from last term, then comes the extra set of notes you don’t need anymore, maybe an old calculator, a pair of headphones you’ve replaced, or even hostel essentials that are sitting unused in your cupboard. Over time, these items keep collecting dust — valuable things that someone else on campus could actually use.</p>
          <p>On the other hand, you might often find yourself hunting for affordable books, second-hand gadgets, or basic student supplies but end up paying way too much in stores or online. Sounds familiar? That’s exactly why Stack’d was created.</p>
          <p>Stack’d is a campus-first marketplace made exclusively for students. It’s a simple, safe, and student-friendly platform where you can buy and sell almost anything within your college community. Whether it’s books and stationery, electronics, cycles, dorm essentials, or even that extra guitar you don’t play anymore — you can find it all on Stack’d.</p>
        </div>
        <div className="catchy-line">
          <h2>“No more wasting, no more overpaying — just Stack it, sell it, or grab it on Stack’d!”</h2>
        </div>
      </div>
      <div className="ws">
        <p>Why</p>
        <p className="st">Stack'd</p>
        <p>?</p>
      </div>
      <div className="why-stack">
           <div className="img1"><img src={img1} alt="" /></div>     
            <img src={img3} className='img3' alt="" />   
        <div className="seller">
          <p id="fs">For Sellers:</p>
          <ul>
            <li><p>Turn your unused items into extra cash instead of letting them gather dust.</p></li>
            <li><p>Get the right value for your stuff by selling directly to students who actually need it.</p></li>
            <li><p>Free up space in your room and lighten your load every semester.</p></li>
          </ul>
        </div>
        <img src={img2} className='img2' alt="" />
        <div className="buyer">
          <p id="fb">For Buyers:</p>
          <ul>
            <li><p>Save money by buying what you need at pocket-friendly student prices.</p></li>
            <li><p>Get authentic items directly from fellow students — no middlemen, no inflated costs.</p></li>
            <li><p>Find everything in one place — from books and gadgets to daily essentials.</p></li>
          </ul>
        </div>
      </div>
    </>
  )
}

export default About
