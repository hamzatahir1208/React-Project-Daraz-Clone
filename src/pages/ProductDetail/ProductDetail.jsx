import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getProductById } from '../../services/productService';
import ProductGallery from '../../components/ProductDetail/ProductGallery/ProductGallery';
import DeliveryInfo from '../../components/ProductDetail/DeliveryInfo/DeliveryInfo';
import SellerInfo from '../../components/ProductDetail/SellerInfo/SellerInfo';
import QnaSection from '../../components/ProductDetail/QnaSection/QnaSection';
import '../Product/Product.css';

export default function ProductDetail() {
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
      <div className="container text-center py-5" style={{ minHeight: '60vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
        <div className="spinner-border text-warning" role="status" style={{ width: '3rem', height: '3rem' }}>
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-3 text-muted">Loading product details...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container text-center py-5" style={{ minHeight: '60vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
        <h2 className="display-6 fw-bold text-danger mb-3">Product Not Found</h2>
        <p className="text-muted">The product with ID <strong>"{id}"</strong> could not be found.</p>
        <Link to="/" className="btn btn-warning mt-3 px-4 py-2 text-white fw-bold">Back to Home</Link>
      </div>
    );
  }

  return (
    <>
      <div className="cat-menu-dropdown px-6">
        <div className="dropdown-item">
          <div className="dropdown-headding ">
            <span className='nav-item'>
              Categories
            </span>
          </div>
          <div className="dropdown-menu">

          </div>
        </div>
      </div>
      <div className="product-detail-container">
        <div className="px-6">
          {/* Breadcrumb */}
          <nav aria-label="breadcrumb" className="mb-3">
            <ol className="breadcrumb style-none" style={{ fontSize: '13px' }}>
              <li className="breadcrumb-item">
                <Link to="/" className="text-decoration-none text-secondary">Home</Link>
              </li>
              <li className="breadcrumb-item active text-truncate" style={{ maxWidth: '400px' }} aria-current="page">
                {product.title}
              </li>
            </ol>
          </nav>

          <div className="product-detail-card">
            <div className="row g-4">
              {/* Product Image Column */}
              <div className="col-auto">
                <ProductGallery product={product} />
              </div>

              {/* Product Info Column */}
              <div className="col">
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
                    Location: <span className="fw-medium text-dark">{product.location || 'Pakistan'}</span>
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
                  <button type="button" className="btn btn-buy-now">Buy Now</button>
                  <button type="button" className="btn btn-add-cart">Add to Cart</button>
                </div>

                <div className="product-description-box">
                  <h3 className="product-description-title">Product Details</h3>
                  <p className="product-description-text">{product.description}</p>
                </div>
              </div>

              {/* Delivery & Seller Column */}
              <div className="col-auto">
                <DeliveryInfo delivery={product.delivery} />
                <SellerInfo seller={product.seller} />
              </div>
            </div>
          </div>

          {/* Questions & Answers Section */}
          <QnaSection product={product} />
        </div>
      </div>
    </>
  );
}
