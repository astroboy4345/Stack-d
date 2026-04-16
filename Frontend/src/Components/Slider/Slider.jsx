import React from 'react'
import './Slider.css'
import sell from '../../assets/sell.jpg'
import buy from '../../assets/buy.jpg'
import { useNavigate } from 'react-router-dom'



const Slider = () => {

 const navigate = useNavigate();

 const handleSellClick = () =>{
    navigate('/sell');
 }

 const handleBuyClickNav = ()=>{
    navigate('/products');
   // setActive("sell");
  }

  return (
    <div className='slider'>
        <div className="header-content">
            <h2>Buy and Sell Used Books & Essentials on Campus For Real Cash!</h2>
            <h3>At Stack'd, students can easily buy second-hand books, notes, gadgets, and more from fellow classmates at the best prices.</h3>
        </div>
        <div className="buy-sell-comp">
          <div className="buy-main-comp" onClick={handleBuyClickNav}>
               <img src={buy} alt="buy" />
              <div className="buy-component">Buy Some Stuffs</div>
          </div>
          <div className="or-component">
            O/R
          </div>
          <div className="sell-main-comp" onClick={handleSellClick}>
            <img src={sell} alt="sell" />
            <div className="sell-component">Sell Some Stuffs</div>
          </div>
       </div>
    </div>
  )
}

export default Slider
