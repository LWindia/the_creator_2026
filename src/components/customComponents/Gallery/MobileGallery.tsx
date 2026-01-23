import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import MobileGalleryFrame from "./MobileGalleryFrame";
import { bentoItems1, bentoItems2 ,bentoItems3} from "./MobileGalleryData";

// Import required Swiper styles
import "swiper/css";
import "swiper/css/autoplay";

const MobileGallery = () => {
  const slides = [bentoItems1, bentoItems2, bentoItems3];
  const shouldLoop = slides.length >= 4;
  const swiperConfig = {
    modules: [Autoplay],
    autoplay: {
      delay: 2000,
      disableOnInteraction: false,
    },
    loop: shouldLoop,
    spaceBetween: 30,
  };

  return (
    <div className="w-full max-h-[100px]">
      {/* First Gallery */}
      <div className="mb-0">
        <Swiper {...swiperConfig}>
          {slides.map((items, index) => (
            <SwiperSlide key={index}>
              <MobileGalleryFrame bentoItems={items} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

  
    </div>
  );
};

export default MobileGallery;