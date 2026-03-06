import React, { useState } from "react";
import Avator from "../Component/PostPage/avator";
import lens1 from "../images/lens.png";
import { products } from "../data/marketplace";
import ProductCard from "../Component/PostPage/ProductCard";
import Hover from "../Component/PostPage/Hover";

function Marketplace() {
  const [search, setSearch] = useState("");
  const [isOpen, setIsOpen] = useState(false);


  const [filteredProducts, setFilteredProducts] = useState(products);

  const applyFilters = ({ min, max }) => {
    const result = products.filter((item) => {
      if (min && item.price < Number(min)) return false;
      if (max && item.price > Number(max)) return false;
      return true;
    });

    setFilteredProducts(result);
  };

  const filteredBySearch = filteredProducts.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  const newArr = filteredBySearch.slice(0, 4);

  return (
    <>
      <Avator />
      <div className="marketplace-wrapper custom-container">
        <h2 className="title">Marketplace</h2>

        <div className="top-bar">
          <div className="search-box">
            <input
              type="text"
              placeholder="Search for products"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <span className="icon">
              <img src={lens1} alt="search" />
            </span>
          </div>

          <button className="filter-btn" onClick={() => setIsOpen(true)}>
            Filter
          </button>

          <div className="sort-box">
            <select>
              <option>Low to high</option>
              <option>High to low</option>
            </select>
          </div>
        </div>

        <div className="product-list">
          {newArr.length > 0 ? (
            newArr.map((item, index) => (
              <ProductCard key={index} product={item} />
            ))
          ) : (
            <p style={{ marginTop: "20px" }}>No product found</p>
          )}
        </div>
      </div>

      {isOpen && <Hover setIsOpen={setIsOpen} onApply={applyFilters} />}
    </>
  );
}

export default Marketplace;
