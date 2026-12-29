import Nav, { StickyBar } from "@/components/Nav";
import Hero from "@/components/Hero";
import Stay from "@/components/Stay";
import Journeys from "@/components/Journeys";
import { Hosts, Practicalities, Table } from "@/components/Editorial";
import Seasons from "@/components/Seasons";
import Enquiry from "@/components/Enquiry";
import Footer from "@/components/Footer";
import Motion from "@/components/Motion";

export default function Home() {
  return (
    <div id="top">
      <a
        href="#stay"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-clay focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-paper"
      >
        Skip to content
      </a>
      <Nav />
      <main>
        <Hero />
        <Stay />
        <Journeys />
        <Table />
        <Hosts />
        <Seasons />
        <Practicalities />
        <Enquiry />
      </main>
      <Footer />
      <StickyBar />
      <Motion />
    </div>
  );
}
