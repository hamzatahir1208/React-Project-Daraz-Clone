import React from 'react';
import { Navigation, Pagination, A11y, Autoplay } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { HERO_SWIPER_CONFIG } from '../../constants';
import '../../assets/css/heroSection.css';
import './heroSwiper.css';

export default function HeroSwiper() {
  const slides = Object.values(
    import.meta.glob(
      "../../assets/images/slider/*.{jpg,jpeg,png,webp}",
      {
        eager: true,
        import: "default"
      }
    )
  );

  return (
    <div className="hero-swiper-wrap">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        autoplay={{ delay: HERO_SWIPER_CONFIG.AUTOPLAY_DELAY, disableOnInteraction: false }}
        loop
        navigation={{
          prevEl: '.swiper-button-prev',
          nextEl: '.swiper-button-next',
        }}
        pagination={{ clickable: true }}
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={slide}>
            <img
              src={slide}
              alt={`slide-${index}`}
              loading="lazy"
            />
          </SwiperSlide>
        ))}
        <div className="swiper-button-prev"></div>
        <div className="swiper-button-next"></div>
      </Swiper>
    </div>
  );
}