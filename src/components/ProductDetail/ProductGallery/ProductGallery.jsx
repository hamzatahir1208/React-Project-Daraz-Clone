import React, { useState } from 'react';
import './ProductGallery.css';

export default function ProductGallery({ product }) {
  const images = (product?.images && product.images.length > 0)
    ? product.images
    : (product?.image ? [product.image] : []);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50 });
  const [sliderIndex, setSliderIndex] = useState(0);

  const maxVisibleThumbnails = 5;
  const showArrows = images.length > maxVisibleThumbnails;

  const handleMouseEnter = () => {
    setIsZoomed(true);
  };

  const handleMouseLeave = () => {
    setIsZoomed(false);
    setZoomOrigin({ x: 50, y: 50 });
  };

  const handleMouseMove = (e) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomOrigin({
      x: Math.max(0, Math.min(100, x)),
      y: Math.max(0, Math.min(100, y))
    });
  };

  const handlePrev = () => {
    setSliderIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setSliderIndex((prev) => Math.min(images.length - maxVisibleThumbnails, prev + 1));
  };

  const activeImage = images[activeIndex] || images[0];

  return (
    <div className="pdp-block__gallery">
      <div className="item-gallery" data-spm="gallery">
        {/* Main Preview Container */}
        <div className="gallery-preview-panel">
          <div
            className="gallery-preview-panel__content"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            onMouseMove={handleMouseMove}
          >
            <img
              className="pdp-mod-common-image gallery-preview-panel__image"
              src={activeImage}
              alt={product?.title || 'Product Image'}
              style={
                isZoomed
                  ? {
                      transform: 'scale(2.2)',
                      transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`
                    }
                  : {
                      transform: 'scale(1)',
                      transformOrigin: 'center center'
                    }
              }
            />
          </div>
        </div>

        {/* Thumbnail Slider */}
        <div className="next-slick next-slick-outer next-slick-horizontal item-gallery-slider">
          <div className="next-slick-inner next-slick-initialized">
            {showArrows && (
              <button
                type="button"
                className={`next-slick-arrow next-slick-prev ${sliderIndex === 0 ? 'disabled' : ''}`}
                onClick={handlePrev}
                disabled={sliderIndex === 0}
                aria-label="Previous thumbnails"
              >
                ‹
              </button>
            )}

            <div className="next-slick-list">
              <div
                className="next-slick-track"
                style={{
                  transform: `translateX(-${sliderIndex * (52 + 14)}px)`
                }}
              >
                {images.map((imgUrl, index) => (
                  <div
                    key={index}
                    className={`item-gallery__thumbnail ${
                      index === activeIndex ? 'item-gallery__thumbnail_state_active' : ''
                    }`}
                    onClick={() => setActiveIndex(index)}
                    onMouseEnter={() => setActiveIndex(index)}
                  >
                    <div className="item-gallery__image-wrapper">
                      <img
                        className="pdp-mod-common-image item-gallery__thumbnail-image"
                        src={imgUrl}
                        alt={`${product?.title || 'Product'} thumbnail ${index + 1}`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {showArrows && (
              <button
                type="button"
                className={`next-slick-arrow next-slick-next ${
                  sliderIndex >= images.length - maxVisibleThumbnails ? 'disabled' : ''
                }`}
                onClick={handleNext}
                disabled={sliderIndex >= images.length - maxVisibleThumbnails}
                aria-label="Next thumbnails"
              >
                ›
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
