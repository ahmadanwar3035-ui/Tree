import React, { useState } from "react";
import straight1 from "../../images/straight.png";
import straight5 from "../../images/arrow-top.png";
import { Rating } from "react-simple-star-rating";

// import {
//   FaGrinHearts,
//   FaHeart,
//   FaKissWinkHeart,
//   FaSadTear,
// } from "react-icons/fa";
// import { GiChewedHeart } from "react-icons/gi";
// import { FaFaceSadCry } from "react-icons/fa6";

// const icons = [
// <FaGrinHearts size={20} />,
// <FaKissWinkHeart size={20} />,
// <GiChewedHeart size={20} />,
// <FaSadTear size={20} />,
// <FaFaceSadCry size={20} />,
// ];
const ReplyComment = ({ review, setReviews }) => {
  console.log(review);
  const { id, image, username, rating, comment, replies = [] } = review;
  const [showReply, setShowReply] = useState(false);

  const [reply, setReply] = useState("");
  const openReply = () => {
    setShowReply(true);
  };

  const closeReply = () => {
    setShowReply(false);
  };

  const handleChange = (e) => {
    setReply(e.target.value);
  };

  const handleSend = () => {
    if (!reply.trim()) return;

    setReviews((prevReviews) =>
      prevReviews.map((item) =>
        item.id === review.id
          ? {
              ...item,
              replies: [...item.replies, reply],
            }
          : item
      )
    );
    setReply("");
    setShowReply(false);
  };

  return (
    <>
      <div className="banner-inner custom-container">
        <div className="inner-main-avator9 d-flex justify-content-between">
          <div className="inner-main-avator10">
            <div>
              <img src={image} className="img-avator-sty" />
            </div>
            <div>
              <h1 className="loearm-text">{username}</h1>
            </div>
          </div>

          <div className="rating">
            <Rating
              size="23px"
              readonly
              inactiveColor="#c2bcbcff"
              initialValue={rating}
              // customIcons={icons.map((FaFaceSadCry) => ({ FaFaceSadCry}))}
              activeColor="red"
            />
            {/* <img className="rating-star" src={ArrowRectangle3} /> */}
          </div>
        </div>
      </div>

      <div className="banner-inner custom-container">
        <p type="text" className="profile-para">
          {comment}
        </p>

        <h1 className="progile-scalalble" onClick={openReply}>
          Reply
        </h1>
        {replies.length > 0 && (
          <div className="replies">
            {replies.map((rep, index) => (
              <div key={`${id}-reply-${index}`} className="reply-text">
                {rep}
              </div>
            ))}
          </div>
        )}
        {showReply && (
          <div className="reply-box">
            <button className="close-btn" onClick={closeReply}>
              ✕
            </button>

            <input
              placeholder="Reply"
              type="text"
              className="reply-input"
              onChange={handleChange}
            />

            <button className="send-btn" onClick={handleSend}>
              <img src={straight5} />
            </button>
          </div>
        )}
      </div>

      <div className="banner-inner custom-container">
        <img className="straight" src={straight1} />
      </div>
      
    </>
  );
};

export default ReplyComment;

