import React from 'react';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const details = product[product.category]; 

  return (
    <div className="card">


      <div className="image-wrapper">
        <img
          src={
            details?.image?.[0]?.startsWith("http")
              ? details.image[0] 
              : `http://localhost:3000${details?.image?.[0]}` 
          }
          alt="product"
        />
      </div>

     
      <div className="card-body">
        <h3 className="title">{product.title}</h3>

        <p className="price">₹ {details?.price}</p>

        <p className="condition">
          {details?.condition?.toUpperCase()}
        </p>

        <p className="location">
          {product.collegeCity}, {product.collegeState}
        </p>
      </div>

    </div>
  );
};

export default ProductCard;