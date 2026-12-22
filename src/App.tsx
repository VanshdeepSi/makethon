import { useCallback, useLayoutEffect, useState } from "react";
import { initScroll, go, lock } from "./lib/scroll";
import Navbar from "./components/layout/Navbar";
import ScrollDisk from "./components/navigation/ScrollDisk";
import Footer from "./components/layout/Footer";
import DeskPortalLoader from "./components/loader/DeskPortalLoader";
import HeroSection from "./components/hero/HeroSection";
import AboutSection from "./components/sections/AboutSection";
import TracksSection from "./components/sections/TracksSection";
import FileTransfer from "./components/transitions/FileTransfer";
import Launch from "./components/transitions/Launch";
import PrizesSection from "./components/sections/PrizesSection";
import ScheduleSection from "./components/sections/ScheduleSection";
import SponsorsSection from "./components/sections/SponsorsSection";
import FaqSection from "./components/sections/FaqSection";
import HackerPassModal from "./components/modals/HackerPassModal";
export default function App() {
  const [intro, setIntro] = useState(true),
    [passTrack, setPassTrack] = useState<string | null>(null);
  useLayoutEffect(initScroll, []);
  useLayoutEffect(() => {
    if (intro) {
      window.scrollTo(0, 0);
      return lock();
    }
  }, [intro]);
  const finish = useCallback(() => setIntro(false), []);
  function replay() {
    go("Hero", () => setIntro(true));
  }
  const register = () => setPassTrack("");
  return (
    <>
      <Navbar {...{ register, replay, intro }} />
      <ScrollDisk intro={intro} />
      <main id="smooth-content" inert={intro}>
        <HeroSection {...{ register }} />
        <AboutSection />
        <FileTransfer />
        <TracksSection register={setPassTrack} />
        <Launch />
        <PrizesSection />
        <ScheduleSection />
        <SponsorsSection />
        <FaqSection />
        <Footer {...{ register, replay }} />
      </main>
      {intro && <DeskPortalLoader complete={finish} />}
      {passTrack !== null && (
        <HackerPassModal track={passTrack} close={() => setPassTrack(null)} />
      )}
    </>
  );
}
