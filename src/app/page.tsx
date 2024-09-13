import CtThemeLayout from "@/ctlayouts/CtThemeLayout";
import { Typography } from "@mui/material";
import Container from "@mui/material/Container";
import CtCustomTitle from "@/ctlayouts/CtCustomTitle";
import HeroSwipper from "@/components/HeroSwipper";
import CtCustomHeroBox from "@/ctlayouts/CtCustomHeroBox";

export default function Home() {
  return (
    <CtThemeLayout>
      <main>
        <CtCustomHeroBox className="h-[50vh] w-full absolute left-0 right-0 bottom-0 top-0 -z-10">
          {/* <HeroSwipper /> */}
        </CtCustomHeroBox>
        <Container className="relative h-[90vh] max-w-[80rem] !flex items-center justify-center mx-auto z-10">
          <CtCustomTitle
            variant="h6"
            className="flex items-center justify-center flex-col !leading-[5rem]"
          >
            <span className="text-8xl"> ❖ </span> CRYPTECH SERVICES EXHIBITION
          </CtCustomTitle>
        </Container>
      </main>
    </CtThemeLayout>
  );
}
