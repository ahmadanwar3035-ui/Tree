import React from "react";

import volume1 from "../../images/volume.png";
import volume2 from "../../images/volume2.png";
import volume3 from "../../images/volume3.png";
import volume4 from "../../images/leaf12.png";
import volume5 from "../../images/coment.png";
import volume6 from "../../images/eye.png";
import volume7 from "../../images/gift.png";
import Review from "./Review";
// import { ToastContainer, toast } from 'react-toastify';
function Comments({handleShowComment}) {
  return (
    <>
    
      {/* <div className="main-comment">
    
    </div> */}
      <div className="inner-trap">
        <div className="inner-wrap1">
    {/* <Review/> */}
       
          <div>
            <img src={volume1} /> 
          </div>
          <div>
            <img src={volume2} />
          </div>
          <div>
            <img  src={volume3} />
          </div>
        </div>
 
        <div className="inner-wrap">
          <div>
            <img src={volume4} />
            <span className="span-stn">238</span>
          </div>
          <div  onClick={handleShowComment}> 
            <img src={volume5} />
            <span className="span-stn"> 113 </span>
       
          </div>
            <img src={volume6} />
            <span className="span-stn">2.5K</span>
          <div>
          </div>
          <div>
            <img src={volume7} />
           
          </div>



          
        </div>
      </div>
    </>
  );
}

export default Comments;
