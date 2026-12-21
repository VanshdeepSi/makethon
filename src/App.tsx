import { useCallback, useLayoutEffect, useState } from "react";
import { initScroll, go, lock } from "./lib/scroll";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import {
  PacManDesktopRail,
  PacManMobileDock,
} from "./components/navigation/PacManScroller";
import DeskPortalLoader from "./components/loader/DeskPortalLoader";
import HeroSection from "./components/hero/HeroSection";
import AboutSection from "./components/sections/AboutSection";
import TracksSection from "./components/sections/TracksSection";
import PrizesSection from "./components/sections/PrizesSection";
import ScheduleSection from "./components/sections/ScheduleSection";
import SponsorsSection from "./components/sections/SponsorsSection";
import FaqSection from "./components/sections/FaqSection";
import PacManWipe from "./components/transitions/PacManWipe";
import GhostChaseDivider from "./components/transitions/GhostChaseDivider";
import HackerPassModal from "./components/modals/HackerPassModal";
export default function App() {
  const [intro, setIntro] = useState(true), [modal, setModal] = useState(false);
  useLayoutEffect(initScroll, []);
  useLayoutEffect(() => {
    if (intro) {
      window.scrollTo(0, 0);
      return lock();
    }
  }, [intro]);
  const finish = useCallback(() => { setIntro(false);
  }, []);
  function replay() {
    go("Hero", () => {
      
      setIntro(true);
    });
  }
  const register = () => setModal(true);
  return (
    <>
      <Navbar {...{ register, replay, intro }} />
      <PacManDesktopRail />
      <PacManMobileDock />
      <main id="smooth-content" inert={intro}>
        <HeroSection {...{ register }} />
        <PacManWipe />
        <AboutSection />
        <TracksSection />
        <GhostChaseDivider />
        <PrizesSection />
        <ScheduleSection />
        <SponsorsSection />
        <FaqSection />
        <Footer {...{ register, replay }} />
      </main>
      {intro && <DeskPortalLoader complete={finish} />}
      {modal && <HackerPassModal close={() => setModal(false)} />}
    </>
  );
}
