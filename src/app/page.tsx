import CtThemeLayout from "@/ctlayouts/CtThemeLayout";
import Hero from "@/sections/Hero";
import News from "@/sections/News";
import Games from "@/sections/Games";
import Feeds from "@/sections/Feeds";
import Footer from "@/sections/Footer";

export default function Home() {
  return (
    <CtThemeLayout>
      <main>
        <Hero />
        <News />
        <Games />
        <Feeds />
        <Footer />
      </main>
    </CtThemeLayout>
  );
}
