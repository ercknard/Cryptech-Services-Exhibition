import CtThemeLayout from "@/ctlayouts/CtThemeLayout";
import Hero from "@/sections/Hero";
import News from "@/sections/News";
import Footer from "@/sections/Footer";

export default function Home() {
  return (
    <CtThemeLayout>
      <main>
        <Hero />
        <News />
        <Footer />
      </main>
    </CtThemeLayout>
  );
}
