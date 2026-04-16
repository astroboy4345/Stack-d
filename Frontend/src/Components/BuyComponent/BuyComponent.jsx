import React, { useEffect, useState } from 'react';
import './BuyComponent.css';
import ProductCard from "../ProductCard/ProductCard";

const Buycomponent = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch('http://localhost:3000/api/buy/products');
        const result = await res.json();
        setData(result);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="buy-page">

      
      <div className="buy-header">
        <h2>All Products</h2>
        <span>{data.length} items</span>
      </div>

     
      <div className="product-grid">
        {loading ? (
          <p className="status">Loading...</p>
        ) : data.length === 0 ? (
          <p className="status">No products available</p>
        ) : (
          data.map((item) => (
            <ProductCard key={item._id} product={item} />
          ))
        )}
      </div>

    </div>
  );
};

export default Buycomponent;