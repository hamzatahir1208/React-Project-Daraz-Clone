import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '../../components/Navbar/Navbar';
import Footer from '../../components/Footer/Footer';
import { getProductById } from '../../services/productService';
import './Product.css';

export default function Product() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    getProductById(id).then((data) => {
      setProduct(data);
      setLoading(false);
    });
  }, [id]);

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="product-detail-container text-center py-5">
          <div className="spinner-border text-warning" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  if (!product) {
    return (
      <>
        <Navbar />
        <div className="product-detail-container text-center py-5">
          <h2>Product Not Found</h2>
          <p>The product you are looking for does not exist.</p>
          <Link to="/" className="btn btn-warning mt-3">Back to Home</Link>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="product-detail-container">
        <div className="container ">
          {/* Breadcrumb */}
          <nav aria-label="breadcrumb" className="mb-3">
            <ol className="breadcrumb style-none" style={{ fontSize: '13px' }}>
              <li className="breadcrumb-item"><Link to="/" className="text-decoration-none text-secondary">Home</Link></li>
              <li className="breadcrumb-item active text-truncate" style={{ maxWidth: '400px' }} aria-current="page">{product.title}</li>
            </ol>
          </nav>

          <div className="product-detail-card">
            <div className="row">
              {/* Product Image Column */}
              <div className="col-md-5 d-flex justify-content-center">
                <div className="product-main-image-wrap">
                  <img src={product.image} alt={product.title} className="product-main-image" />
                </div>
              </div>

              {/* Product Info Column */}
              <div className="col-md-7">
                <h1 className="product-info-title">{product.title}</h1>
                
                <div className="product-meta-row d-flex align-items-center flex-wrap gap-3">
                  <div>
                    <span className="product-rating-stars">★★★★★</span>
                    <span>{product.rating} Rating</span>
                    <span className="ms-1 text-muted">({product.ratingCount} Ratings)</span>
                  </div>
                  <div>|</div>
                  <div>
                    Brand: <span className="product-meta-link">{product.brand || 'No Brand'}</span>
                  </div>
                  <div>|</div>
                  <div>
                    Ships from: <span className="fw-medium text-dark">{product.location || 'Pakistan'}</span>
                  </div>
                </div>

                <div className="product-price-section">
                  <div className="product-current-price">Rs. {product.discountPrice}</div>
                  <div className="product-original-price-wrap">
                    <span className="product-original-price">Rs. {product.price}</span>
                    <span className="product-discount-tag">{product.discountPercent}</span>
                  </div>
                </div>

                <div className="d-flex align-items-center my-4">
                  <button className="btn btn-buy-now">Buy Now</button>
                  <button className="btn btn-add-cart">Add to Cart</button>
                </div>

                <div className="product-description-box">
                  <h3 className="product-description-title">Product Details</h3>
                  <p className="product-description-text">{product.description}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
