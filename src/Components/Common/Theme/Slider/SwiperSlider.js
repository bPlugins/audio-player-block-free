import React, { useState, forwardRef, useImperativeHandle, useRef } from 'react';
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';
import { A11y, EffectCoverflow } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import { downloadIcon } from '../../../../utils/icons';
import { sanitizeUrl } from '../../../../utils/sanitizeUrl';

// Default cover photo is bundled with the plugin, so nothing is loaded from other servers.
import defaultImg from '../../../../images/default-cover.jpg';

const SwiperSlider = forwardRef(({ playTrack, attributes }, ref) => {
  const { audioProperties, elements = {} } = attributes;
  const [activeSlide, setActiveSlide] = useState(0);
  const swiperRef = useRef(null);

  useImperativeHandle(ref, () => ({
    slideTo(index) {
      if (swiperRef.current) {
        swiperRef.current.slideTo(index);
      }
    },
  }));


  return <div className="slider">
    <span className="playerTop">
      {elements?.download && <a className="control" href={sanitizeUrl(audioProperties[activeSlide]?.audio?.url)} download>{downloadIcon}</a>}
    </span>
    <Swiper
      modules={[EffectCoverflow, A11y]}
      effect={'coverflow'}
      grabCursor={true}
      centeredSlides={true}
      onSwiper={(swiper) => { swiperRef.current = swiper; }}
      onActiveIndexChange={(val) => { setActiveSlide(val.activeIndex); playTrack(val.activeIndex) }}
      coverflowEffect={{
        rotate: 50,
        stretch: 0,
        depth: 100,
        modifier: 1,
        slideShadows: true,
      }}
      spaceBetween={50}
      slidesPerView={3}
      // In narrow players (under 400px) a 50px gap leaves almost no room for the covers.
      breakpointsBase='container'
      breakpoints={{ 0: { spaceBetween: 15 }, 400: { spaceBetween: 50 } }}
    >
      {audioProperties.map((music, index) => (
        <SwiperSlide key={index}>
          <div className={`thumbnail sliderThumb ${activeSlide === index ? 'activeSlide' : ''}`}>
            <img src={music.cover.url ? music.cover.url : defaultImg} alt={music.cover.title ? music.cover.title : "Tony"} />
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  </div>
});

export default SwiperSlider;