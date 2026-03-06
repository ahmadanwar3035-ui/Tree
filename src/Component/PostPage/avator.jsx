import React from "react";
import pls from "../../images/plus.svg";
import logvect from "../../images/logo-vector.png";
import len from "../../images/lens.png";
import bel from "../../images/bell.png";
import belL2 from "../../images/menu_tree 1.png";
import log from "../../images/logo.png";
import { useNavigate } from "react-router-dom";

// import circle from "../../images/circle.png";


function Avator() {
  const navigate = useNavigate()

  const handleRedirect = (path) =>{
  
    navigate(path)
  }
  return (
    <>
 <div className="tree-menu-rap">
             <div onClick={()=> handleRedirect('/land')}>
               <img  className="logo-cursore" src={log} />
             </div>
             <div className="tre-rapper">
               <ul className="raper-baner">
                 <li onClick={()=>handleRedirect('/payment')}>
                   <img className="logo-cursore" src={pls} />
                 </li> 
                 <li   onClick={()=>handleRedirect('/postpage')} className="cursor-pointer"> 
                   <img className="logo-cursore" src={logvect} />
                       
                 </li>
                 <li>
                   <img onClick={()=>handleRedirect('/mark')}  className="logo-cursore" src={len} />
                 </li>
                 <li>
                   <img className="logo-cursore" src={bel} />
                 </li>
                 <li onClick={()=>handleRedirect('/rating')} >
                   <img className="logo-cursore" src={belL2} />
                 </li>
               </ul> 
             </div>
           </div>
    </>
    
  );
}

export default Avator;
