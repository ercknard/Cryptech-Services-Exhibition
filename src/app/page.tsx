import ThemeLayout from "@/layout/Layout";
import Paper from "@mui/material/Paper";
import { Typography } from "@mui/material";
import Container from "@mui/material/Container";
import TitleEffect from "@/layout/TitleEffect";
import HeroSwipper from "@/components/HeroSwipper";

export default function Home() {
  return (
    <ThemeLayout>
      <main>
        {/* <div className="h-[50vh] w-[50vw] absolute left-0 right-0">
          <HeroSwipper />
        </div> */}
        <Container className="relative h-screen max-w-[80rem] !flex items-center justify-center mx-auto z-10">
          <TitleEffect
            variant="h6"
            className="flex items-center justify-center flex-col !leading-[5rem]"
          >
            <span className="text-8xl"> ❖ </span> CRYPTECH SERVICES EXHIBITION
          </TitleEffect>
        </Container>
      </main>
    </ThemeLayout>
  );
}
