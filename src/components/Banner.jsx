import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import './Banner.css';

function Banner() {
  return (
    <section className="banner-container">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={0}
        slidesPerView={1}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 5000 }}
        loop={true}
        className="mySwiper"
      >
        // No seu Banner.jsx, deixe os slides assim:
        <SwiperSlide>
          <img src={img1} alt="Promoção 1" />
        </SwiperSlide>
        <SwiperSlide>
          <img src={img2} alt="Promoção 2" />
        </SwiperSlide>
        <SwiperSlide>
          <img src={img3} alt="Promoção 3" />
        </SwiperSlide>
      </Swiper>
    </section>
  );
}

export default Banner;