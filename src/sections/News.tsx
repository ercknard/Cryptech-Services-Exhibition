"use client";
import React, { Component } from "react";
import CtCustomSectionTitle from "@/ctlayouts/CtCustomSectionTitle";
import ReadmePage from "@/components/ReadMe";
import CtCustomBoxNews from "@/ctlayouts/CtCustomBoxNews";
import GitFeed from "@/components/GitFeed";

type Props = {};

type State = {};

export default class News extends Component<Props, State> {
  render() {
    return (
      <div>
        <div className="relative mx-auto w-full max-w-7xl py-6 lg:py-8 lg:px-0 !px-4">
          <CtCustomSectionTitle>News and Updates</CtCustomSectionTitle>
          <CtCustomBoxNews>
            <ReadmePage />
          </CtCustomBoxNews>
          <div className="py-2" />
          <CtCustomSectionTitle>GitHub Feeds</CtCustomSectionTitle>
          <GitFeed />
        </div>
      </div>
    );
  }
}
