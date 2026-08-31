import { useState, useEffect } from 'react';
import { usePageMeta } from "../../hooks/usePageMeta";
import { useParams, Link } from 'react-router-dom';
import { getProductById } from '../../services/productService';
import { getCategoryPath } from '../../services/categoryService';
import { ProductGallery, DeliveryInfo, SellerInfo, QnaSection, Details, Reviews } from '../../components/ProductDetail';
import { CONTENT, CATEGORIES_PAGE_ROUTE } from '../../constants';
import { shareIcon, heartIcon } from '../../assets/icons/index';
import './Product.css';


const PRODUCT_QUANTITY = {
  MIN: 1,
  MAX: 10,
  STEP: 1,
};

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loadedProductId, setLoadedProductId] = useState(null);
  const [quantity, setQuantity] = useState(PRODUCT_QUANTITY.MIN);
  const [selectedVariants, setSelectedVariants] = useState({});
  const [selectedAddress, setSelectedAddress] = useState('');
  const [categoryPath, setCategoryPath] = useState([]);
  const loading = loadedProductId !== id;
  usePageMeta(
    `${product?.title} | Daraz.pk`,
    "/images/product-fav-icon.png"
  );

  const currentMaxQuantity = product ? (() => {
    if (product.variantGroups && product.variantGroups.length > 0) {
      let minStock = Infinity;
      product.variantGroups.forEach(group => {
        const selectedIndex = selectedVariants[group.id] ?? 0;
        const option = group.options[selectedIndex];
        if (option && option.stock !== undefined) {
          minStock = Math.min(minStock, option.stock);
        }
      });
      if (minStock !== Infinity) return minStock;
    }
    return product.stock ?? PRODUCT_QUANTITY.MAX;
  })() : PRODUCT_QUANTITY.MAX;

  const increaseQuantity = () => {
    setQuantity((prev) => Math.min(prev + PRODUCT_QUANTITY.STEP, currentMaxQuantity));
  };

  const decreaseQuantity = () => {
    setQuantity((prev) => Math.max(prev - PRODUCT_QUANTITY.STEP, PRODUCT_QUANTITY.MIN));
  };

  const handleInputChange = (e) => {
    const value = e.target.value;
    if (value === "") {
      setQuantity("");
      return;
    }
    const number = Number(value);
    if (!isNaN(number)) {
      setQuantity(Math.min(Math.max(number, PRODUCT_QUANTITY.MIN), currentMaxQuantity));
    }
  };

  const handleInputBlur = () => {
    if (quantity === "" || quantity < PRODUCT_QUANTITY.MIN) {
      setQuantity(PRODUCT_QUANTITY.MIN);
    }
  };

  const handleVariantSelect = (groupId, index) => () => {
    setSelectedVariants(prev => ({ ...prev, [groupId]: index }));
  };

  useEffect(() => {
    if (quantity !== "" && quantity > currentMaxQuantity) {
      setQuantity(Math.max(PRODUCT_QUANTITY.MIN, currentMaxQuantity));
    }
  }, [currentMaxQuantity, quantity]);

  useEffect(() => {
    let isCurrent = true;

    getProductById(id).then(async (data) => {
      const resolvedCategoryPath = data
        ? await getCategoryPath(data.categoryId)
        : [];

      if (!isCurrent) return;

      setProduct(data);
      if (data?.variantGroups) {
        const initialVariants = {};
        data.variantGroups.forEach(group => {
          if (group.options && group.options.length > 0) {
            initialVariants[group.id] = 0;
          }
        });
        setSelectedVariants(initialVariants);
      }
      setCategoryPath(resolvedCategoryPath);
      setSelectedAddress(data?.delivery?.location ?? '');
      setLoadedProductId(id);
    });

    return () => {
      isCurrent = false;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="container text-center py-5 loading-card" >
        <div className="spinner-border text-daraz" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-3 text-muted">Loading product details...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container text-center py-5 loading-card" >
        <h2 className="display-6 fw-bold text-daraz mb-3">Product Not Found</h2>
        <p className="text-muted">The product with ID <strong>{id}</strong> could not be found.</p>
      </div>
    );
  }

  return (
    <div className="wrapper px-lg-0 px-3">

      <div className="px-6 breadcrumb-wrapper">
        <nav aria-label="breadcrumb" className="breadcrumb-body">
          <ol className="breadcrumb style-none">
            {categoryPath.map((category) => (
              <li className="breadcrumb-item" key={category.id}>
                <Link
                  to={`${CATEGORIES_PAGE_ROUTE}${category.slug}`}
                  className="text-decoration-none text-secondary"
                >
                  {category.name}
                </Link>
              </li>
            ))}
            <li className="breadcrumb-item active text-truncate" aria-current="page">
              {product.title}
            </li>
          </ol>
        </nav>
      </div>
      <div className="product-detail-container">
        <div className="px-6">
          <div className="product-detail-card">
            <div className="product-detail-layout">
              <div className="pdl-gallery">
                <ProductGallery product={product} />
              </div>

              <div className="pdl-info product-info">

                <h1 className="product-info-title">{product.title}</h1>

                <div className="product-meta-row d-flex">

                  <span className="product-rating-stars d-flex">
                    {Array.from({ length: Math.round(product.rating) }).map((_, i) => (
                      <img key={`star-${i + 1}`} src="/icons/star.png" alt="" className="star" />
                    ))}
                    <span className='ms-2 star-rating'>Ratings {product.rating}</span>
                  </span>
                  <span className='ms-1 text-muted'>|</span>
                  <span className="ms-1 star-rating"> 304 Answered Questions</span>

                  <div className="meta-icons">
                    <span className='i-left'>
                      <img className='share-icon' src={shareIcon} alt="share" />
                    </span>
                    <span>
                      <img className='heart-icon' src={heartIcon} alt="like" />
                    </span>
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
                  <div className="product-current-price">{CONTENT.CURRENCY} {product.discountPrice}</div>
                  <div className="product-original-price-wrap">
                    <span className="product-original-price">{CONTENT.CURRENCY} {product.price}</span>
                    <span className="product-discount-tag">{product.discountPercent}%</span>
                  </div>
                </div>

                {product.variantGroups && product.variantGroups.map((group) => {
                  const selectedIdx = selectedVariants[group.id] ?? 0;
                  const selectedOption = group.options[selectedIdx];

                  return (
                    <div className="product-variant-row" key={group.id}>
                      <h6 className="variant-title">{group.label}</h6>

                      <div className="variant-content">
                        <div className="variant-selected-name">
                          {selectedOption?.name}
                        </div>

                        <div className="variant-options">
                          {group.options.map((option, index) => {
                            const isSelected = selectedIdx === index;

                            return (
                              <button
                                key={option.id}
                                type="button"
                                className={`variant-option ${isSelected ? "variant-option-selected" : ""}`}
                                onClick={handleVariantSelect(group.id, index)}
                              >
                                {group.type === 'image' && option.image ? (
                                  <img
                                    src={option.image}
                                    alt={option.name}
                                    className="variant-option-image"
                                  />
                                ) : (
                                  <span className="variant-option-text">{option.name}</span>
                                )}

                                {isSelected && (
                                  <span className="variant-selected-check"></span>
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  );
                })}

                <div className="product-quantity">
                  <h6 className="quantity-title">Quantity</h6>

                  <div className="quantity-selector">
                    <button type="button" className="quantity-btn quantity-decrease"
                      onClick={decreaseQuantity} disabled={quantity <= PRODUCT_QUANTITY.MIN}  >
                      −
                    </button>

                    <input type="number" className="quantity-input" value={quantity}
                      min={PRODUCT_QUANTITY.MIN} max={currentMaxQuantity} onChange={handleInputChange} onBlur={handleInputBlur}
                    />

                    <button type="button" className="quantity-btn quantity-increase"
                      onClick={increaseQuantity} disabled={quantity >= currentMaxQuantity}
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

              <div className="pdl-delivery">
                <DeliveryInfo
                  delivery={product.delivery}
                  selectedAddress={selectedAddress}
                  onSelectAddress={setSelectedAddress}
                />
                <SellerInfo seller={product.seller} product={product} />
              </div>
            </div>
          </div>

          <Details product={product} />
          <Reviews product={product} />
          <QnaSection product={product} />
        </div>
      </div>
    </div>

  );
}
