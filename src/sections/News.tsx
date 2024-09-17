"use client";
import React from "react";
import CtCustomSectionTitle from "@/ctlayouts/CtCustomSectionTitle";
import ReadmePage from "@/components/ReadMe";
import CtCustomBoxNews from "@/ctlayouts/CtCustomBoxNews";

const News: React.FC = () => (
  <div
    id="news"
    className="relative mx-auto w-full max-w-7xl py-6 lg:px-0 !px-4 pt-12"
  >
    <CtCustomSectionTitle>News and Updates</CtCustomSectionTitle>
    <div className="text-lg -mt-3 mb-4 text-gray-500">
      Get in touch with us!
    </div>
    <CtCustomBoxNews
      data-aos="fade"
      data-aos-duration="3000"
      data-aos-anchor-placement="top-bottom"
    >
      <ReadmePage />
    </CtCustomBoxNews>
  </div>
);

export default News;
