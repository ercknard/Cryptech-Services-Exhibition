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
        className="mySwiper !absolute !w-full !-z-10 !h-1/2"
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
      >
        <SwiperSlide className="w-4">
          <Image
            className="object-cover"
            src="/images/bg-main-corruption-low1.webp"
            alt=""
            width={3620}
            height={2036}
          />
        </SwiperSlide>
        <SwiperSlide>
          <Image
            className="object-cover"
            src="/images/bg-main-cryptech-low1.webp"
            alt=""
            width={3620}
            height={2036}
          />
        </SwiperSlide>
        <SwiperSlide>
          {" "}
          <Image
            className="object-cover"
            src="/images/bg-main-medieval-low1.webp"
            alt=""
            width={3620}
            height={2036}
          />
        </SwiperSlide>
        <SwiperSlide>
          {" "}
          <Image
            className="object-cover"
            src="/images/bg-main-scifi-low1.webp"
            alt=""
            width={3620}
            height={2036}
          />
        </SwiperSlide>
        <SwiperSlide>
          {" "}
          <Image
            className="object-cover"
            src="/images/bg-sub-medieval-low1.webp"
            alt=""
            width={3620}
            height={2036}
          />
        </SwiperSlide>
        <SwiperSlide>
          {" "}
          <Image
            className="object-cover"
            src="/images/bg-sub-nether-low1.webp"
            alt=""
            width={3620}
            height={2036}
          />
        </SwiperSlide>
      </Swiper>
    </>
  );
}
