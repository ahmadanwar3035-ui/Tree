import React, { useState } from "react";
import textcard1 from "../../images/solids.png";
import textcard2 from "../../images/video.png";
import textcard3 from "../../images/textalign.png";
import textcard4 from "../../images/Volume 01.png";
import textcard5 from "../../images/volume2.png";

export default function Hover({ setIsOpen, onApply }) {
  const [min, setMin] = useState("");
  const [max, setMax] = useState("");

  const applyHandler = () => {
    onApply({ min, max });   
    setIsOpen(false);
  };

  const clearHandler = () => {
    setMin("");
    setMax("");
    onApply({ min: "", max: "" });
  };

  return (
    <div className="modal-wrapper">
      <div className="filter-modal">
        <div className="header">
          <h3>Filter by</h3>
          <button className="clear-btn" onClick={clearHandler}>
            Clear
          </button>
        </div>

        <div className="section">
          <div className="section-label">Price range</div>
          <div className="price-range">
            <input
              type="number"
              className="price-input"
              placeholder="Min"
              value={min}
              onChange={(e) => setMin(e.target.value)}
            />
            <input
              type="number"
              className="price-input"
              placeholder="Max"
              value={max}
              onChange={(e) => setMax(e.target.value)}
            />
          </div>
        </div>

        <div className="section">
          <div className="section-label">Format</div>
          <div className="format-icons">
            <button className="icon-btn"><img src={textcard1} /></button>
            <button className="icon-btn active"><img src={textcard2} /></button>
            <button className="icon-btn"><img src={textcard3} /></button>
            <button className="icon-btn"><img src={textcard4} /></button>
            <button className="icon-btn active"><img src={textcard5} /></button>
          </div>
        </div>

        <div className="footer">
          <button className="cancel-btn" onClick={() => setIsOpen(false)}>
            Cancel
          </button>
          <button className="apply-btn" onClick={applyHandler}>
            Apply filters
          </button>
        </div>
      </div>
    </div>
  );
}
