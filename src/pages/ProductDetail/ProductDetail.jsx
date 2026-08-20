import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getProductById } from '../../services/productService';
import ProductGallery from '../../components/ProductDetail/ProductGallery/ProductGallery';
import DeliveryInfo from '../../components/ProductDetail/DeliveryInfo/DeliveryInfo';
import SellerInfo from '../../components/ProductDetail/SellerInfo/SellerInfo';
import QnaSection from '../../components/ProductDetail/QnaSection/QnaSection';
import Dropdown from '../../components/Dropdown/Dropdown';
import Details from '../../components/ProductDetail/Details/Details';
import Reviews from '../../components/ProductDetail/Reviews/Reviews';
import './Product.css';

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [selectedSku, setSelectedSku] = useState(0);


  const increaseQuantity = () => {
    setQuantity((prev) => Math.min(prev + 1, 10));
  };

  const decreaseQuantity = () => {
    setQuantity((prev) => Math.max(prev - 1, 1));
  };

  const handleInputChange = (e) => {
    const value = e.target.value;
    if (value === "") {
      setQuantity("");
      return;
    }
    const number = Number(value);
    if (!isNaN(number)) {
      setQuantity(Math.min(Math.max(number, 1), 10));
    }
  };

  const handleInputBlur = () => {
    if (quantity === "" || quantity < 1) {
      setQuantity(1);
    }
  };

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
    <div className="wrapper">
      <div className="cat-menu-dropdown px-6 sticky">
        <Dropdown/>
      </div>
      <div className="px-6 breadcrumb-wrapper">
        <nav aria-label="breadcrumb" className="breadcrumb-body">
          <ol className="breadcrumb style-none">
            <li className="breadcrumb-item">
              <Link to="/" className="text-decoration-none text-secondary">Health & Beauty</Link>
            </li>
            <li className="breadcrumb-item active text-truncate" aria-current="page">
              {product.title}
            </li>
          </ol>
        </nav>
      </div>
      <div className="product-detail-container">
        <div className="px-6">
          <div className="product-detail-card">
            <div className="row g-0">
              <div className="col-auto">
                <ProductGallery product={product} />
              </div>

              <div className="col product-info">

                <h1 className="product-info-title">{product.title}</h1>

                <div className="product-meta-row d-flex justify-content-between gap-3">

                  <div className='my-auto'>
                    <span className="product-rating-stars">
                      <img src="/icons/star.png" alt="" className="star" />
                      <img src="/icons/star.png" alt="" className="star" />
                      <img src="/icons/star.png" alt="" className="star" />
                      <img src="/icons/star.png" alt="" className="star" />
                      <img src="/icons/star.png" alt="" className="star" />
                    </span>
                    <span>Ratings 5950</span>
                    <span className='ms-1 text-muted'>|</span>
                    <span className="ms-1"> 304 Answered Questions</span>
                  </div>

                  <div>
                    <div className="meta-icons">
                      <span className='i-left'><i class="bi bi-share-fill"></i></span>
                      <span><i class="bi bi-heart"></i></span>
                    </div>
                  </div>
                </div>
                <div className='product-meta-brand d-flex justify-content-start gap-1'>
                  <p className='text-dull'> Brand: </p>
                  <span className="ms-1">{product.brand || 'No Brand'}</span>
                  <span className='ms-1 text-muted'>|</span>
                  <span className="ms-1"> More Products from</span>
                  <span className="ms-1">{product.brand || 'No Brand'}</span>

                </div>

                <div className="product-price-section">
                  <div className="product-current-price">Rs. {product.discountPrice}</div>
                  <div className="product-original-price-wrap">
                    <span className="product-original-price">Rs. {product.price}</span>
                    <span className="product-discount-tag">{product.discountPercent}</span>
                  </div>
                </div>

                <div className="product-sku">
                  <h6 className="sku-title">Sku</h6>

                  <div className='sku-hug'>
                    {product.variations.map((option, index) => {
                      const isSelected = selectedSku === index;

                      return (
                        <div className="sku-option-group" key={index}>
                          <div className="sku-option-header">
                            <span className="sku-option-name">
                              {/* {option.name} */}
                            </span>
                          </div>
                          <div className="sku-options">
                            <button
                              type="button"
                              className={`sku-option ${isSelected ? "sku-option-selected" : ""
                                }`}
                              onClick={() => setSelectedSku(index)}
                            >
                              <img
                                src={option.image}
                                alt={option.name}
                                className="sku-option-image"
                              />

                              {isSelected && (
                                <span className="sku-selected-check"></span>
                              )}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="product-quantity">
                  <h6 className="quantity-title">Quantity</h6>

                  <div className="quantity-selector">
                    <button type="button" className="quantity-btn quantity-decrease"
                      onClick={decreaseQuantity} disabled={quantity <= 1}  >
                      −
                    </button>

                    <input type="number" className="quantity-input" value={quantity}
                      min="1" max="10" onChange={handleInputChange} onBlur={handleInputBlur}
                    />

                    <button type="button" className="quantity-btn quantity-increase"
                      onClick={increaseQuantity} disabled={quantity >= 10}
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="add-buy-button">
                  <button type="button" className="btn btn-add-buy">Buy Now</button>
                  <button type="button" className="btn btn-add-cart">Add to Cart</button>
                </div>
              </div>

              <div className="col-auto">
                <DeliveryInfo delivery={product.delivery} />
                <SellerInfo seller={product.seller} />
              </div>
            </div>
          </div>

          <Details product ={product}/>
          <Reviews product={product} />
          <QnaSection product={product} />
        </div>
      </div>
    </div>

  );
}