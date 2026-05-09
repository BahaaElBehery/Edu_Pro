import React from "react";
import GridThird from "./GridThird";

// Swiper
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

const All_GridThird = () => {
  return (
    <div className="bg-blue-50 py-17 mt-32 flex flex-col">
      <div className="flex flex-col gap-6 items-center justify-center">
        <h3 className="font-bold text-4xl text-center">
          <span className="max-md:hidden">Meet Our</span>{" "}
          <span>Top Instructors</span>
        </h3>

        <p className="text-[#64748B] max-md:hidden text-center">
          Learn from industry veterans and academic experts dedicated to your
          growth.
        </p>
      </div>

      {/* Desktop Grid */}
      <div className="hidden md:grid w-11/12 mx-auto grid-cols-4 gap-7 mt-26">
        <GridThird />
        <GridThird />
        <GridThird />
        <GridThird />
      </div>

      {/* Mobile Swiper */}
      <div className="md:hidden w-full mt-12 px-4">
        <Swiper spaceBetween={10} slidesPerView={1}>
          <SwiperSlide>
            <GridThird />
          </SwiperSlide>

          <SwiperSlide>
            <GridThird />
          </SwiperSlide>

          <SwiperSlide>
            <GridThird />
          </SwiperSlide>

          <SwiperSlide>
            <GridThird />
          </SwiperSlide>
        </Swiper>
      </div>
    </div>
  );
};

export default All_GridThird;
