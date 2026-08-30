import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import '../../pages/Home/Home.css';
import './heroSwiper.css';

const HERO_SWIPER_CONFIG = {
  AUTOPLAY_DELAY: 3000,
};

const swiperAutoplayConfig = {
  delay: HERO_SWIPER_CONFIG.AUTOPLAY_DELAY,
  disableOnInteraction: false,
};

const swiperNavigationConfig = {
  prevEl: '.swiper-button-prev',
  nextEl: '.swiper-button-next',
};

const swiperPaginationConfig = {
  clickable: true,
};

const swiperModules = [Navigation, Pagination, Autoplay];

const slides = Object.values(
  import.meta.glob(
    "../../assets/images/slider/*.{jpg,jpeg,png,webp}",
    {
      eager: true,
      import: "default"
    }
  )
);

export default function HeroSwiper() {
  return (
    <div className="hero-swiper-wrap">
      <Swiper
        modules={swiperModules}
        autoplay={swiperAutoplayConfig}
        loop
        navigation={swiperNavigationConfig}
        pagination={swiperPaginationConfig}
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