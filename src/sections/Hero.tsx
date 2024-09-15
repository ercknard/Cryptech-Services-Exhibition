"use client";
import React, { Component } from "react";
import CtCustomTitle from "@/ctlayouts/CtCustomTitle";
import CtCustomHeroSmoke from "@/ctlayouts/CtCustomHeroSmoke";
import CtCustomHeroBox from "@/ctlayouts/CtCustomHeroBox";

type Props = {};

type State = {};

export default class Hero extends Component<Props, State> {
  state = {};

  render() {
    return (
      <div>
        {/* <CtCustomHeroBox /> */}
        <CtCustomHeroSmoke className="h-[50vh] w-full absolute " />
        {/* <HeroSwipper /> */}
        <div className="relative min-h-[50vh] max-w-7xl !flex items-center justify-center mx-auto z-10 lg:px-0 px-4">
          <CtCustomTitle
            variant="h6"
            className="flex items-center justify-center flex-col !leading-[5rem] transition-colors duration-100 ease-in-out"
          >
            <span className="text-8xl"> ❖ </span> CRYPTECH SERVICES EXHIBITION
          </CtCustomTitle>
        </div>
      </div>
    );
  }
}
