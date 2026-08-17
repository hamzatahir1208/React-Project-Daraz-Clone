import React from 'react';
import HeroSwiper from '../../components/Swiper/HeroSwiper';
import FlashSale from '../../components/FlashSale/FlashSale';
import Categories from '../../components/Categories/Categories';
import JustForYou from '../../components/JustForYou/JustForYou';
import '../../assets/css/heroSection.css';
import heroLogo from '../../assets/images/hero-logo.jpg';
import starIcon from '../../assets/images/star.png';
import './Home.css';

function Home() {
  return (
    <section id="content" className="home-main-section">
      <div className="mui-zebra-page">
        <div className='view'>
          <div id="recyclerview" className="rax-scrollview rax-scrollview-vertical">
            <div className="rax-scrollview-webcontainer home-content">
              {/* Hero Section Container  */}
              <div className="hero-section">
                <div className="container p-0">
                  <div className="d-flex flex-row align-items-center">
                    {/* Left Banner Swiper */}
                    <HeroSwiper />

                    {/* Right Download Module */}
                    <div className="pc-download-module">
                      {/* Part 1: Header */}
                      <div className="module-header">
                        <div className="logo">
                          <img src={heroLogo} alt="Daraz App Logo" />
                        </div>
                        <span className="title two-line-clamp">TRY DARAZ APP</span>
                      </div>

                      {/* Content */}
                      <div className="module-content">
                        <div className="score">
                          {/* <div className="star"> */}
                            <img
                              src={starIcon}
                              alt="star"
                              className='score-img'
                            />
                          {/* </div> */}
                          <span className="rated-txt">4.8 Rated</span>
                        </div>
                        <div className="enjoy-tips-wrap">
                          <span className="enjoy-tips two-line-clamp">Download the App now</span>
                        </div>
                        <div className="free-voucher-icons">
                          <div className="icon-item">
                            <div className="badge g-0">
                              <img
                                src="https://img.lazcdn.com/g/tps/imgextra/i2/O1CN01n3PMa828kJZVuCbPp_!!6000000007970-2-tps-72-72.png_150x150q80.png"
                                alt="Free Shipping"
                              />
                            </div>
                            <span className="txt two-line-clamp">Free Shipping</span>
                          </div>
                          <div className="icon-item">
                            <div className="badge">
                              <img
                                src="https://img.lazcdn.com/g/tps/imgextra/i3/O1CN01J03SMW1lebTE7xkaN_!!6000000004844-2-tps-72-72.png_150x150q80.png"
                                alt="Exclusive Vouchers"
                              />
                            </div>
                            <span className="txt two-line-clamp">Exclusive Vouchers</span>
                          </div>
                        </div>
                      </div>

                      {/* QR Code & Store Download Buttons */}
                      <div className="module-qr">
                        <div className="qr-content">
                          <div className="qr-code-image">
                            <img
                              src="https://img.drz.lazcdn.com/g/tps/imgextra/i2/O1CN01jHjmpl1pxcRVgFrYS_!!6000000005427-0-tps-150-150.jpg_360x360q80.jpg"
                              alt="QR Code"
                            />
                          </div>
                          <div className="download-btn">
                            <a
                              href="https://apps.apple.com/pk/app/daraz-online-shopping-app/id978058048"
                              className="btn btn-1"
                              aria-label="App Store"
                            ></a>
                            <a
                              href="https://play.google.com/store/apps/details?id=com.daraz.android"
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
              </div>
              <div className="ad-card px-6">
                <a href="#">
                  <img src="https://img.lazcdn.com/us/domino/4154c9cb-3253-41c9-95c6-cd3aa0422949_PK-1188-140.gif_2200x2200q80.gif" alt="Ad" />
                </a>
              </div>

              {/* Subsequent Homepage Modules */}
              <FlashSale />
              <Categories />
              <JustForYou />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;
