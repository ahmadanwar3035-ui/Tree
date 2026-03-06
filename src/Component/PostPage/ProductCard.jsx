import React from "react";

const ProductCard = ({ product }) => {
  const { image, icon, title, desc, authorImg, author, price } = product;

  return (
    <div className="product">   
      <img src={image} alt={title} />

      <div className="info">
        <h3 className="header-off">
          {icon && <img className="author2" src={icon} alt="icon" />}
          {title}
        </h3>

        <p className="para-perfect">{desc}</p>

        <span className="author">
          <img className="author2" src={authorImg} alt="author" />
          {author}
        </span>
      </div>

      <div className="price">{price}</div>
    </div>
  );    
};

export default ProductCard;
