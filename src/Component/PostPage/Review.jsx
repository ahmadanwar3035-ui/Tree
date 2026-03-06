import React from "react";
import close from "../../images/close.png";
import face from "../../images/face.png";
import face2 from "../../images/leaf12.png";
import face3 from "../../images/messange2.png";
import face4 from "../../images/share.png";
function Review({handleShowComment}) {
  return (
    <>
      <div className="conatiner-review">
        <div className="review-main">
          <h1 className="comment-inner">491 comments</h1>
          <img onClick={handleShowComment} className="review-img" src={close} />
        </div>
          <div id="new">
        <div className="inner-main-avator1">
          <div>
            <img src={face} className="img-avator-sty" />
          </div>
          <div>
            <h1 className="loearm-text">@leonserra</h1>
          </div>
        </div>
        <div>
            <p className="product-inner">This product is perfect for those who need an scallable way to produce high-quality sounds using a complete library of instruments.  </p>
        </div>
        <div className="flex-replay">
          <div>
            <h1 className="replay-inner">Reply</h1>
          </div>
             <div>
            <div className="replay-inner2">
             <span className="replay-img">  <img    src ={face2}/>238</span>
              <span  className="replay-img"> <img    src ={face3}/>112</span>
            </div>
       </div>
        </div>
         <div className="inner-main-avator2">
          <div>
            <img src={face} className="img-avator-sty" />
          </div>
          <div>
            <h1 className="loearm-text">@leonserra</h1>
          </div>
        </div>
          <div>
            <p className="product-inner">This product is perfect for those who need an scallable way to produce high-quality sounds using a complete library of instruments.  </p>
        </div>
         <div className="reply-comment">
          <div>
            <h1 className="replay-inner">Reply</h1>
          </div>
          <div>
            <span className="replay-img">  <img    src ={face2}/>238</span>
          </div>
         </div>
         <div className="inner-main-avator1">
          <div>
            <img src={face} className="img-avator-sty" />
          </div>
          <div>
            <h1 className="loearm-text">@leonserra</h1>
          </div>
        </div>
        <div>
            <p className="product-inner">This product is perfect for those who need an scallable way to produce high-quality sounds using a complete library of instruments.  </p>
        </div>
        <div className="flex-replay">
          <div>
            <h1 className="replay-inner">Reply</h1>
          </div>
             <div>
            <div className="replay-inner2">
             <span className="replay-img">  <img    src ={face2}/>238</span>
              <span  className="replay-img"> <img    src ={face3}/>112</span>
            </div>
       </div>
        </div>
                <div className="inner-main-avator1">
          <div>
            <img src={face} className="img-avator-sty" />
          </div>
          <div>
            <h1 className="loearm-text">@leonserra</h1>x
          </div>
        </div>
        <div>
            <p className="product-inner">This product is perfect for those who need an scallable way to produce high-quality sounds using a complete library of instruments.  </p>
        </div>
        <div className="flex-replay">
          <div>
            <h1 className="replay-inner">Reply</h1>
          </div>
             <div>
            <div className="replay-inner2">
             <span className="replay-img">  <img    src ={face2}/>238</span>
              <span  className="replay-img"> <img    src ={face3}/>112</span>
            </div>
       </div>
        </div>
                <div className="inner-main-avator1">
          <div>
            <img src={face} className="img-avator-sty" />
          </div>
          <div>
            <h1 className="loearm-text">@leonserra</h1>
          </div>
        </div>
        <div>
            <p className="product-inner">This product is perfect for those who need an scallable way to produce high-quality sounds using a complete library of instruments.  </p>
        </div>
        <div className="flex-replay">
          <div>
            <h1 className="replay-inner">Reply</h1>
          </div>
             <div>
            <div className="replay-inner2">
             <span className="replay-img">  <img    src ={face2}/>238</span>
              <span  className="replay-img"> <img    src ={face3}/>112</span>
            </div>
       </div>
        </div>
          <div className="inner-main-avator2">
          <div>
            <img src={face} className="img-avator-sty" />
          </div>
          <div>
            <h1 className="loearm-text">@leonserra</h1>
          </div>
        </div>
        <div>
            <p className="product-inner">This product is perfect for those who need an scallable way to produce high-quality sounds using a complete library of instruments.  </p>
        </div>
         <div className="reply-comment">
          <div>     
            <h1 className="replay-inner">Reply</h1>
          </div>
          <div>
            <span className="replay-img">  <img    src ={face2}/>238</span>
          </div>
         </div>

           <div className="inner-main-avator1">
          <div>
            <img src={face} className="img-avator-sty" />
          </div>
          <div>
            <h1 className="loearm-text">@leonserra</h1>
          </div>
        </div>
        <div>
            <p className="product-inner">This product is perfect for those who need an scallable way to produce high-quality sounds using a complete library of instruments.  </p>
        </div>
          <div className="flex-replay">
          <div>
            <h1 className="replay-inner">Reply</h1>
          </div>
             <div>
            <div className="replay-inner2">
             <span className="replay-img">  <img    src ={face2}/>238</span>
              <span  className="replay-img"> <img    src ={face3}/>112</span>
            </div>
       </div>
        </div>

        </div>
       <div class="comment-box">
  <input type="text" placeholder="Leave your comment" />
  <button class="send-btn">
    ➤
  </button>
  
</div>
      </div>
    </>
  );
}

export default Review;
