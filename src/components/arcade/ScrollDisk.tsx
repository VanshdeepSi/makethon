"use client";

// Ported verbatim from Makeathon prototype src/components/navigation/ScrollDisk.tsx,
// re-themed to Makeathon 9.0's official navy/cobalt/gold palette and auto-hidden below 768px.
import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { goToElement, scrubPage } from "@/lib/scroll";

gsap.registerPlugin(ScrollTrigger);

function Arrow() {
  return (
    <svg aria-hidden="true" viewBox="0 0 12 7" width="14" fill="currentColor">
      <path d="M5 0h2v1h1v1h1v1h1v1h1v1h1v2H0V5h1V4h1V3h1V2h1V1h1Z" />
    </svg>
  );
}

type StopInfo = { id: string; label: string; el: HTMLElement };

export default function ScrollDisk({ intro }: { intro: boolean }) {
  const bar = useRef<HTMLElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const marksHost = useRef<HTMLDivElement>(null);
  const stopsRef = useRef<StopInfo[]>([]);
  const offsets = useRef<number[]>([]);
  const pathname = usePathname();

  useLayoutEffect(() => {
    const el = bar.current!;
    const slider = input.current!;
    const host = marksHost.current!;
    const progress = el.querySelector("b")!;
    const label = el.querySelector("span")!;

    function collectStops(): StopInfo[] {
      const main = document.getElementById("main");
      if (!main) return [];
      const found: StopInfo[] = [];
      const candidates = main.querySelectorAll<HTMLElement>("section[id], div[id='tracks']");
      candidates.forEach((node) => {
        if (found.some((f) => f.id === node.id)) return;
        const heading = node.querySelector("h1, h2");
        const raw = heading?.textContent?.trim() || node.id;
        const short =
          node.id === "hero-section"
            ? "Home"
            : node.id === "about"
              ? "About"
              : node.id === "tracks"
                ? "Tracks"
                : node.id === "prizes"
                  ? "Prizes"
                  : node.id === "schedule"
                    ? "Schedule"
                    : node.id === "apply"
                      ? "Apply"
                      : node.id === "faq"
                        ? "FAQ"
                        : raw.slice(0, 14);
        found.push({ id: node.id, label: short, el: node });
      });
      const footer = document.querySelector<HTMLElement>("footer.footer");
      if (footer) found.push({ id: "finish", label: "Finish", el: footer });
      return found;
    }

    const stops = collectStops();
    stopsRef.current = stops;
    host.querySelectorAll("i").forEach((node) => node.remove());
    const thumb = host.querySelector(".disk-thumb")!;
    const markEls: HTMLElement[] = [];
    for (let i = 0; i < Math.max(0, stops.length - 1); i++) {
      const dot = document.createElement("i");
      host.insertBefore(dot, thumb);
      markEls.push(dot);
    }

    let current = -1;
    let lastPct = -1;

    function update(st: ScrollTrigger) {
      const pct = Math.round(st.progress * 100);
      const section =
        stops.length > 0
          ? Math.max(
              0,
              offsets.current.findLastIndex((y) => y <= window.scrollY + 120),
            )
          : 0;
      const name = stops[section]?.label ?? "Top";
      el.style.setProperty("--travel", String(st.progress));
      slider.value = String(Math.round(st.progress * 10000));
      if (lastPct !== pct || current !== section) {
        label.textContent = name;
        progress.textContent = pct + "%";
        slider.setAttribute("aria-valuetext", name + ", " + pct + "%");
        lastPct = pct;
        current = section;
      }
    }

    function measure(st: ScrollTrigger) {
      const max = Math.max(1, st.end);
      offsets.current = stops.map((s) =>
        Math.min(max, Math.max(0, s.el.getBoundingClientRect().top + window.scrollY)),
      );
      markEls.forEach((mark, i) => {
        const stopY = offsets.current[i + 1] ?? 0;
        mark.style.setProperty("--stop", (100 * stopY) / max + "%");
      });
      update(st);
    }

    const st = ScrollTrigger.create({
      start: 0,
      end: "max",
      onRefresh: measure,
      onUpdate: update,
    });
    const raf = requestAnimationFrame(() => measure(st));
    return () => {
      cancelAnimationFrame(raf);
      st.kill();
    };
  }, [pathname]);

  function step(direction: number) {
    const list = stopsRef.current;
    const ys = offsets.current;
    if (!list.length) return;
    const next =
      direction > 0
        ? ys.findIndex((y) => y > window.scrollY + 24)
        : ys.findLastIndex((y) => y < window.scrollY - 24);
    if (next < 0 || !list[next]) return;
    goToElement(list[next].el);
  }

  return (
    <aside
      ref={bar}
      className="scroll-disk"
      aria-label="Page scroller"
      inert={intro || undefined}
    >
      <button onClick={() => step(-1)} aria-label="Previous section">
        <Arrow />
      </button>
      <div className="disk-track">
        <div className="disk-fill" />
        <div className="disk-marks" ref={marksHost}>
          <div className="disk-thumb">
            <Image src="/smile.svg" alt="" width={22} height={22} unoptimized />
          </div>
        </div>
        <input
          ref={input}
          aria-label="Scroll through sections"
          type="range"
          min="0"
          max="10000"
          defaultValue="0"
          onInput={(e) => scrubPage(e.currentTarget.valueAsNumber / 10000)}
          onKeyDown={(e) => {
            const delta = ["ArrowUp", "ArrowLeft", "PageUp"].includes(e.key)
              ? -1
              : ["ArrowDown", "ArrowRight", "PageDown"].includes(e.key)
                ? 1
                : 0;
            if (delta) {
              e.preventDefault();
              step(delta);
            }
          }}
        />
      </div>
      <button onClick={() => step(1)} aria-label="Next section">
        <Arrow />
      </button>
      <div className="disk-status" aria-hidden="true">
        <span />
        <b />
      </div>
    </aside>
  );
}
