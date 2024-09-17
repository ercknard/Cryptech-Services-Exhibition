"use client";
import React from "react";
import CtCustomSectionTitle from "@/ctlayouts/CtCustomSectionTitle";
import CtCustomSplashBox from "@/ctlayouts/CtCustomSplashBox";
import CtCustomBoxSecondary from "@/ctlayouts/CtCustomBoxSecondary";
import Image from "next/image";
import Link from "next/link";

const projectData = [
  {
    href: "https://play.google.com/store/apps/details?id=com.metrimask_mobile",
    imageSrc: "/images/metrimask-splashart.png",
    title: "MetriMask Mobile",
    description: "Mobile wallet for Metrix",
  },
  {
    href: "https://metrix.place/",
    imageSrc: "/images/metrixplace-splashart.png",
    title: "metrix.place",
    description: "Communial graffiti board",
  },
  {
    href: "https://metrixlgp.finance/",
    imageSrc: "/images/metrixlgp-splashart.png",
    title: "Metrix LGP",
    description: "Metrix Liquid Governance Protocol",
  },
];

const Projects: React.FC = () => (
  <div
    id="projects"
    className="relative mx-auto w-full max-w-7xl py-6 lg:px-0 !px-4"
  >
    <CtCustomSectionTitle>Featured Projects</CtCustomSectionTitle>
    <div className="text-lg -mt-3 mb-4 text-gray-500">
      Explore our standout projects that showcase our ultimate capabilities.
    </div>
    <div
      data-aos="fade"
      data-aos-duration="3000"
      data-aos-anchor-placement="top-bottom"
      className="flex flex-col gap-6 sm:gap-4 sm:flex-row items-center justify-between"
    >
      {projectData.map((project, index) => (
        <Link
          key={index}
          className="relative max-w-[90%] sm:max-w-[32%]"
          href={project.href}
          target="_blank"
        >
          <CtCustomBoxSecondary className="relative overflow-hidden rounded-tl-lg rounded-tr-lg">
            <CtCustomSplashBox className="absolute w-full h-full !z-10 pointer-events-none" />
            <Image
              alt={project.title}
              src={project.imageSrc}
              width={1024}
              height={1024}
              className="transition-transform duration-300 ease-in-out transform hover:scale-110"
            />
          </CtCustomBoxSecondary>
          <CtCustomBoxSecondary className="flex flex-col p-4 !z-30 rounded-bl-lg rounded-br-lg !shadow-[0_4px_4px_rgba(0,0,0,0.25)]">
            <span
              className="text-4xl font-based"
              style={{
                fontFamily: "'Squada One', sans-serif",
              }}
            >
              {project.title}
            </span>
            <span className="text-lg mt-1">{project.description}</span>
          </CtCustomBoxSecondary>
        </Link>
      ))}
    </div>
  </div>
);

export default Projects;
