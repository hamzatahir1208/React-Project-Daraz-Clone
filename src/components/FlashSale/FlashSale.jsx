import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getFlashSaleProducts } from '../../services/productService';
import { SECTIONS, ROUTES, CONTENT } from '../../constants';
import './FlashSale.css';

export default function FlashSale() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    let isCurrent = true;
    getFlashSaleProducts().then((data) => {
      if (isCurrent) {
        setProducts(data);
      }
    });
    return () => {
      isCurrent = false;
    };
  }, []);

  return (
    <section id={SECTIONS.FLASH_SALE} className="flash-sale-section">
      <div className="container p-0">
        <div className="flash-sale-header">
          <h2 className="flash-sale-title">Flash Sale</h2>
        </div>
        <div className="flash-sale-box">
          <div className="flash-sale-sub-header d-flex justify-content-between">
            <div className="d-flex align-items-center">
              <span className="flash-sale-status-text">On Sale Now</span>
            </div>
            <a href="#shop-more" className="flash-sale-shop-all-btn">
              SHOP ALL PRODUCTS
            </a>
          </div>
          <div className="row gy-0 gx-2">
            {products.map((product) => (
              <div key={product.id} className="col-lg-2 col-md-4 col-6">
                <Link to={`${ROUTES.PRODUCT_PREFIX}${product.id}`} className="flash-sale-card d-block text-decoration-none">
                  <div className="flash-sale-image-wrap">
                    <img src={product.image} alt={product.title} className="flash-sale-image" />
                  </div>
                  <div className="flash-sale-content">
                    <p className="flash-sale-product-title">{product.title}</p>
                    <div className="flash-sale-price-box d-flex align-items-baseline">
                      <span className="flash-sale-currency">{CONTENT.CURRENCY}</span>
                      <span className="flash-sale-price-value">{product.discountPrice}</span>
                    </div>
                    <div className="flash-sale-original-price-box d-flex align-items-center">
                      <span className="flash-sale-original-price">
                        <span>{CONTENT.CURRENCY}</span>
                        <span>{product.price}</span>
                      </span>
                      <span className="flash-sale-discount">{product.discountPercent}</span>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
