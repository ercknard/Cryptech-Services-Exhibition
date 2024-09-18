"use client";
import CtThemeLayout from "@/ctlayouts/CtThemeLayout";
import Hero from "@/sections/Hero";
import News from "@/sections/News";
import Games from "@/sections/Games";
import Projects from "@/sections/Projects";
import Team from "@/sections/Team";
import Feeds from "@/sections/Feeds";
import Footer from "@/sections/Footer";
import CtCustomSection from "@/ctlayouts/CtCustomSection";
import ScrollToTopButton from "@/components/ScrolltoTop";
import { useTheme } from "@mui/material/styles";

export default function Home() {
  const theme = useTheme(); // Get the current theme

  // Determine the marquee background color based on the theme
  const marqueeBgColor =
    theme.palette.mode === "dark"
      ? theme.palette.secondary.main
      : theme.palette.secondary.main;

  return (
    <CtThemeLayout>
      <ScrollToTopButton />
      <main>
        <div className="hero">
          <Hero />
        </div>
        <News />
        <CtCustomSection className="!pb-8 !mt-8">
          <Games />
        </CtCustomSection>
        <div className="projects !pb-8">
          <Projects />
        </div>
        <CtCustomSection className="!pb-8">
          <Team />
        </CtCustomSection>
        <Feeds />
        <Footer />
      </main>
    </CtThemeLayout>
  );
}
