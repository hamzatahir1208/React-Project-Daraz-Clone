import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import { Swiper as ReactSwiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

export default function Swiper({
  slides = [],
  renderSlide,
  modules = [Navigation, Pagination, Autoplay],
  autoplay,
  loop,
  navigation,
  pagination,
  wrapperClassName = "",
  prevButtonClassName,
  nextButtonClassName,
}) {
  return (
    <div className={wrapperClassName}>
      <ReactSwiper
        modules={modules}
        autoplay={autoplay}
        loop={loop}
        navigation={navigation}
        pagination={pagination}
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            {renderSlide(slide, index)}
          </SwiperSlide>
        ))}
        {prevButtonClassName && <div className={prevButtonClassName}></div>}
        {nextButtonClassName && <div className={nextButtonClassName}></div>}
      </ReactSwiper>
    </div>
  );
}
