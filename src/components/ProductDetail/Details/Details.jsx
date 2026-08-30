import { useId, useRef, useState } from 'react';
import './Details.css';

const SPECIFICATION_LABELS = {
  brand: 'Brand',
  sku: 'SKU',
  condition: 'Condition',
  volume: 'Volume',
};

const getSpecificationItems = (specifications = {}) => (
  Object.entries(specifications)
    .filter(([key]) => key !== 'WhatsInTheBox')
    .map(([key, value]) => ({
      label: SPECIFICATION_LABELS[key] || key,
      value,
    }))
);

const getDescriptionContent = (product, specificationItems) => {
  if (typeof product.description === 'object') {
    return product.description;
  }

  return {
    summary: product.description,
    bullets: (product.details || []).map((text) => ({ icon: '•', text })),
    specificationList: specificationItems,
    keyFeatures: (product.highlights || []).map((text) => ({ text })),
  };
};

const Details = ({ product }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const cardRef = useRef(null);
  const contentId = useId();

  if (!product) return null;

  const specificationItems = getSpecificationItems(product.specifications);
  const description = getDescriptionContent(product, specificationItems);
  const whatsInTheBox = product.whatsInTheBox
    || product.specifications?.WhatsInTheBox;

  const handleToggle = () => {
    if (isExpanded) {
      cardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    setIsExpanded((expanded) => !expanded);
  };

  return (
    <section ref={cardRef} className="product-details-card">
      <div className="pd-header">
        <h3 className="pd-title">Product details of {product.title}</h3>
      </div>

      <div
        id={contentId}
        className={`pd-collapsible ${isExpanded ? 'pd-collapsible-expanded' : ''}`}
      >
        <div className="pd-body">
          {description.summary && (
            <p className="pd-summary">{description.summary}</p>
          )}

          {description.bullets?.length > 0 && (
            <ul className="pd-feature-bullets">
              {description.bullets.map((item) => (
                <li key={item.text}>
                  <span className="pd-feature-icon" aria-hidden="true">{item.icon}</span>
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>
          )}

          {description.specificationList?.length > 0 && (
            <div className="pd-description-group">
              <h4 className="pd-description-heading">Specifications:</h4>
              <ul className="pd-description-list">
                {description.specificationList.map((item) => (
                  <li key={item.label}>
                    <strong>{item.label}:</strong> {item.value}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {description.keyFeatures?.length > 0 && (
            <div className="pd-description-group">
              <h4 className="pd-description-heading">Key Features:</h4>
              <ul className="pd-description-list pd-key-feature-list">
                {description.keyFeatures.map((item) => (
                  <li key={item.label || item.text}>
                    {item.label && <strong>{item.label}: </strong>}
                    {item.text}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="pd-divider" />

        <div className="pd-spec-section">
          <h4 className="pd-spec-title">Specifications of {product.title}</h4>

          <div className="pd-spec-grid">
            {specificationItems.map((specification) => (
              <div className="pd-spec-item" key={specification.label}>
                <span className="pd-spec-label">{specification.label}</span>
                <strong className="pd-spec-value">{specification.value}</strong>
              </div>
            ))}
          </div>

          {whatsInTheBox && (
            <div className="pd-box-row">
              <span className="pd-box-label">What&apos;s in the box</span>
              <strong className="pd-box-value">{whatsInTheBox}</strong>
            </div>
          )}
        </div>
      </div>

      <div className="pd-toggle-wrap">
        <button
          type="button"
          className="pd-toggle-button"
          aria-controls={contentId}
          aria-expanded={isExpanded}
          onClick={handleToggle}
        >
          {isExpanded ? 'VIEW LESS' : 'VIEW MORE'}
        </button>
      </div>
    </section>
  );
};

export default Details;
