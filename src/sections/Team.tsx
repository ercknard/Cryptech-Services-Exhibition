import React from "react";
import CtCustomSectionTitle from "@/ctlayouts/CtCustomSectionTitle";
import CtCustomBox from "@/ctlayouts/CtCustomBox";
import CtCustomTooltip from "@/ctlayouts/CtCustomTooltip";
import CtCustomSplashBox from "@/ctlayouts/CtCustomSplashBox";
import Image from "next/image";

interface TeamMember {
  name: string;
  role: string;
  tooltip: string; // For the image URL or tooltip content
  tooltipText: string;
}

const teamMembers = [
  {
    name: "Squidicuz",
    role: "Admin",
    image: "/images/squid.webp",
    tooltipText: "ADMIN - Consultant - Developer",
  },
  {
    name: "Seqsee",
    role: "Admin",
    image: "/images/seqsee.webp",
    tooltipText: "ADMIN - Consultant - Developer",
  },
  {
    name: "Vanikoro",
    role: "Developer",
    image: "/images/vanikoro.webp",
    tooltipText: "Junior Developer",
  },
  {
    name: "RasAlGhul",
    role: "Developer",
    image: "/images/ras.webp",
    tooltipText: "Photographer - Consultant - Developer",
  },
  {
    name: "Boehmerang",
    role: "Developer",
    image: "/images/boehmerang.webp",
    tooltipText: "CAD Designer - Consultant - Developer",
  },
  {
    name: "Baydroid",
    role: "Developer",
    image: "/images/baydroid.webp",
    tooltipText: "Cryptographer - Consultant - Developer",
  },
  {
    name: "Jekz",
    role: "Security Researcher",
    image: "/images/jekz.webp",
    tooltipText: "Security Researcher - Graphic Artist - Penetration Tester",
  },
  {
    name: "Ercknard",
    role: "Developer",
    image: "/images/ercknard.webp",
    tooltipText: "Web Designer - Graphic Designer - Developer",
  },
];

const Team: React.FC = () => (
  <div
    id="team"
    className="relative mx-auto w-full max-w-7xl py-6 lg:px-0 !px-4"
  >
    <CtCustomSectionTitle>Cryptech Members</CtCustomSectionTitle>
    <div className="text-lg -mt-3 mb-4 text-gray-500">
      Meet the talented team behind our innovative solutions.
    </div>
    <div className="flex flex-col gap-8">
      <div
        data-aos="fade"
        data-aos-duration="3000"
        data-aos-anchor-placement="top-bottom"
        className="flex flex-col gap-6 sm:gap-4 sm:flex-row items-center justify-between flex-wrap"
      >
        {teamMembers.map((member) => (
          <CtCustomTooltip
            key={member.name}
            title={
              <div className="flex flex-col items-center space-x-2">
                <img
                  src={member.image}
                  alt={member.name}
                  style={{ width: "200px", height: "auto" }}
                />
                <div className="text-lg">{member.tooltipText}</div>
              </div>
            }
          >
            <div className="relative overflow-hidden !shadow-[0_4px_4px_rgba(0,0,0,0.25)] rounded-lg">
              {/* <CtCustomSplashBox className="absolute w-full h-full z-10 pointer-events-none" /> */}
              <CtCustomBox className="sm:w-[297.21px] w-[90vw] h-[100px]">
                {/* <CtCustomBox className="xl:w-[297.21px] w-[230px] h-[294px]"> */}
                {/* <img
                  src={member.image}
                  alt={member.name}
                  style={{ width: "100%", height: "auto" }}
                  className="transition-transform duration-300 ease-in-out transform hover:scale-110"
                /> */}
                <div className="absolute flex flex-col bottom-4 left-4 z-10">
                  <span
                    className="text-4xl font-based"
                    style={{
                      fontFamily: "'Squada One', sans-serif",
                    }}
                  >
                    {member.name}
                  </span>
                  <span className="text-lg mt-1">{member.role}</span>
                </div>
              </CtCustomBox>
            </div>
          </CtCustomTooltip>
        ))}
      </div>
    </div>
  </div>
);

export default Team;
