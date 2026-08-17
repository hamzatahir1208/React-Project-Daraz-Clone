import { useState } from 'react'

import Navbar from '../../components/Navbar/Navbar'
import HeroSwiper from '../../components/HeroSwiper'
import '../../assets/css/heroSection.css'
import heroLogo from '../../assets/images/hero-logo.jpg'

function Home() {

  return (
    <>
      <Navbar />
      <section className=''>
        <div className="scrolling">
          <div className="home-content">
            <div className="hero-section">
              <div className="row hero g-0 px-6">
                <div className="col-lg-10 col-12">
                  <HeroSwiper />
                </div>
                <div className="col-lg-2 col-12 hero-module">
                  <div className="row g-0">
                    <div className="col-lg-12 col-md-4 d-flex flex-row allign-item-center">
                      <div className="logo">
                        <img src= {heroLogo} alt="logo"  className="w-100 object-cover" />
                      </div>
                      <span className="title two-line-clamp">TRY DARAZ APP</span>
                    </div>
                    <div className="col-lg-12 col-md-4">hi</div>
                    <div className="col-lg-12 col-md-4">hi</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Home
