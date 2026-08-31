import { useState, useEffect } from 'react';
import { getFlashSaleProducts } from '../../services/productService';
import ProductCard from '../ProductCard/ProductCard';
import './FlashSale.css';

export default function FlashSale() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    getFlashSaleProducts().then((data) => {
      setProducts(data);
    });
  }, []);

  return (
    <section id={"flash-sale"} className="flash-sale-section">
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
                <ProductCard product={product} variant="flash-sale" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
