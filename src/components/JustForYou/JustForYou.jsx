import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getAllProducts } from '../../services/productService';
import './JustForYou.css';

export default function JustForYou() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    getAllProducts().then((data) => {
      // Show products for Just For You section (filtering non-flash sale or showing all)
      const jfyProducts = data.filter((item) => !item.isFlashSale);
      setProducts(jfyProducts.length ? jfyProducts : data);
    });
  }, []);

  return (
    <section className="just-for-you-section" id="justForYou">
      <div className="container p-0">
        <div className="just-for-you-header">
          <h2 className="just-for-you-title">Just For You</h2>
        </div>
        <div className="just-for-you-box">
          <div className="row g-0 just-for-you-wrap">
            {products.map((product) => (
              <div key={product.id} className="col-6 col-lg-2 col-md-4 card-hover ">
                <Link to={`/product/${product.id}`} className="just-for-you-card d-block text-decoration-none">
                  <div className="just-for-you-image-wrap">
                    <img src={product.image} alt={product.title} className="just-for-you-image" />
                  </div>
                  <div className="just-for-you-content">
                    <p className="just-for-you-product-title">{product.title}</p>
                    <div className="just-for-you-price-box d-flex align-items-baseline">
                      <span className="just-for-you-currency">Rs.</span>
                      <span className="just-for-you-price-value">{product.discountPrice}</span>
                      <span className="just-for-you-discount">{product.discountPercent}</span>
                    </div>
                    {/* <div className="just-for-you-original-price-box d-flex align-items-center mb-1">
                      <span className="just-for-you-original-price">Rs.{product.price}</span>
                      
                    </div> */}
                    <div className="just-for-you-rating-box d-flex align-items-center justify-content-between">
                      <div className="d-flex align-items-center">
                        <span className="just-for-you-stars">★★★★★</span>
                        <span className="just-for-you-reviews">({product.ratingCount})</span>
                      </div>
                      {/* <span className="just-for-you-location">{product.location}</span> */}
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
          <div className="just-for-you-load-more text-center py-4">
            <button type="button" className="just-for-you-load-more-btn">
              LOAD MORE
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
