"use client";
import React, { Component } from "react";
import CtCustomSectionTitle from "@/ctlayouts/CtCustomSectionTitle";
import CtCustomBox from "@/ctlayouts/CtCustomBox";

type Props = {};

type State = {};

export default class Team extends Component<Props, State> {
  render() {
    return (
      <div
        id="team"
        className="relative mx-auto w-full max-w-7xl py-6 lg:px-0 !px-4"
      >
        <CtCustomSectionTitle>Cryptech Members</CtCustomSectionTitle>
        <div className="text-lg -mt-3 mb-4 text-gray-500">
          Meet the talented team behind our innovative solutions.
        </div>
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-4 sm:flex-row items-center justify-between flex-wrap">
            <div className="relative max-w-[90%%] sm:max-w-[24%]">
              <CtCustomBox className="xl:w-[297.21px] w-[230px] h-[100px]">
                {/* <CtCustomSplashBox className="absolute w-full h-full !z-10" /> */}
                <div className="absolute flex flex-col bottom-4 left-4 z-10">
                  <span className="text-2xl font-semibold">Squidicuz</span>
                  <span className="text-lg mt-1">Admin</span>
                </div>
                {/* <Image
                  alt="Avatar"
                  src="/images/squid.webp"
                  width={1024}
                  height={1024}
                /> */}
              </CtCustomBox>
            </div>
            <div className="relative max-w-[90%%] sm:max-w-[24%]">
              <CtCustomBox className="xl:w-[297.21px] w-[230px] h-[100px]">
                {/* <CtCustomSplashBox className="absolute w-full h-full !z-10" /> */}
                <div className="absolute flex flex-col bottom-4 left-4 z-10">
                  <span className="text-2xl font-semibold">Seqsee</span>
                  <span className="text-lg mt-1">Admin</span>
                </div>
                {/* <Image
                  alt="Avatar"
                  src="/images/seqsee.webp"
                  width={1024}
                  height={1024}
                /> */}
              </CtCustomBox>
            </div>
            <div className="relative max-w-[90%%] sm:max-w-[24%]">
              <CtCustomBox className="xl:w-[297.21px] w-[230px] h-[100px]">
                {/* <CtCustomSplashBox className="absolute w-full h-full !z-10" /> */}
                <div className="absolute flex flex-col bottom-4 left-4 z-10">
                  <span className="text-2xl font-semibold">Vanikoro</span>
                  <span className="text-lg mt-1">Developer</span>
                </div>
                {/* <Image
                  alt="Avatar"
                  src="/images/vanikoro.webp"
                  width={1024}
                  height={1024}
                /> */}
              </CtCustomBox>
            </div>
            <div className="relative max-w-[90%%] sm:max-w-[24%]">
              <CtCustomBox className="xl:w-[297.21px] w-[230px] h-[100px]">
                {/* <CtCustomSplashBox className="absolute w-full h-full !z-10" /> */}
                <div className="absolute flex flex-col bottom-4 left-4 z-10">
                  <span className="text-2xl font-semibold">RasAlGhul</span>
                  <span className="text-lg mt-1">Developer</span>
                </div>
                {/* <Image
                  alt="Avatar"
                  src="/images/ras.webp"
                  width={1024}
                  height={1024}
                /> */}
              </CtCustomBox>
            </div>
            <div className="relative max-w-[90%%] sm:max-w-[24%]">
              <CtCustomBox className="xl:w-[297.21px] w-[230px] h-[100px]">
                {/* <CtCustomSplashBox className="absolute w-full h-full !z-10" /> */}
                <div className="absolute flex flex-col bottom-4 left-4 z-10">
                  <span className="text-2xl font-semibold">Boehmerang</span>
                  <span className="text-lg mt-1">Developer</span>
                </div>
                {/* <Image
                  alt="Avatar"
                  src="/images/boehmerang.webp"
                  width={1024}
                  height={1024}
                /> */}
              </CtCustomBox>
            </div>
            <div className="relative max-w-[90%%] sm:max-w-[24%]">
              <CtCustomBox className="xl:w-[297.21px] w-[230px] h-[100px]">
                {/* <CtCustomSplashBox className="absolute w-full h-full !z-10" /> */}
                <div className="absolute flex flex-col bottom-4 left-4 z-10">
                  <span className="text-2xl font-semibold">Baydroid</span>
                  <span className="text-lg mt-1">Developer</span>
                </div>
                {/* <Image
                  alt="Avatar"
                  src="/images/baydroid.webp"
                  width={1024}
                  height={1024}
                /> */}
              </CtCustomBox>
            </div>
            <div className="relative max-w-[90%%] sm:max-w-[24%]">
              <CtCustomBox className="xl:w-[297.21px] w-[230px] h-[100px]">
                {/* <CtCustomSplashBox className="absolute w-full h-full !z-10" /> */}
                <div className="absolute flex flex-col bottom-4 left-4 z-10">
                  <span className="text-2xl font-semibold">Jekz</span>
                  <span className="text-lg mt-1">Security Researcher</span>
                </div>
                {/* <Image
                  alt="Avatar"
                  src="/images/jekz.webp"
                  width={1024}
                  height={1024}
                /> */}
              </CtCustomBox>
            </div>
            <div className="relative max-w-[90%%] sm:max-w-[24%]">
              <CtCustomBox className="xl:w-[297.21px] w-[230px] h-[100px]">
                {/* <CtCustomSplashBox className="absolute w-full h-full !z-10" /> */}
                <div className="absolute flex flex-col bottom-4 left-4 z-10">
                  <span className="text-2xl font-semibold">Ercknard</span>
                  <span className="text-lg mt-1">Developer</span>
                </div>
                {/* <Image
                  alt="Avatar"
                  src="/images/ercknard.webp"
                  width={1024}
                  height={1024}
                /> */}
              </CtCustomBox>
            </div>
          </div>
        </div>
      </div>
    );
  }
}
