import React from 'react'
import Avator from "../Component/PostPage/avator";
import tick from "../images/tick.png";
import tick2 from "../images/carman.png";
import { useNavigate } from "react-router-dom";
function Success() {
   const navigate = useNavigate();

  const handleRedirect = (path) => {
    navigate(path);
  }
  return (
    <>
     <Avator />
    <div className='custom-container'>
      <img className='tick-order' src={tick}/>
      <img className='tick-order' src={tick2}/>
      <p className='para-download'>
        Your digital product is ready to
        <span className='span-downoad'>  download</span>
      </p>
    </div>

     <div className="btn-container custom-container3">
          <button
            className="btnn  btn-back"
            onClick={() => handleRedirect("/order")}
          >
            Back
          </button>
          <button className="btnn btn-continue">
            Download now
          </button>
        </div>
     
    </>
  )
}

export default Success
