import { useState, useEffect } from 'react';
import { getJustForYouProducts } from '../../services/productService';
import ProductCard from '../ProductCard/ProductCard';
import './JustForYou.css';
import { CONTENT } from '../../constants';

export default function JustForYou() {
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const LOAD_MORE_LIMIT = CONTENT.LOAD_MORE_PRODUCT_LIMIT;

  useEffect(() => {
    getJustForYouProducts(page, LOAD_MORE_LIMIT).then((data) => {
      if (data.length < LOAD_MORE_LIMIT) {
        setHasMore(false);
      }
      setProducts((prev) => {
        // Prevent duplicates in strict mode
        const newProducts = data.filter(d => !prev.find(p => p.id === d.id));
        return [...prev, ...newProducts];
      });
    });
  }, [page]);

  const handleLoadMore = () => {
    if (hasMore) {
      setPage(prev => prev + 1);
    }
  };

  return (
    <section className="just-for-you-section" id={"justForYou"}>
      <div className="container p-0">
        <div className="just-for-you-header">
          <h2 className="just-for-you-title">Just For You</h2>
        </div>
        <div className="just-for-you-box">
          <div className="row gy-3 gx-3">
            {products.map((product) => (
              <div key={product.id} className="col-6 col-lg-2 col-md-4">
                <ProductCard product={product} variant="just-for-you" />
              </div>
            ))}
          </div>
          {hasMore && (
            <div className="just-for-you-load-more text-center">
              <button type="button" className="just-for-you-load-more-btn bg-transparent" onClick={handleLoadMore}>
                LOAD MORE
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
