import { Link } from 'react-router-dom';
import { PRODUCT_PAGE_ROUTE, CONTENT } from '../../constants';

export default function ProductCard({ product, variant }) {
  const isFlashSale = variant === 'flash-sale';
  const prefix = isFlashSale ? 'flash-sale' : 'just-for-you';

  return (
    <Link to={`${PRODUCT_PAGE_ROUTE}${product.id}`} className={`${prefix}-card d-block text-decoration-none`}>
      <div className={`${prefix}-image-wrap`}>
        <img src={product.image} alt={product.title} className={`${prefix}-image`} />
      </div>
      <div className={`${prefix}-content`}>
        <p className={`${prefix}-product-title`}>{product.title}</p>
        
        {isFlashSale ? (
          <>
            <div className={`${prefix}-price-box d-flex align-items-baseline`}>
              <span className={`${prefix}-currency`}>{CONTENT.CURRENCY}</span>
              <span className={`${prefix}-price-value`}>{product.discountPrice}</span>
            </div>
            <div className={`${prefix}-original-price-box d-flex align-items-center`}>
              <span className={`${prefix}-original-price`}>
                <span>{CONTENT.CURRENCY}</span>
                <span>{product.price}</span>
              </span>
              <span className={`${prefix}-discount`}>{product.discountPercent}%</span>
            </div>
          </>
        ) : (
          <>
            <div className={`${prefix}-price-box d-flex align-items-baseline`}>
              <span className={`${prefix}-currency`}>{CONTENT.CURRENCY}</span>
              <span className={`${prefix}-price-value`}>{product.discountPrice}</span>
              <span className={`${prefix}-discount`}>{product.discountPercent}%</span>
            </div>

            <div className={`${prefix}-rating-box d-flex align-items-center justify-content-between`}>
              <div className="d-flex">
                <span className={`${prefix}-stars`}>
                  {Array.from({ length: Math.ceil(product.rating || 0) }).map((_, i) => (
                    <img key={`star-${i + 1}`} src="/icons/star.png" alt="" className="star" />
                  ))}
                </span>
                <span className={`${prefix}-reviews`}>({product.ratingCount || 0})</span>
              </div>
            </div>
          </>
        )}
      </div>
    </Link>
  );
}
