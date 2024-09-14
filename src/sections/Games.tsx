"use client";
import React, { Component } from "react";
import CtCustomSectionTitle from "@/ctlayouts/CtCustomSectionTitle";
import ReadmePage from "@/components/ReadMe";
import CtCustomBoxNews from "@/ctlayouts/CtCustomBoxNews";

type Props = {};

type State = {};

export default class Games extends Component<Props, State> {
  render() {
    return (
      <div
        id="news"
        className="relative mx-auto w-full max-w-7xl py-6 lg:px-0 !px-4"
      >
        <CtCustomSectionTitle>Game Servers</CtCustomSectionTitle>
        <div className="flex justify-between">
          <CtCustomBoxNews className="max-w-[32%]">
            <ReadmePage />
          </CtCustomBoxNews>
          <CtCustomBoxNews className="max-w-[32%]">
            <ReadmePage />
          </CtCustomBoxNews>
          <CtCustomBoxNews className="max-w-[32%]">
            <ReadmePage />
          </CtCustomBoxNews>
        </div>
      </div>
    );
  }
}
