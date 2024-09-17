"use client";
import React from "react";
import CtCustomSectionTitle from "@/ctlayouts/CtCustomSectionTitle";
import CtCustomSplashBox from "@/ctlayouts/CtCustomSplashBox";
import CtCustomBox from "@/ctlayouts/CtCustomBox";
import Image from "next/image";
import Link from "next/link";

const gameData = [
  {
    href: "https://cryptechtest.xyz/",
    imageSrc: "/images/cryptechtest-splashart.png",
    title: "CryptechTest",
    subtitle: "MineTest Server",
  },
  {
    href: "https://cryptechcraft.xyz/",
    imageSrc: "/images/cryptechcraft-splashart.png",
    title: "CryptechCraft (CLOSED)",
    subtitle: "Minecraft Server",
  },
  {
    href: "https://pz.scc.tips/",
    imageSrc: "/images/zomboid-splashart.png",
    title: "Zomboid on SCC.Tips",
    subtitle: "Project Zomboid Server",
  },
];

const Games: React.FC = () => (
  <div
    id="games"
    className="relative mx-auto w-full max-w-7xl py-6 lg:px-0 !px-4"
  >
    <CtCustomSectionTitle>Game Servers</CtCustomSectionTitle>
    <div className="text-lg -mt-3 mb-4 text-gray-500">
      Come play with us and join the fun!
    </div>
    <div
      data-aos="fade"
      data-aos-duration="3000"
      data-aos-anchor-placement="top-bottom"
      className="flex flex-col gap-6 sm:gap-4 sm:flex-row items-center justify-between"
    >
      {gameData.map((game, index) => (
        <Link
          key={index}
          className="relative max-w-[90%] sm:max-w-[32%]"
          href={game.href}
          target="_blank"
        >
          <CtCustomBox className="relative overflow-hidden rounded-tl-lg rounded-tr-lg">
            <CtCustomSplashBox className="absolute w-full h-full !z-10 pointer-events-none" />
            <Image
              alt={game.title}
              src={game.imageSrc}
              width={1024}
              height={1024}
              className="transition-transform duration-300 ease-in-out transform hover:scale-110"
            />
          </CtCustomBox>
          <CtCustomBox className="flex flex-col p-4 !z-30 rounded-bl-lg rounded-br-lg !shadow-[0_4px_4px_rgba(0,0,0,0.25)]">
            <span
              className="text-4xl font-based "
              style={{
                fontFamily: "'Squada One', sans-serif",
              }}
            >
              {game.title}
            </span>
            <span className="text-lg mt-1">{game.subtitle}</span>
          </CtCustomBox>
        </Link>
      ))}
    </div>
  </div>
);

export default Games;
