import React, { useState } from "react";
import prof from "../images/profile.png";
import leaftree from "../images/leaf.png";
import img2 from "../images/new.png";
import img3 from "../images/approve.png";
import img4 from "../images/playlist.png";
import img5 from "../images/print.png";
import img6 from "../images/sketch.png";
import img7 from "../images/review.png";
import img8 from "../images/review2.png";
import img9 from "../images/review3.png";
import img12 from "../images/fish.png";
import arrowShare from "../images/arrow-share.png";
import massage from "../images/massage.png";
import tree from "../images/tree.png";
// import log from "../images/logo.png";
// import pls from "../images/plus.svg";
// import logvect from "../images/logo-vector.png";
// import len from "../images/lens.png";
// import bel from "../images/bell.png";
// import belL2 from "../images/menu_tree 1.png";
// import { useNavigate } from "react-router-dom";
import Avator from "../Component/PostPage/avator";

const TABS = [
  "All",
  "Listing",
  "Image",
  "Video",
  "Audio",
  "Carousels",
  "Projects",
];

const items = [
  { id: 1, type: "Listing", title: "Just Bricks of world", img: img7 },
  { id: 2, type: "Listing", title: "Carousel mix", img: img7 },
  { id: 3, type: "Image", title: "Extra Artwork", img: img12 },
  { id: 4, type: "Video", title: "Nature Study", img: img12 },
  { id: 5, type: "Audio", title: "Audio Clip 1", img: img9 },
  { id: 6, type: "Audio", title: "Audio Clip 2", img: img8 },
  { id: 7, type: "Carousels", title: "The fireworks", img: img8 },
  { id: 8, type: "Carousels", title: "Behind the Scenes", img: img7 },
  { id: 9, type: "Projects", title: "Project — Bricks", img: img9 },
];


export default function Landing() {
  const [activeTab, setActiveTab] = useState("All");
  

  const visibleItems =
    activeTab === "All"
      ? items
      : items.filter((item) => item.type === activeTab);

  return (
    <>
      <section className="hero-banner">
        <div className="banner-inner custom-container">
          <Avator />
          <div className="row align-items-center">
            <div className="col-lg-6">
              <div className="banner-content">
                <div className="user-info d-flex align-items-center">
                  <img className="img-tree" src={prof} alt="profile" />
                  <div className="main-serra ms-3">
                    <h1 className="f-24 mb-0">Leon Serra</h1>
                    <p className="text-type2 mb-0 f-14">@leonserra</p>
                  </div>
                </div>
                <div className="review-list my-3">
                  <ul className="d-flex justify-content-between text-clr f-16">
                    <li>3.2k followers</li>
                    <li>412 following</li>
                    <li>
                      <img src={leaftree} alt="leaf" /> 3256
                    </li>
                  </ul>
                </div>
                <p className="text-clr f-16 f-md">
                  AD / Concept & Game Dev PFG Former Principal riotgames Cover
                  art @marvel @dcofficial
                </p>
                <a href="#" className="f-14 f-md text-green">
                  tree.art/justpizza
                </a>
                <div className="follow-wrap">
                  <ul className="soical-icon-wrap d-flex">
                    <li>
                      <span className="follow-box">Follow</span>
                    </li>
                    <li>
                      <a href="#" className="soical-icon">
                        <img src={arrowShare} alt="share" />
                      </a>
                    </li>
                    <li>
                      <a href="#" className="soical-icon">
                        <img src={massage} alt="message" />
                      </a>
                    </li>
                    <li>
                      <a href="#" className="soical-icon">
                        <img src={tree} alt="tree" />
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <h1 className="f-24 mb-3 text-green-sene">Scenes</h1>
              <div className=" list-tree d-flex justify-content-between">
                {[
                  { img: img2, title: "News" },
                  { img: img3, title: "Apparel" },
                  { img: img4, title: "Playlists" },
                  { img: img5, title: "Prints" },
                  { img: img6, title: "Sketches" },
                ].map((scene, idx) => (
                  <div className="user-itme text-center" key={idx}>
                    <img
                      src={scene.img}
                      className="mini-img mb-2"
                      alt={scene.title}
                    />
                    <h1 className="f-12 f-md">{scene.title}</h1>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
        </div>
      </section>
      <section className="tabs-wrap custom-container">
        <ul className="soical-icon-wrap bg-dark-tabs width-fit d-flex gap-3 text-green-sene f-16 mb-0">
          {TABS.map((tab) => (
            <li
              key={tab}
              className={`social-menu-list social-menu pointer ${
                activeTab === tab ? "active" : ""
              }`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </li>
          ))}
        </ul>
      </section>
      <section className="custom-container mt-4">
        <div className="row"> 
          
          {visibleItems.length === 0 ? (
            <div className="col-12">
              <p className="text-clr">No items for "{activeTab}"</p>
            </div>
          ) : (
            visibleItems.map((item) => (
              <div className="col-lg-4 mb-4" key={item.id}>
                <div className="banner-content">
                  <img src={item.img} className="review-img1" alt={item.title} />
                  <h3 className="firwork">{item.title}</h3>
                  <p className="project">{item.type}</p>
                </div>
              </div>
            ))
          )}
        </div>
      </section>
    
    </>
  );
}
