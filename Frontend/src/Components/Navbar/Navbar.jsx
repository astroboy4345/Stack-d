import React, { useState } from "react";
import "./Navbar.css";
import logo from "../../assets/logo.png";
import { Link, useNavigate } from "react-router-dom";

const Navbar = ({act,setAct}) => {
  const [active, setActive] = useState("");
  const actbutton = () =>{
      setActive("about");
      setAct(!act);
  }

  const navigate = useNavigate();

  const handleSellClickNav = ()=>{
    navigate('/sell');
    setActive("sell");
  }
  return (
    <div className="navbar-main">
      <div className="logo-image" onClick={()=>{setActive("")}}>
        <img src={logo} alt="logo" />
      </div>

      <div className="nav-contents">
        <div
          className={`resources ${active === "resources" ? "active" : ""}`}
          onClick={() => setActive("resources")}
        >
          Resources
        </div>
        <p
          className={`${active === "sell" ? "active" : ""}`}
          onClick={handleSellClickNav}
        >
          Sell
        </p>
        <p
          className={`${active === "about" && act ? "active" : ""}`}
          onClick={actbutton}
        >
          About
        </p>
      </div>

      <div className="profile">
        <Link to="/login" className="profile-Link">Login</Link>
      </div>
    </div>
  );
};

export default Navbar;
