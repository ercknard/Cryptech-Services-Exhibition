"use client";
import React, { Component } from "react";
import CtCustomSectionTitle from "@/ctlayouts/CtCustomSectionTitle";
import GitFeed from "@/components/GitFeed";

type Props = {};

type State = {};

export default class Feeds extends Component<Props, State> {
  render() {
    return (
      <div
        id="feeds"
        className="relative mx-auto w-full max-w-7xl py-6 lg:px-0 !px-4"
      >
        <CtCustomSectionTitle>GitHub Feeds</CtCustomSectionTitle>
        <GitFeed />
      </div>
    );
  }
}
