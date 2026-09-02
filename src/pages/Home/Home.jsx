import { useState, useEffect } from 'react';
import { usePageMeta } from "../../hooks/usePageMeta";
import { Swiper, FlashSale, Categories, JustForYou, NavToTop } from '../../components';
import { EXTERNAL_URLS, SWIPER_AUTOPLAY_CONFIG, SWIPER_NAVIGATION_CONFIG, SWIPER_PAGINATION_CONFIG, HOME_PAGE_META, DOWNLOAD_MODULE } from '../../constants';
import heroLogo from '../../assets/images/hero-logo.jpg';
import starIcon from '../../assets/images/star.png';
import {getSlidesData} from '../../services/homeService'
import './Home.css';
import '../../components/Swiper/heroSwiper.css';

function Home() {

  const [swiperSlides, setSwiperSlides] = useState([]);

  useEffect(() => {
    getSlidesData().then((data) => {
      setSwiperSlides(data);
    });
  }, []);

  usePageMeta(
    HOME_PAGE_META.TITLE,
    HOME_PAGE_META.FAVICON
  );

  return (
    <section id={"content"} className="home-main-section px-lg-0 px-3">
      <div className="home-page">
        <div className='view'>
          <div className="scrollview px-lg-3 p-0">
            <div className="home-content">
              <div className="hero-section px-lg-5 p-0">
                <div className="hero-container">
                  <div className="hero-row">
                    <Swiper
                      slides={swiperSlides}
                      autoplay={SWIPER_AUTOPLAY_CONFIG}
                      loop={true}
                      navigation={SWIPER_NAVIGATION_CONFIG}
                      pagination={SWIPER_PAGINATION_CONFIG}
                      wrapperClassName="hero-swiper-wrap"
                      prevButtonClassName="swiper-button-prev"
                      nextButtonClassName="swiper-button-next"
                      renderSlide={(slide, index) => (
                        <img
                          src={slide}
                          alt={`slide-${index}`}
                          loading="lazy"
                        />
                      )}
                    />

                    <div className="pc-download-module">
                      {/* Header */}
                      <div className="module-header">
                        <div className="logo">
                          <img src={heroLogo} alt="Daraz App Logo" />
                        </div>
                        <span className="title two-line-clamp">{DOWNLOAD_MODULE.TITLE}</span>
                      </div>

                      {/* Content */}
                      <div className="module-content">
                        <div className="score">
                          <img
                            src={starIcon}
                            alt="star"
                            className='score-img'
                          />
                          <span className="rated-txt">{DOWNLOAD_MODULE.RATING_TEXT}</span>
                        </div>
                        <div className="enjoy-tips-wrap">
                          <span className="enjoy-tips two-line-clamp">{DOWNLOAD_MODULE.TIPS}</span>
                        </div>
                        <div className="free-voucher-icons">
                          <div className="icon-item">
                            <div className="badge g-0">
                              <img
                                src={EXTERNAL_URLS.FREE_SHIPPING_BADGE}
                                alt="Free Shipping"
                              />
                            </div>
                            <span className="txt two-line-clamp">{DOWNLOAD_MODULE.FREE_SHIPPING}</span>
                          </div>
                          <div className="icon-item">
                            <div className="badge">
                              <img
                                src={EXTERNAL_URLS.EXCLUSIVE_VOUCHERS_BADGE}
                                alt="Exclusive Vouchers"
                              />
                            </div>
                            <span className="txt two-line-clamp">{DOWNLOAD_MODULE.EXCLUSIVE_VOUCHERS}</span>
                          </div>
                        </div>
                      </div>

                      <div className="module-qr">
                        <div className="qr-content">
                          <div className="qr-code-image">
                            <img
                              src={EXTERNAL_URLS.HERO_QR_CODE}
                              alt="QR Code"
                            />
                          </div>
                          <div className="download-btn">
                            <a
                              href={EXTERNAL_URLS.APP_STORE_DOWNLOAD}
                              className="btn btn-1"
                              aria-label="App Store"
                            ></a>
                            <a
                              href={EXTERNAL_URLS.GOOGLE_PLAY_DOWNLOAD}
                              className="btn btn-2"
                              aria-label="Google Play"
                            ></a>
                          </div>
                        </div>
                        <span className="download-tips two-line-clamp">{DOWNLOAD_MODULE.TIPS_BOTTOM}</span>
                      </div>
                    </div>


                  </div>
                </div>
                {/* Mobile / Tablet */}
                <div className="mobile-download-module">

                  {/* Header: logo + title + rating */}
                  <div className="dl-header">
                    <div className="dl-header-info">
                      <img src={heroLogo} alt="Daraz App Logo" className="mobile-app-logo" />
                      <div className="dl-title-group">
                        <span className="title fw-semibold">{DOWNLOAD_MODULE.TITLE}</span>
                        <span className="subtitle">{DOWNLOAD_MODULE.SUBTITLE}</span>
                      </div>
                    </div>

                    <div className="dl-rating">
                      <i className="bi bi-star-fill"></i>
                      <span className="rated-txt">{DOWNLOAD_MODULE.RATING_SCORE}</span>
                    </div>
                  </div>

                  {/* Feature chips */}
                  <div className="dl-features">
                    <div className="dl-chip">
                      <img
                        src={EXTERNAL_URLS.FREE_SHIPPING_BADGE}
                        alt="Free Shipping"
                        className="mobile-feature-icon"
                      />
                      <span className="txt">{DOWNLOAD_MODULE.FREE_SHIPPING}</span>
                    </div>

                    <div className="dl-chip">
                      <img
                        src={EXTERNAL_URLS.EXCLUSIVE_VOUCHERS_BADGE}
                        alt="Exclusive Vouchers"
                        className="mobile-feature-icon"
                      />
                      <span className="txt">{DOWNLOAD_MODULE.EXCLUSIVE_VOUCHERS}</span>
                    </div>
                  </div>

                  {/* Scan + Download */}
                  <div className="dl-scan">
                    <div className="dl-qr-wrap">
                      <img
                        src={EXTERNAL_URLS.HERO_QR_CODE}
                        alt="QR Code"
                        className="mobile-qr"
                      />
                      <span className="dl-qr-label">Scan to<br />download</span>
                    </div>

                    <div className="dl-divider"></div>

                    <div className="dl-buttons">
                      <a
                        href={EXTERNAL_URLS.APP_STORE_DOWNLOAD}
                        className="btn btn-1"
                        aria-label="Download on App Store"
                      ></a>

                      <a
                        href={EXTERNAL_URLS.GOOGLE_PLAY_DOWNLOAD}
                        className="btn btn-2"
                        aria-label="Get it on Google Play"
                      ></a>
                    </div>
                  </div>

                </div>
              </div>
              <FlashSale />
              <Categories />
              <JustForYou />
            </div>
          </div>
        </div>
      </div >
      <NavToTop />
    </section >
  );
}

export default Home;