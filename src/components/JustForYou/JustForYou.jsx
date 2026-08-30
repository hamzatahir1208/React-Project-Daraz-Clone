import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getJustForYouProducts } from '../../services/productService';
import { SECTIONS, ROUTES, CONTENT } from '../../constants';
import './JustForYou.css';

export default function JustForYou() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    let isCurrent = true;
    getJustForYouProducts().then((data) => {
      if (isCurrent) {
        setProducts(data);
      }
    });
    return () => {
      isCurrent = false;
    };
  }, []);

  return (
    <section className="just-for-you-section" id={SECTIONS.JUST_FOR_YOU}>
      <div className="container p-0">
        <div className="just-for-you-header">
          <h2 className="just-for-you-title">Just For You</h2>
        </div>
        <div className="just-for-you-box">
          <div className="row gy-3 gx-3">
            {products.map((product) => (
              <div key={product.id} className="col-6 col-lg-2 col-md-4">
                <Link to={`${ROUTES.PRODUCT_PREFIX}${product.id}`} className="just-for-you-card d-block text-decoration-none">
                  <div className="just-for-you-image-wrap">
                    <img src={product.image} alt={product.title} className="just-for-you-image" />
                  </div>
                  <div className="just-for-you-content">
                    <p className="just-for-you-product-title">{product.title}</p>
                    <div className="just-for-you-price-box d-flex align-items-baseline">
                      <span className="just-for-you-currency">{CONTENT.CURRENCY}</span>
                      <span className="just-for-you-price-value">{product.discountPrice}</span>
                      <span className="just-for-you-discount">{product.discountPercent}</span>
                    </div>

                    <div className="just-for-you-rating-box d-flex align-items-center justify-content-between">
                      <div className="d-flex">
                        <span className="just-for-you-stars">
                          {Array.from({ length: Math.ceil(product.rating) }).map((_, i) => (
                            <img key={`star-${i + 1}`} src="/icons/star.png" alt="" className="star" />
                          ))}
                        </span>
                        <span className="just-for-you-reviews">({product.ratingCount})</span>
                      </div>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
          <div className="just-for-you-load-more text-center">
            <div className="just-for-you-load-more-btn">
              LOAD MORE
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
