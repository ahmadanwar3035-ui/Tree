import React, { useState } from "react";
import Avator from "../Component/PostPage/avator";
import Arrow1 from "../images/arrow-left.png";
import Arrow2 from "../images/share solid-61 1.png";
import ArrowRectangle from "../images/Rectangle 724.png";
import ArrowRectangle3 from "../images/Group 240.png";
import progress from "../images/progress1.png";
import progres5 from "../images/progress5.png";
import prog4 from "../images/progress4.png";
import straight4 from "../images/Group 245.png";
import prog31 from "../images/progress3.png";
import prog32 from "../images/progress2.png";
import straight5 from "../images/Rectangle 724.png";
import { useNavigate } from "react-router-dom";
import { comments } from "../data/comments";
import ReplyComment from "../Component/PostPage/replyComment";

function Rating() {
  const [reviews, setReviews] = useState(comments.reviews);
  const { totalReviews, averageRating } = comments;

  const positive = reviews.filter((r) => r.rating >= 3);
  const negative = reviews.filter((r) => r.rating <= 2);

  const navigate = useNavigate();

  const [showModal, setShowModal] = useState(false);

  const [tab, setTab] = useState("all");

  return (
    <>
      <Avator />

      <section className="banner-inner custom-container">
        <div className="main-arrow-rating">
          <img
            className="arrow-side"
            src={Arrow1}
            onClick={() => navigate("/land")}
          />
          <img src={Arrow2} />
        </div>

        <div className="main-profline-icon">
          <img className="profile-img" src={ArrowRectangle} />
          <div>
            <h1 className="profile-heading">Jelly Pizza</h1>
            <p className="proile-para">@jellypizza</p>
          </div>
        </div>
      </section>

      <div className="banner-inner custom-container">
        <div className="main-section-profile">
          <div className="main-profile-edit">
            <h1 className="profile-inner-text">{averageRating}</h1>
            <div>
              <img className="rating-img" src={ArrowRectangle3} />
              <p className="rating-text">{totalReviews} reviews</p>
            </div>
          </div>

          <div className="main-progress">
            <div className="main-inner-progress">
              <h1 className="progress-text">5</h1>
              <img className="progress-inner-img" src={progress} />
            </div>
          </div>

          <div className="main-progress">
            <div className="main-inner-progress">
              <h1 className="progress-text">4</h1>
              <img src={prog32} />
            </div>
          </div>
          <div className="main-progress">
            <div className="main-inner-progress">
              <h1 className="progress-text">3</h1>
              <img src={prog31} />
            </div>
          </div>
          <div className="main-progress">
            <div className="main-inner-progress">
              <h1 className="progress-text">2</h1>
              <img src={prog4} />
            </div>
          </div>
          <div className="main-progress">
            <div className="main-inner-progress">
              <h1 className="progress-text">1</h1>
              <img src={progres5} />
            </div>
          </div>
        </div>
      </div>

      <div className="banner-inner custom-container">
        <h1 className="text-review">{totalReviews} reviews</h1>

        <ul className="nav-list">
          {["all", "positive", "negative"].map((t) => (
            <li
              key={t}
              className={`innerlist-tab ${
                tab === t ? "innerlist-tab-active" : ""
              }`}
              onClick={() => setTab(t)}
            >
              {t}
            </li>
          ))}
        </ul>
      </div>

      {(tab === "all" ? reviews : tab === "positive" ? positive : negative).map(
        (review) => (
          <ReplyComment
            key={review.id}
            review={review}
            setReviews={setReviews}
          />
        )
      )}

      <div className="banner-inner custom-container">
        <div className="footer-main">
          <h1 className="levae-text">Leave your review</h1>

          <img
            className="straight-img"
            src={straight4}
            onClick={() => setShowModal(true)}
            style={{ cursor: "pointer" }}
          />
        </div>  
      </div>

    
      {showModal && (
        <div className="modal-bg">
          <div className="review-modal">
            <div className="review-header">
              <h3 className="edit-review">Edit Review</h3>
              <span className="close-btn" onClick={() => setShowModal(false)}>
                ✕
              </span>
            </div>

            <div className="review-user">
              <div className="user-avatar">
                <img src={straight5} />
              </div>
              <div>
                <h4>Just Pizza</h4>
                <p>@justpizza</p>
              </div>
            </div>
            <label className="label-review">Your review</label>
            <div className="review-input">
              <textarea placeholder="Thank you, great service and the pizza is amazing. Hope to come back soon with my family." />
            </div>

            <button className="update-btn">Update my experience</button>
          </div>
        </div>
      )}
    </>
  );
}

export default Rating;
