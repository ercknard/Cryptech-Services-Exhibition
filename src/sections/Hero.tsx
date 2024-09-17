"use client";
import React from "react";
import { useTheme } from "@mui/material/styles";
import CtCustomTitle from "@/ctlayouts/CtCustomTitle";
import CtCustomHeroSmoke from "@/ctlayouts/CtCustomHeroSmoke";
import Marquee from "react-fast-marquee";
import { Box } from "@mui/material";
import CtCustomHeroBox from "@/ctlayouts/CtCustomHeroBox";

const Hero: React.FC = () => {
  const theme = useTheme(); // Get the current theme

  // Determine the marquee background color based on the theme
  const marqueeBgColor =
    theme.palette.mode === "dark"
      ? theme.palette.secondary.main
      : theme.palette.secondary.main;

  return (
    <div>
      {/* <CtCustomHeroBox /> */}
      <CtCustomHeroSmoke className="h-[60vh] w-full absolute" />
      {/* <HeroSwipper /> */}
      <div
        data-aos="fade"
        data-aos-duration="3000"
        data-aos-anchor-placement="top-bottom"
        className="relative min-h-[60vh] max-w-7xl !flex flex-col items-center justify-center mx-auto z-10 lg:px-0 px-4"
      >
        <CtCustomTitle
          variant="h6"
          className="flex items-center justify-center flex-col !leading-[5rem] transition-colors duration-100 ease-in-out"
        >
          <span className="text-8xl"> ❖ </span> CRYPTECH SERVICES EXHIBITION
        </CtCustomTitle>
        <Marquee
          className="to-left !absolute !w-[calc(100vw-5px)] bottom-0 text-4xl font-bold flex !justify-between py-2"
          style={{
            fontFamily: "'Squada One', sans-serif",
            backgroundColor: marqueeBgColor, // Apply the theme-based background color
          }}
          speed={50}
          direction="left"
        >
          <div> </div>
          <div>CRYPTECH SERVICES</div>
          <div>❖</div>
          <div>CRYPTECHCRAFT</div>
          <div>❖</div>
          <div>CRYPTECHTEST</div>
          <div>❖</div>
          <div>PROJECT ZOMBOID ON SCC.TIPS</div>
          <div>❖</div>
          {/* <div>CRYPTECH SERVICES</div>
          <div>❖</div>
          <div>CRYPTECHCRAFT</div>
          <div>❖</div>
          <div>CRYPTECHTEST</div>
          <div>❖</div>
          <div>PROJECT ZOMBOID ON SCC.TIPS</div>
          <div>❖</div> */}
        </Marquee>

        <Marquee
          className="to-right !absolute !w-[calc(100vw-5px)] bottom-0 text-4xl font-bold flex !justify-between py-2"
          style={{
            fontFamily: "'Squada One', sans-serif",
            backgroundColor: marqueeBgColor, // Apply the theme-based background color
          }}
          speed={50}
          direction="right"
        >
          <div> </div>
          <div>CRYPTECH SERVICES</div>
          <div>❖</div>
          <div>CRYPTECHCRAFT</div>
          <div>❖</div>
          <div>CRYPTECHTEST</div>
          <div>❖</div>
          <div>PROJECT ZOMBOID ON SCC.TIPS</div>
          <div>❖</div>
          {/* <div>CRYPTECH SERVICES</div>
          <div>❖</div>
          <div>CRYPTECHCRAFT</div>
          <div>❖</div>
          <div>CRYPTECHTEST</div>
          <div>❖</div>
          <div>PROJECT ZOMBOID ON SCC.TIPS</div>
          <div>❖</div> */}
        </Marquee>
      </div>
    </div>
  );
};

export default Hero;
