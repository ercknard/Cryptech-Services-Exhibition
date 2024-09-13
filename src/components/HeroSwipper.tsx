"use client";
import React, { useRef, useState } from "react";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import Image from "next/image";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";

import "swiper/css/autoplay";

import "@/styles/heroswipper.css";

// import required modules
import { Pagination } from "swiper/modules";

export default function HeroSwipper() {
  return (
    <>
      <Swiper
        pagination={true}
        modules={[Autoplay, Pagination]}
        className="mySwiper !absolute !w-full !-z-10 opacity-50"
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
      >
        <SwiperSlide className="w-4">
          <Image
            src="/images/bg-main-cryptech-low1.webp"
            alt=""
            width={3620}
            height={2036}
          />
        </SwiperSlide>
        <SwiperSlide>
          <Image
            src="/images/bg-sub-cryptech.webp"
            alt=""
            width={3620}
            height={2036}
          />
        </SwiperSlide>
        {/* <SwiperSlide>Slide 3</SwiperSlide>
        <SwiperSlide>Slide 4</SwiperSlide>
        <SwiperSlide>Slide 5</SwiperSlide>
        <SwiperSlide>Slide 6</SwiperSlide>
        <SwiperSlide>Slide 7</SwiperSlide>
        <SwiperSlide>Slide 8</SwiperSlide>
        <SwiperSlide>Slide 9</SwiperSlide> */}
      </Swiper>
    </>
  );
}
