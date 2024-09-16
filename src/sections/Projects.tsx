"use client";
import React, { Component } from "react";
import CtCustomSectionTitle from "@/ctlayouts/CtCustomSectionTitle";
import CtCustomSplashBox from "@/ctlayouts/CtCustomSplashBox";
import CtCustomBox from "@/ctlayouts/CtCustomBox";
import Image from "next/image";
import Link from "next/link";

type Props = {};

type State = {};

export default class Projects extends Component<Props, State> {
  render() {
    return (
      <div
        id="projects"
        className="relative mx-auto w-full max-w-7xl py-6 lg:px-0 !px-4"
      >
        <CtCustomSectionTitle>Featured Projects</CtCustomSectionTitle>
        <div className="flex flex-col gap-4 sm:flex-row items-center justify-between ">
          <Link
            className="relative max-w-[90%%] sm:max-w-[32%]"
            href={"https://cryptechtest.xyz/"}
            target="_blank"
          >
            <CtCustomBox>
              <CtCustomSplashBox className="absolute w-full h-full !z-10" />
              <div className="absolute flex flex-col bottom-4 left-4 z-10">
                <span className="text-2xl font-semibold">MetriMask Mobile</span>
              </div>
              <Image
                alt="Avatar"
                src="/images/metrimask-splashart.png"
                width={1024}
                height={1024}
              />
            </CtCustomBox>
          </Link>
          <Link
            className="relative max-w-[90%%] sm:max-w-[32%]"
            href={"https://cryptechcraft.xyz/"}
            target="_blank"
          >
            <CtCustomBox>
              <CtCustomSplashBox className="absolute w-full h-full !z-10" />
              <div className="absolute flex flex-col bottom-4 left-4 z-10">
                <span className="text-2xl font-semibold">metrix.place</span>
              </div>
              <Image
                alt="Avatar"
                src="/images/metrixplace-splashart.png"
                width={1024}
                height={1024}
              />
            </CtCustomBox>
          </Link>
          <Link
            className="relative max-w-[90%%] sm:max-w-[32%]"
            href={"https://pz.scc.tips/"}
            target="_blank"
          >
            <CtCustomBox>
              <CtCustomSplashBox className="absolute w-full h-full !z-10" />
              <div className="absolute flex flex-col bottom-4 left-4 z-10">
                <span className="text-2xl font-semibold">Metrix LGP</span>
              </div>
              <Image
                alt="Avatar"
                src="/images/metrixlgp-splashart.png"
                width={1024}
                height={1024}
              />
            </CtCustomBox>
          </Link>
        </div>
      </div>
    );
  }
}
