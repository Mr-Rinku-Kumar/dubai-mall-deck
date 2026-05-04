import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import WhySection from "./components/WhySection";
import RetailSection from "./components/RetailSection";
import LuxurySection from "./components/LuxurySection";
import DiningSection from "./components/DiningSection";
import EntertainmentSection from "./components/EntertainmentSection";
import EventsSection from "./components/EventsSection";
import LeasingSection from "./components/LeasingSection";
import SponsorshipSection from "./components/SponsorshipSection";
import VenuesSection from "./components/VenuesSection";
import ContactSection from "./components/ContactSection";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <WhySection />
        <RetailSection />
        <LuxurySection />
        <DiningSection />
        <EntertainmentSection />
        <EventsSection />
        <LeasingSection />
        <SponsorshipSection />
        <VenuesSection />
        <ContactSection />
      </main>
    </>
  );
}
