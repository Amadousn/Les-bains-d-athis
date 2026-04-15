import { Actualites } from "@/components/actualites";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { Horaires } from "@/components/horaires";
import { Marquee } from "@/components/marquee";
import { Navbar } from "@/components/navbar";
import { Rituels } from "@/components/rituels";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Marquee />
        <Rituels />
        <Horaires />
        <Actualites />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
