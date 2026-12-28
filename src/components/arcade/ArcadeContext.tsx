"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import { initScroll, lock, refreshScroll, scrollToTopImmediate } from "@/lib/scroll";

type ArcadeContextValue = {
  intro: boolean;
  introPainted: boolean;
  markIntroPainted: () => void;
  finishIntro: () => void;
  replayIntro: () => void;
};

const ArcadeContext = createContext<ArcadeContextValue>({
  intro: false,
  introPainted: false,
  markIntroPainted: () => {},
  finishIntro: () => {},
  replayIntro: () => {},
});

export function useArcade() {
  return useContext(ArcadeContext);
}

export function ArcadeProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  // Active from frame 0 in SSR HTML on "/" only; skips subpages.
  const [introOpen, setIntroOpen] = useState(() => pathname === "/");
  const [introPainted, setIntroPainted] = useState(false);
  const pendingReplay = useRef(false);
  const prevPath = useRef(pathname);

  const intro = introOpen && pathname === "/";

  // Sample real display paint intervals without injecting inline <script> into <head>
  useEffect(() => {
    const win = window as Window & { introFrames?: number[] };
    win.introFrames = [];
    let raf = 0;
    function sample(now: number) {
      if (win.introFrames && win.introFrames.push(now) < 7) {
        raf = requestAnimationFrame(sample);
      }
    }
    raf = requestAnimationFrame(sample);
    return () => cancelAnimationFrame(raf);
  }, []);

  // Initialize smooth scrolling runtime once
  useLayoutEffect(() => {
    return initScroll();
  }, []);

  // Always reset scroll cleanly to top: 0 on route navigation (unless targeting a #hash)
  useLayoutEffect(() => {
    if (prevPath.current !== pathname) {
      prevPath.current = pathname;
      if (!window.location.hash) {
        scrollToTopImmediate();
      }
      requestAnimationFrame(() => refreshScroll());
    }
  }, [pathname]);

  // Launch replay if triggered from a subpage right after "/" mounts
  useLayoutEffect(() => {
    if (pathname === "/" && pendingReplay.current) {
      pendingReplay.current = false;
      scrollToTopImmediate();
      const id = requestAnimationFrame(() => {
        setIntroPainted(false);
        setIntroOpen(true);
      });
      return () => cancelAnimationFrame(id);
    }
  }, [pathname]);

  // Lock page scrolling while CRT intro is active
  useLayoutEffect(() => {
    if (intro) {
      scrollToTopImmediate();
      return lock();
    }
  }, [intro]);

  const markIntroPainted = useCallback(() => {
    setIntroPainted(true);
  }, []);

  const finishIntro = useCallback(() => {
    setIntroOpen(false);
    setIntroPainted(false);
  }, []);

  const replayIntro = useCallback(() => {
    if (introOpen && pathname === "/") return;
    if (pathname === "/") {
      scrollToTopImmediate();
      setIntroPainted(false);
      setIntroOpen(true);
    } else {
      pendingReplay.current = true;
      router.push("/", { scroll: false });
    }
  }, [introOpen, pathname, router]);

  return (
    <ArcadeContext.Provider
      value={{
        intro,
        introPainted,
        markIntroPainted,
        finishIntro,
        replayIntro,
      }}
    >
      {children}
    </ArcadeContext.Provider>
  );
}
