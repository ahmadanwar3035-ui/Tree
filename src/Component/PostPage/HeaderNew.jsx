import React from "react";
import imgscrol from "../../images/header.png";
import imgscro2 from "../../images/header2.png";
import imgscro3 from "../../images/header3.png";
import filterbel from "../../images/Filter - Copy.png";

function HeaderNew() {
  return (
    <div className="top-header d-flex justify-content-between">
      <div className="avatar-pill">
        <div className="avatar avatar-front">
          <img src={imgscrol} />
        </div>
        <div className="avatar avatar-front">
          <img src={imgscro2} />
        </div>
        <div className="avatar avatar-front">
          {" "}
          <img src={imgscro3} />
        </div>
        <span className="avatar-count">+162</span>
      </div>
      <div>
        <img src={filterbel} className="filter-img" />
      </div>
    </div>
  );
}

export default HeaderNew;
