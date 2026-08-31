import { useState, useEffect } from 'react';
import { usePageMeta } from "../../hooks/usePageMeta";
import { HeroSwiper, FlashSale, Categories, JustForYou, NavToTop } from '../../components';
import { SECTIONS, EXTERNAL_URLS } from '../../constants';
import heroLogo from '../../assets/images/hero-logo.jpg';
import starIcon from '../../assets/images/star.png';
import {getSlidesData} from '../../services/homeService'
import './Home.css';

function Home() {

  const [swiperSlides, setSwiperSlides] = useState([]);

  useEffect(() => {
    getSlidesData().then((data) => {
      setSwiperSlides(data);
    });
  }, []);

  usePageMeta(
    "Online Shopping in Pakistan: Fashion, Electronics & Groceries - Daraz.pk",
    "/images/home-fav-icon.ico"
  );

  return (
    <section id={SECTIONS.CONTENT} className="home-main-section px-lg-0 px-3">
      <div className="home-page">
        <div className='view'>
          <div className="scrollview">
            <div className="home-content">
              <div className="hero-section">
                <div className="hero-container">
                  <div className="hero-row">
                    <HeroSwiper 
                      slideData={swiperSlides}
                    />

                    <div className="pc-download-module">
                      {/* Header */}
                      <div className="module-header">
                        <div className="logo">
                          <img src={heroLogo} alt="Daraz App Logo" />
                        </div>
                        <span className="title two-line-clamp">TRY DARAZ APP</span>
                      </div>

                      {/* Content */}
                      <div className="module-content">
                        <div className="score">
                          <img
                            src={starIcon}
                            alt="star"
                            className='score-img'
                          />
                          <span className="rated-txt">4.8 Rated</span>
                        </div>
                        <div className="enjoy-tips-wrap">
                          <span className="enjoy-tips two-line-clamp">Download the App now</span>
                        </div>
                        <div className="free-voucher-icons">
                          <div className="icon-item">
                            <div className="badge g-0">
                              <img
                                src={EXTERNAL_URLS.FREE_SHIPPING_BADGE}
                                alt="Free Shipping"
                              />
                            </div>
                            <span className="txt two-line-clamp">Free Shipping</span>
                          </div>
                          <div className="icon-item">
                            <div className="badge">
                              <img
                                src={EXTERNAL_URLS.EXCLUSIVE_VOUCHERS_BADGE}
                                alt="Exclusive Vouchers"
                              />
                            </div>
                            <span className="txt two-line-clamp">Exclusive Vouchers</span>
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
                        <span className="download-tips two-line-clamp">Download the App Now!</span>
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
                        <span className="title fw-semibold">TRY DARAZ APP</span>
                        <span className="subtitle">Best shopping experience</span>
                      </div>
                    </div>

                    <div className="dl-rating">
                      <i className="bi bi-star-fill"></i>
                      <span className="rated-txt">4.8</span>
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
                      <span className="txt">Free Shipping</span>
                    </div>

                    <div className="dl-chip">
                      <img
                        src={EXTERNAL_URLS.EXCLUSIVE_VOUCHERS_BADGE}
                        alt="Exclusive Vouchers"
                        className="mobile-feature-icon"
                      />
                      <span className="txt">Exclusive Vouchers</span>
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