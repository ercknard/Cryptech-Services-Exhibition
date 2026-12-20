"use client";

import React from "react";
import {
  Disclosure,
  DisclosureButton,
  DisclosurePanel,
} from "@headlessui/react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import DarkModeOutlinedIcon from "@mui/icons-material/DarkModeOutlined";
import LightModeOutlinedIcon from "@mui/icons-material/LightModeOutlined";
import ArrowOutwardRounded from "@mui/icons-material/ArrowOutwardRounded";
import CtCustomNavBox from "@/ctlayouts/CtCustomNavBox";
import { Tooltip } from "@mui/material";
import Link from "next/link";

const navigation = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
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
      <Disclosure as="nav" className="relative z-20 lg:px-8">
        <div className="mx-auto w-full px-4 lg:px-0">
          <div className="relative flex h-16 items-center justify-between">
            {/* Mobile Menu Button */}
            <div className="absolute inset-y-0 left-0 flex items-center sm:hidden">
              <DisclosureButton
                className={classNames(
                  "group relative inline-flex items-center justify-center rounded-md p-2 transition-colors focus:outline-none focus:ring-2 focus:ring-inset",
                  isDarkMode
                    ? "text-gray-300 hover:bg-gray-800 focus:ring-gray-400"
                    : "text-gray-700 hover:bg-gray-100 focus:ring-gray-500",
                )}
              >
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

            {/* Brand + Desktop Navigation */}
            <div className="flex flex-1 items-center justify-center sm:items-stretch sm:justify-between">
              {/* Personal Brand */}
              <div className="flex flex-shrink-0 items-center">
                <Link
                  href="#home"
                  className="group flex items-center gap-2"
                  onClick={() => close()}
                >
                  <span
                    className="font-semibold text-2xl transition-colors duration-200"
                    style={{
                      color: isDarkMode ? "#d9ecff" : "#033269",
                    }}
                  >
                    J<span className="text-primary">.</span>
                  </span>

                  <span
                    className={classNames(
                      "text-lg font-bold tracking-tight transition-colors duration-200",
                      isDarkMode
                        ? "text-white group-hover:text-[#d9ecff]"
                        : "text-gray-900 group-hover:text-[#033269]",
                    )}
                  >
                    JOSHUA MANESE
                  </span>
                </Link>
              </div>

              {/* Desktop Navigation */}
              <div className="hidden sm:ml-6 sm:flex sm:items-center">
                <div className="flex items-center space-x-1">
                  {navigation.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      className={classNames(
                        "rounded-md px-4 py-2 text-sm font-semibold transition-all duration-200",
                        isDarkMode
                          ? "text-gray-300 hover:bg-gray-800 hover:text-white"
                          : "text-gray-600 hover:bg-gray-100 hover:text-gray-950",
                      )}
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Theme Toggle */}
            <div className="absolute inset-y-0 right-0 flex items-center pr-2 sm:static sm:inset-auto sm:ml-6 sm:pr-0">
              <Tooltip
                title={
                  isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"
                }
                arrow
              >
                <button
                  type="button"
                  aria-label="Toggle color theme"
                  className={classNames(
                    "relative flex h-10 w-10 items-center justify-center rounded-full transition-all duration-300 focus:outline-none focus:ring-2",
                    isDarkMode
                      ? "text-[#b2b3bd] hover:bg-gray-800 focus:ring-gray-500"
                      : "text-gray-600 hover:bg-gray-200 focus:ring-gray-400",
                  )}
                  onClick={toggleTheme}
                >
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

        {/* Mobile Navigation */}
        <DisclosurePanel className="sm:hidden">
          <div
            className={classNames(
              "space-y-1 border-t px-3 pb-4 pt-3",
              isDarkMode
                ? "border-gray-800 bg-gray-950"
                : "border-gray-200 bg-white",
            )}
          >
            {navigation.map((item, index) => (
              <DisclosureButton
                key={item.name}
                as={Link}
                href={item.href}
                className={classNames(
                  "flex items-center justify-between rounded-md px-3 py-3 text-sm font-semibold transition-colors",
                  isDarkMode
                    ? "text-gray-300 hover:bg-gray-800 hover:text-white"
                    : "text-gray-700 hover:bg-gray-100 hover:text-gray-950",
                )}
              >
                {item.name}

                <ArrowOutwardRounded
                  sx={{
                    fontSize: 16,
                    color: isDarkMode ? "#9ca3af" : "#6b7280",
                  }}
                />
              </DisclosureButton>
            ))}
          </div>
        </DisclosurePanel>
      </Disclosure>
    </CtCustomNavBox>
  );
}
