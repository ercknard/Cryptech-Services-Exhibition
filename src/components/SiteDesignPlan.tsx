"use client";
import React from "react";

const projectColors = [
  {
    AccentbackgroundColor1: "#111a27",
    AccentbackgroundColor2: "#131d2c",
    AccentinteractivecomponentsColor1: "#0e2a4e",
    AccentinteractivecomponentsColor2: "#033269",
    AccentinteractivecomponentsColor3: "#083e7b",
    AccentbordersseparatorsColor1: "#154a8c",
    AccentbordersseparatorsColor2: "#1f5aa3",
    AccentbordersseparatorsColor3: "#256bc2",
    AccentsolidColor1: "#0080ff",
    AccentsolidColor2: "#0072f0",
    AccentaccessibletextColor1: "#76b6ff",
    AccentaccessibletextColor2: "#cbe3ff",
  },
  {
    AccentbackgroundColor1: "#191a1c",
    AccentbackgroundColor2: "#202123",
    AccentinteractivecomponentsColor1: "#28292c",
    AccentinteractivecomponentsColor2: "#2e2f33",
    AccentinteractivecomponentsColor3: "#34353a",
    AccentbordersseparatorsColor1: "#3c3d43",
    AccentbordersseparatorsColor2: "#484950",
    AccentbordersseparatorsColor3: "#5f616b",
    AccentsolidColor1: "#6c6e79",
    AccentsolidColor2: "#7a7b86",
    AccentaccessibletextColor1: "#b2b3bd",
    AccentaccessibletextColor2: "#eeeef0",
  },
];

const projectColorsLight = [
  {
    AccentbackgroundColor1: "#fbfdff",
    AccentbackgroundColor2: "#f4f9ff",
    AccentinteractivecomponentsColor1: "#e8f3ff",
    AccentinteractivecomponentsColor2: "#d9ecff",
    AccentinteractivecomponentsColor3: "#c6e2ff",
    AccentbordersseparatorsColor1: "#b1d5ff",
    AccentbordersseparatorsColor2: "#96c3ff",
    AccentbordersseparatorsColor3: "#6dabfe",
    AccentsolidColor1: "#0080ff",
    AccentsolidColor2: "#0072f0",
    AccentaccessibletextColor1: "#006ce9",
    AccentaccessibletextColor2: "#01326a",
  },
  {
    AccentbackgroundColor1: "#fcfcfd",
    AccentbackgroundColor2: "#f9f9fb",
    AccentinteractivecomponentsColor1: "#eff0f3",
    AccentinteractivecomponentsColor2: "#e7e8ec",
    AccentinteractivecomponentsColor3: "#e0e1e6",
    AccentbordersseparatorsColor1: "#d8d9e0",
    AccentbordersseparatorsColor2: "#cdced7",
    AccentbordersseparatorsColor3: "#b9bbc6",
    AccentsolidColor1: "#8b8d98",
    AccentsolidColor2: "#80828d",
    AccentaccessibletextColor1: "#62636c",
    AccentaccessibletextColor2: "#1e1f24",
  },
];

const ColorSection: React.FC<{ title: string; colors: string[] }> = ({
  title,
  colors,
}) => (
  <div className="flex items-center w-full gap-2 mb-4">
    <div className="text-xl">{title} :</div>
    {colors.map((color, index) => (
      <div
        key={index}
        className="w-[7.65%] h-[50px] rounded"
        style={{ backgroundColor: color }}
      />
    ))}
  </div>
);

const SiteDesignPlan: React.FC = () => (
  <div className="relative mx-auto w-full max-w-7xl py-6 lg:px-0 !px-4">
    <div className="text-xl mb-4">Technical Colors :</div>
    <div className="w-1/2 flex justify-between mb-10 ml-auto mr-auto">
      <div
        className="w-[30%] h-[50px] rounded text-center"
        style={{ backgroundColor: "#0080ff" }}
      >
        Accent
      </div>
      <div
        className="w-[30%] h-[50px] rounded text-center"
        style={{ backgroundColor: "#8b8d98" }}
      >
        Primary
      </div>
      <div
        className="w-[30%] h-[50px] rounded text-center"
        style={{ backgroundColor: "#12192b" }}
      >
        Background
      </div>
    </div>

    <div className="text-2xl font-semibold mb-10">
      Technical Colors (Dark MODE) :
    </div>
    {projectColors.map((colors, index) => (
      <div key={index} className="relative mb-2">
        <ColorSection
          title="Backgrounds"
          colors={[
            colors.AccentbackgroundColor1,
            colors.AccentbackgroundColor2,
          ]}
        />
        <ColorSection
          title="Interactive Components"
          colors={[
            colors.AccentinteractivecomponentsColor1,
            colors.AccentinteractivecomponentsColor2,
            colors.AccentinteractivecomponentsColor3,
          ]}
        />
        <ColorSection
          title="Border and Separators"
          colors={[
            colors.AccentbordersseparatorsColor1,
            colors.AccentbordersseparatorsColor2,
            colors.AccentbordersseparatorsColor3,
          ]}
        />
        <ColorSection
          title="Solid Colors"
          colors={[colors.AccentsolidColor1, colors.AccentsolidColor2]}
        />
        <ColorSection
          title="Accessible Text Colors"
          colors={[
            colors.AccentaccessibletextColor1,
            colors.AccentaccessibletextColor2,
          ]}
        />
      </div>
    ))}

    <div className="text-2xl font-semibold mb-10">
      Technical Colors (Light MODE) :
    </div>
    {projectColorsLight.map((colors, index) => (
      <div key={index} className="relative mb-2">
        <ColorSection
          title="Backgrounds"
          colors={[
            colors.AccentbackgroundColor1,
            colors.AccentbackgroundColor2,
          ]}
        />
        <ColorSection
          title="Interactive Components"
          colors={[
            colors.AccentinteractivecomponentsColor1,
            colors.AccentinteractivecomponentsColor2,
            colors.AccentinteractivecomponentsColor3,
          ]}
        />
        <ColorSection
          title="Border and Separators"
          colors={[
            colors.AccentbordersseparatorsColor1,
            colors.AccentbordersseparatorsColor2,
            colors.AccentbordersseparatorsColor3,
          ]}
        />
        <ColorSection
          title="Solid Colors"
          colors={[colors.AccentsolidColor1, colors.AccentsolidColor2]}
        />
        <ColorSection
          title="Accessible Text Colors"
          colors={[
            colors.AccentaccessibletextColor1,
            colors.AccentaccessibletextColor2,
          ]}
        />
      </div>
    ))}
  </div>
);

export default SiteDesignPlan;
