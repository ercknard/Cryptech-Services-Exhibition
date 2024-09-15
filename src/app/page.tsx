"use client";
import CtThemeLayout from "@/ctlayouts/CtThemeLayout";
import Hero from "@/sections/Hero";
import News from "@/sections/News";
import Games from "@/sections/Games";
import Feeds from "@/sections/Feeds";
import Footer from "@/sections/Footer";
import CtCustomSection from "@/ctlayouts/CtCustomSection";

export default function Home() {
  return (
    <CtThemeLayout>
      <main>
        <Hero />
        <News />
        <CtCustomSection className="!pb-8 !mt-8">
          <Games />
        </CtCustomSection>
        <Feeds />
        <Footer />
      </main>
    </CtThemeLayout>
  );
}
