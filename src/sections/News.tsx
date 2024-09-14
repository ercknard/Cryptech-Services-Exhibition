"use client";
import React, { Component } from "react";
import CtCustomSectionTitle from "@/ctlayouts/CtCustomSectionTitle";
import ReadmePage from "@/components/ReadMe";

type Props = {};

type State = {};

export default class News extends Component<Props, State> {
  render() {
    return (
      <div>
        <div className="relative mx-auto w-full max-w-7xl py-6 lg:py-8">
          <CtCustomSectionTitle>News and Updates</CtCustomSectionTitle>
          <ReadmePage />
        </div>
      </div>
    );
  }
}
