import { useLayoutEffect, useRef, useState } from "react";
import { RotateCcw, VolumeX, Volume2, Menu, X } from "lucide-react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { go, anchor, sections, lock } from "../../lib/scroll";
import { toggleAudio } from "../../lib/audio";
export type Actions = { register: () => void; replay: () => void };
export function Emblem() {
  return (
    <img
      className="emblem"
      width="36"
      height="40"
      src="/mlsc.webp"
      alt="MLSC TIET"
    />
  );
}
export default function Navbar({
  register,
  replay,
  intro,
}: Actions & { intro: boolean }) {
  const header = useRef<HTMLElement>(null),
    drawer = useRef<HTMLDialogElement>(null),
    [sound, setSound] = useState(false),
    [menu, setMenu] = useState(false);
  useLayoutEffect(() => {
    const el = header.current!,
      meter = el.querySelector("i")!,
      links = el.querySelectorAll("nav a");
    const regions = [
      ...document.querySelectorAll<HTMLElement>("main > [data-surface]"),
    ];
    function update(st: ScrollTrigger) {
      meter.style.clipPath = "inset(0 " + (1 - st.progress) * 100 + "% 0 0)";
      const active =
        regions.findLast((e) => e.getBoundingClientRect().top <= 80) ??
        regions[0];
      el.dataset.theme = active.dataset.surface;
      links.forEach((a) => {
        if (a.getAttribute("href") === "#" + active.id) {
          if (!a.hasAttribute("aria-current"))
            a.setAttribute("aria-current", "location");
        } else a.removeAttribute("aria-current");
      });
    }
    const st = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: update,
      onRefresh: update,
    });
    update(st);
    return () => st.kill();
  }, []);
  useLayoutEffect(() => {
    if (menu) {
      const d = drawer.current!;
      d.showModal();
      const unlock = lock();
      const onResize = () => {
        if (innerWidth >= 1024) setMenu(false);
      };
      addEventListener("resize", onResize);
      return () => {
        removeEventListener("resize", onResize);
        d.close();
        unlock();
      };
    }
  }, [menu]);
  function act(fn: () => void) {
    if (menu) {
      setMenu(false);
      requestAnimationFrame(fn);
    } else fn();
  }
  const links = (
    <nav>
      {sections.slice(1).map((name) => (
        <a
          href={"#" + anchor(name)}
          key={name}
          onClick={(e) => {
            e.preventDefault();
            act(() => go(name));
          }}
        >
          {name}
        </a>
      ))}
    </nav>
  );
  const controls = (
    <>
      <button className="sound" onClick={() => setSound(toggleAudio())}>
        {sound ? <Volume2 size={17} /> : <VolumeX size={17} />} SFX:{" "}
        {sound ? "ON" : "OFF"}
      </button>
      <button
        className="replay"
        title="Replay intro"
        aria-label="Replay intro"
        onClick={() => act(replay)}
      >
        <RotateCcw size={18} />
        {menu && " REPLAY INTRO"}
      </button>
    </>
  );
  return (
    <header ref={header} className="fixed top-0 inset-x-0 z-50" inert={intro}>
      <i aria-hidden="true" />
      <div className="identity">
        <button
          className="brand"
          onClick={() => go("Hero")}
          aria-label="MAKEATHON 9.0 home"
        >
          <Emblem />
          <span>MAKEATHON 9.0</span>
        </button>
        {!menu && controls}
      </div>
      {links}
      <div className="toolbar">
        <button className="switch" onClick={register}>
          REGISTER
        </button>
        <button
          className="menu"
          onClick={() => setMenu(true)}
          aria-label="Open menu"
        >
          <Menu />
        </button>
      </div>
      <a
        className="ribbon"
        href="https://mlh.io"
        aria-label="MLH Official 2027 Season"
      >
        <img src="/mlh.svg" alt="MLH Official 2027 Season" />
      </a>
      <dialog
        ref={drawer}
        className="drawer blueprint"
        aria-label="Navigation"
        onCancel={() => setMenu(false)}
      >
        <button onClick={() => setMenu(false)} aria-label="Close menu">
          <X size={32} />
        </button>
        {links}
        <div className="flex gap-6">{menu && controls}</div>
      </dialog>
    </header>
  );
}
