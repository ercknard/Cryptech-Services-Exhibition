import React from "react";
import CtCustomSectionTitle from "@/ctlayouts/CtCustomSectionTitle";
import CtCustomBox from "@/ctlayouts/CtCustomBox";
import CtCustomTooltip from "@/ctlayouts/CtCustomTooltip";

const teamMembers = [
  {
    name: "Squidicuz",
    role: "Admin",
    tooltip: "ADMIN - Consultant - Developer",
  },
  {
    name: "Seqsee",
    role: "Admin",
    tooltip: "ADMIN - Consultant - Developer",
  },
  {
    name: "Vanikoro",
    role: "Developer",
    tooltip: "Junior Developer",
  },
  {
    name: "RasAlGhul",
    role: "Developer",
    tooltip: "Photographer - Consultant - Developer",
  },
  {
    name: "Boehmerang",
    role: "Developer",
    tooltip: "CAD Designer - Consultant - Developer",
  },
  {
    name: "Baydroid",
    role: "Developer",
    tooltip: "Cryptographer - Consultant - Developer",
  },
  {
    name: "Jekz",
    role: "Security Researcher",
    tooltip: "Security Researcher - Graphic Artist - Penetration Tester",
  },
  {
    name: "Ercknard",
    role: "Developer",
    tooltip: "Web Designer - Graphic Designer - Developer",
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
      <div className="flex flex-col gap-4 sm:flex-row items-center justify-between flex-wrap">
        {teamMembers.map((member) => (
          <CtCustomTooltip key={member.name} title={member.tooltip}>
            <div className="relative max-w-[90%] sm:max-w-[24%]">
              <CtCustomBox className="xl:w-[297.21px] w-[230px] h-[100px]">
                <div className="absolute flex flex-col bottom-4 left-4 z-10">
                  <span className="text-2xl font-semibold">{member.name}</span>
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
