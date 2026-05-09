import React from "react";
import Grid_Content from "./Grid_Content";

// Swiper
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

const All_Con = () => {
  return (
    <div className="bg-gray-100 py-20 max-md:py-10">
      <div className="w-11/12 mx-auto flex flex-col">
        <div className="flex flex-col items-center justify-center gap-5">
          <h3 className="font-bold text-3xl max-md:hidden">
            What Our Students Say
          </h3>

          <p className="text-[#64748B] text-center max-md:hidden">
            Real stories from real learners who transformed their careers with
            us.
          </p>
        </div>

        {/* Desktop Grid */}
        <div className="hidden md:grid grid-cols-3 gap-8 mt-20">
          <Grid_Content />
          <Grid_Content />
          <Grid_Content />
        </div>

        {/* Mobile Swiper */}
        <div className="md:hidden mt-10">
          <Swiper spaceBetween={20} slidesPerView={1.1}>
            <SwiperSlide>
              <Grid_Content />
            </SwiperSlide>

            <SwiperSlide>
              <Grid_Content />
            </SwiperSlide>

            <SwiperSlide>
              <Grid_Content />
            </SwiperSlide>
          </Swiper>
        </div>
      </div>
    </div>
  );
};

export default All_Con;
