import { useState, useRef, useEffect, useCallback } from 'react';
import './ProductGallery.css';

const ZOOM_FACTOR = 3;

export default function ProductGallery({ product }) {
  const images = (product?.images) ? product.images : [];

  const [activeIndex, setActiveIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [lensStyle, setLensStyle] = useState({});
  const [zoomBgStyle, setZoomBgStyle] = useState({});
  const [sliderIndex, setSliderIndex] = useState(0);

  const imgRef = useRef(null);
  const rafRef = useRef(null);

  const maxVisibleThumbnails = 5;
  const showArrows = images.length > maxVisibleThumbnails;

  const activeImage = images[activeIndex];

  const handleMouseEnter = () => {
    setIsZoomed(true);
  };

  const handleMouseLeave = () => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    setIsZoomed(false);
    setLensStyle({});
    setZoomBgStyle({});
  };

  const updateZoom = useCallback((clientX, clientY) => {
    const img = imgRef.current;
    if (!img) return;

    const rect = img.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    const lensWidth = rect.width / ZOOM_FACTOR;
    const lensHeight = rect.height / ZOOM_FACTOR;

    let lensX = x - lensWidth / 2;
    let lensY = y - lensHeight / 2;

    lensX = Math.max(0, Math.min(lensX, rect.width - lensWidth));
    lensY = Math.max(0, Math.min(lensY, rect.height - lensHeight));

    setLensStyle({
      width: `${lensWidth}px`,
      height: `${lensHeight}px`,
      left: `${lensX}px`,
      top: `${lensY}px`,
    });

    setZoomBgStyle({
      backgroundImage: `url(${activeImage})`,
      backgroundSize: `${rect.width * ZOOM_FACTOR}px ${rect.height * ZOOM_FACTOR}px`,
      backgroundPosition: `-${lensX * ZOOM_FACTOR}px -${lensY * ZOOM_FACTOR}px`,
    });
  }, [activeImage]);

  const handleMouseMove = (e) => {
    const { clientX, clientY } = e;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => updateZoom(clientX, clientY));
  };

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handlePrev = () => {
    setSliderIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setSliderIndex((prev) => Math.min(images.length - maxVisibleThumbnails, prev + 1));
  };

  return (
    <>
    <div className="pdp-block__gallery">
      <div className="item-gallery" data-spm="gallery">
        <div className="gallery-preview-panel">
          <div
            className="gallery-preview-panel__content"
            ref={imgRef}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            onMouseMove={handleMouseMove}
          >
            <img
              className="pdp-mod-common-image gallery-preview-panel__image"
              src={activeImage}
              alt={product?.title }
            />

            {isZoomed && (
              <div className="gallery-zoom-lens" style={lensStyle} />
            )}
          </div>
        </div>
        {isZoomed && (
          <div className="gallery-zoom-result" style={zoomBgStyle} />
        )}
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
                  transform: `translateX(-${sliderIndex * (66)}px)`
                }}
              >
                {images.map((imgUrl, index) => (
                  <div
                    key={imgUrl}
                    className={`item-gallery__thumbnail ${index === activeIndex ? 'item-gallery__thumbnail_state_active' : ''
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
                className={`next-slick-arrow next-slick-next ${sliderIndex >= images.length - maxVisibleThumbnails ? 'disabled' : ''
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
    </>
  );
}
