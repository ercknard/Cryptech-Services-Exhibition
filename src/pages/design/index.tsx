"use client";
import React from "react";
import CtCustomSectionTitle from "@/ctlayouts/CtCustomSectionTitle";
import ReadmePage from "@/components/ReadMe";
import CtCustomBoxNews from "@/ctlayouts/CtCustomBoxNews";
import SiteDesignPlan from "@/components/SiteDesignPlan";

const Design: React.FC = () => (
  <div className="relative mx-auto w-full max-w-7xl py-6 lg:px-0 !px-4">
    <CtCustomSectionTitle>
      Cryptech Exhibition Color Palette{" "}
    </CtCustomSectionTitle>
    <div className="text-lg -mt-3 mb-4 text-gray-500">Design and colors</div>
    <CtCustomBoxNews>
      <SiteDesignPlan />
    </CtCustomBoxNews>
  </div>
);

export default Design;
