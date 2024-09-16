"use client";
import React, { Component } from "react";
import Image from "next/image";
import Link from "next/link"; // Import Link from next/link
import CtCustomFooterBox from "@/ctlayouts/CtCustomFooter";
import CtCustomLinks from "@/ctlayouts/CtCustomLinks";

type Props = {};

type State = {};

export default class Footer extends Component<Props, State> {
  state = {};

  render() {
    const currentYear: number = new Date().getFullYear();

    return (
      <CtCustomFooterBox>
        <footer className="px-4 lg:px-8 relative z-20 mt-8">
          <div className="mx-auto w-full max-w-7xl py-6 lg:py-8">
            <div className="md:flex md:justify-between">
              <div className="mb-6 md:mb-0 lg:w-[50%] w-full">
                <Link href="#" className="flex items-center">
                  <Image
                    width="100"
                    height="100"
                    className="h-8 w-auto"
                    src="/images/ctlogo.png"
                    alt="Your Company"
                  />
                  <span className="ml-2 self-center text-2xl font-semibold whitespace-nowrap">
                    Cryptech Services
                  </span>
                </Link>
                <div className="ml-2 self-center text-base mt-4 text-gray-400">
                  Cryptech Services exhibition presents a comprehensive showcase
                  of its diverse projects, highlighting innovations in
                  cryptocurrency, gaming and blockchain technology.
                </div>
              </div>
              <div className="grid grid-cols-2 gap-8 sm:gap-8 sm:grid-cols-3">
                <div>
                  <h2 className="mb-6 text-sm font-semibold uppercase">
                    Game Servers
                  </h2>
                  <ul className="text-gray-400 font-medium">
                    <li className="mb-4">
                      <Link
                        href="https://cryptechtest.xyz/"
                        className="hover:underline"
                      >
                        <CtCustomLinks>CryptechTest</CtCustomLinks>
                      </Link>
                    </li>
                    <li className="mb-4">
                      <Link
                        href="https://cryptechcraft.xyz/"
                        className="hover:underline"
                      >
                        <CtCustomLinks>CryptechCraft</CtCustomLinks>
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="https://pz.scc.tips/"
                        className="hover:underline"
                      >
                        <CtCustomLinks>Zomboid on SCC.Tips</CtCustomLinks>
                      </Link>
                    </li>
                  </ul>
                </div>
                <div>
                  <h2 className="mb-6 text-sm font-semibold uppercase">
                    Projects
                  </h2>
                  <ul className="text-gray-400 font-medium">
                    <li className="mb-4">
                      <Link
                        href="https://play.google.com/store/apps/details?id=com.metrimask_mobile"
                        className="hover:underline"
                      >
                        <CtCustomLinks>Metrimask Mobile</CtCustomLinks>
                      </Link>
                    </li>
                    <li className="mb-4">
                      <Link
                        href="https://metrix.place/"
                        className="hover:underline"
                      >
                        <CtCustomLinks>metrix.place</CtCustomLinks>
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="https://metrixlgp.finance/"
                        className="hover:underline"
                      >
                        <CtCustomLinks>Metrix LGP</CtCustomLinks>
                      </Link>
                    </li>
                  </ul>
                </div>
                <div>
                  <h2 className="mb-6 text-sm font-semibold uppercase">
                    Follow us
                  </h2>
                  <ul className="text-gray-400 font-medium">
                    <li className="mb-4">
                      <Link
                        href="https://github.com/Cryptech-Services"
                        className="hover:underline"
                      >
                        <CtCustomLinks>Github</CtCustomLinks>
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="https://discord.gg/SuJta8WXuQ"
                        className="hover:underline"
                      >
                        <CtCustomLinks>Discord</CtCustomLinks>
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <hr className="my-6 sm:mx-auto border-gray-700 lg:my-8" />
            <div className="sm:flex sm:items-center sm:justify-between">
              <span className="text-sm sm:text-center">
                © {currentYear}{" "}
                <Link href="#" className="hover:underline">
                  Cryptech Services
                </Link>
                . All Rights Reserved.
              </span>
            </div>
          </div>
        </footer>
      </CtCustomFooterBox>
    );
  }
}
