import CtThemeLayout from "@/ctlayouts/CtThemeLayout";
import { Typography } from "@mui/material";
import Container from "@mui/material/Container";
import CtCustomTitle from "@/ctlayouts/CtCustomTitle";
import HeroSwipper from "@/components/HeroSwipper";
import CtCustomHeroBox from "@/ctlayouts/CtCustomHeroBox";
import Footer from "@/sections/Footer";

export default function Home() {
  return (
    <CtThemeLayout>
      <main>
        <CtCustomHeroBox className="h-[50vh] w-full absolute" />
        {/* <HeroSwipper /> */}
        <Container className="relative min-h-[50vh] max-w-7xl !flex items-center justify-center mx-auto z-10">
          <CtCustomTitle
            variant="h6"
            className="flex items-center justify-center flex-col !leading-[5rem] transition-colors duration-100 ease-in-out"
          >
            <span className="text-8xl"> ❖ </span> CRYPTECH SERVICES EXHIBITION
          </CtCustomTitle>
        </Container>
        <Footer />
      </main>
    </CtThemeLayout>
  );
}
