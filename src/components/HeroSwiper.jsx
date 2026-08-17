// import Swiper core and required modules
import { Navigation, Pagination, Scrollbar, A11y, Autoplay } from 'swiper/modules';


import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';
import '../assets/css/heroSection.css'

export default function HeroSwiper() {
  const slides = Object.values(
    import.meta.glob(
      "../assets/images/slider/*.{jpg,jpeg,png,webp}",
      {
        eager: true,
        import: "default"
      }
    )
  );
  return (
    <Swiper
      // install Swiper modules
      modules={[Navigation, Pagination, A11y, Autoplay,]}
      // spaceBetween={50}
      autoplay={{ delay: 3000, disableOnInteraction: false }}
      loop
      // slidesPerView={1}
      navigation
      pagination={{ clickable: true }}
    // scrollbar={{ draggable: true }}
    // onSwiper={(swiper) => console.log(swiper)}
    // onSlideChange={() => console.log('slide change')}
    >
      {slides.map((slide, index) => (
        <SwiperSlide key={index}>
          <img
            src={slide}
            alt={`slide-${index}`}
            loading="lazy"
            className="w-100 object-cover"
          />
        </SwiperSlide>
      ))}
    </Swiper>
  );
};