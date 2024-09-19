import React from "react";
import {
  Disclosure,
  DisclosureButton,
  DisclosurePanel,
} from "@headlessui/react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import DarkModeOutlinedIcon from "@mui/icons-material/DarkModeOutlined";
import LightModeOutlinedIcon from "@mui/icons-material/LightModeOutlined";
import CtCustomNavBox from "@/ctlayouts/CtCustomNavBox";
import { Tooltip } from "@mui/material";
import Link from "next/link"; // Import Link from next/link

const navigation = [
  { name: "News", href: "#news", current: false },
  { name: "Games", href: "#games", current: false },
  { name: "Projects", href: "#projects", current: false },
  { name: "Team", href: "#team", current: false },
  { name: "Feeds", href: "#feeds", current: false },
];

function classNames(...classes: string[]) {
  return classes.filter(Boolean).join(" ");
}

interface NavbarProps {
  isDarkMode: boolean;
  toggleTheme: () => void;
}

export default function Navbar({ isDarkMode, toggleTheme }: NavbarProps) {
  return (
    <CtCustomNavBox>
      <Disclosure as="nav" className="lg:px-8 relative z-20">
        <div className="mx-auto w-full max-w-7xl !px-4 !lg:px-0">
          <div className="relative flex h-16 items-center justify-between">
            <div className="absolute inset-y-0 left-0 flex items-center sm:hidden">
              {/* Mobile menu button */}
              <DisclosureButton className="group relative inline-flex items-center justify-center rounded-md p-2 text-gray-400 hover:bg-gray-700 hover:text-white focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white">
                <span className="absolute -inset-0.5" />
                <span className="sr-only">Open main menu</span>
                <Bars3Icon
                  aria-hidden="true"
                  className="block h-6 w-6 group-data-[open]:hidden"
                />
                <XMarkIcon
                  aria-hidden="true"
                  className="hidden h-6 w-6 group-data-[open]:block"
                />
              </DisclosureButton>
            </div>
            <div className="flex flex-1 items-center justify-center sm:items-stretch sm:justify-between">
              <div className="flex flex-shrink-0 items-center gap-1">
                {/* <Image
                  alt="CtLogo"
                  src="/images/ctlogo.png"
                  width={75}
                  height={75}
                  className="h-8 w-auto"
                /> */}
                <Link href="#" className="flex items-center">
                  <div
                    className={`absolute text-4xl transition-colors duration-100 ease-in-out ${
                      isDarkMode ? "text-[#d9ecff]" : "text-[#033269]"
                    }`}
                  >
                    ❖
                  </div>
                  <div className="text-xl font-semibold ml-9">
                    Cryptech Services
                  </div>
                </Link>
              </div>
              <div className="hidden sm:ml-6 sm:block">
                <div className="flex space-x-4">
                  {navigation.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      aria-current={item.current ? "page" : undefined}
                      className={classNames(
                        item.current
                          ? isDarkMode
                            ? "bg-[#d9ecff] text-gray-900"
                            : "bg-[#0d3269] text-white"
                          : isDarkMode
                          ? "hover:bg-gray-700 hover:text-white"
                          : "hover:bg-gray-200 hover:text-gray-900",
                        "rounded-md px-3 py-2 text-sm font-medium"
                      )}
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
            <div className="absolute inset-y-0 right-0 flex items-center pr-2 sm:static sm:inset-auto sm:ml-6 sm:pr-0">
              {/* Theme toggle button */}
              <Tooltip
                title={
                  isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"
                }
                arrow
              >
                <button
                  type="button"
                  className={`relative flex items-center justify-center w-10 h-10 rounded-full transition-colors duration-300 ease-in-out focus:outline-none ${
                    isDarkMode
                      ? " text-[#b2b3bd] hover:bg-gray-700 "
                      : " text-[#62636c] hover:bg-gray-300 "
                  }`}
                  onClick={toggleTheme}
                >
                  <span className="absolute -inset-1.5" />
                  <span className="sr-only">Toggle theme</span>
                  {isDarkMode ? (
                    <LightModeOutlinedIcon className="h-6 w-6" />
                  ) : (
                    <DarkModeOutlinedIcon className="h-6 w-6" />
                  )}
                </button>
              </Tooltip>
            </div>
          </div>
        </div>

        <DisclosurePanel className="sm:hidden">
          <div className="space-y-1 px-2 pb-3 pt-2">
            {navigation.map((item) => (
              <DisclosureButton
                key={item.name}
                as={Link} // Change DisclosureButton to Link for mobile view
                href={item.href}
                aria-current={item.current ? "page" : undefined}
                className={classNames(
                  item.current
                    ? isDarkMode
                      ? "bg-[#d9ecff] text-gray-900"
                      : "bg-[#0d3269] text-white"
                    : isDarkMode
                    ? "text-gray-300 hover:bg-gray-700 hover:text-white"
                    : "text-gray-900 hover:bg-gray-200 hover:text-gray-900",
                  "block rounded-md px-3 py-2 text-base font-medium"
                )}
              >
                {item.name}
              </DisclosureButton>
            ))}
          </div>
        </DisclosurePanel>
      </Disclosure>
    </CtCustomNavBox>
  );
}
