import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { AboutSection } from "@/components/AboutSection";
import { MenuHighlights } from "@/components/MenuHighlights";
import { HoursLocation } from "@/components/HoursLocation";
import { Footer } from "@/components/Footer";
import { WhatsAppFloatingButton } from "@/components/WhatsAppFloatingButton";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <AboutSection />
        <MenuHighlights />
        <HoursLocation />
      </main>
      <Footer />
      <WhatsAppFloatingButton />
    </>
  );
}
