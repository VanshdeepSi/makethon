"use client";

// Unified museum-grade Pac-Man arcade scroll bezel welded flush at top: 0
// above the sticky navbar (22px desktop / 18px mobile, zero overlap with MLH badge,
// zero SFX). Features: 4-frame scroll-driven chomp + velocity golden afterglow,
// evenly spaced pellets + 3 pulsing power pellets, 2 pixel bonus fruits (Cherry +100,
// Strawberry +300), 4 living 2-frame ghosts with dynamic Pac-Man-tracking pupils,
// frightened indigo mode + zipping disembodied eyes on chomp, hit-freeze + 6-frame
// pixel melt + starburst GAME OVER finale, and a 650ms green→cyan→cobalt rail reboot
// + reverse pixel-reassembly + 3 invincibility blinks + 1UP • REVIVED! banner.
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { reduce } from "@/lib/scroll";

type GhostCfg = {
  id: string;
  color: string;
  frac: number;
  powerFrac: number | null;
  points: number;
};

type FruitCfg = {
  id: "cherry" | "strawberry";
  frac: number;
  points: number;
};

const GHOSTS: GhostCfg[] = [
  { id: "pinky", color: "#F472B6", frac: 0.24, powerFrac: 0.16, points: 200 },
  { id: "inky", color: "#38BDF8", frac: 0.51, powerFrac: 0.43, points: 400 },
  { id: "clyde", color: "#FB923C", frac: 0.77, powerFrac: 0.69, points: 800 },
  { id: "blinky", color: "#EF4444", frac: 0.975, powerFrac: null, points: 0 },
];

const POWER_FRACS = [0.16, 0.43, 0.69];

const FRUITS: FruitCfg[] = [
  { id: "cherry", frac: 0.35, points: 100 },
  { id: "strawberry", frac: 0.61, points: 300 },
];

const STAR_OFFSETS = [
  [-13, -8],
  [-5, -10],
  [5, -10],
  [13, -6],
  [13, 6],
  [5, 10],
  [-5, 10],
  [-13, 6],
];

function PacManSprite() {
  return (
    <svg
      className="pac-sprite"
      viewBox="0 0 13 13"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {/* Frame 0: closed round circle */}
      <g className="pac-f0" fill="#FACC15">
        <path d="M4 0h5v1h2v1h1v2h1v5h-1v2h-1v1h-2v1H4v-1H2v-1H1v-2H0V4h1V2h1V1h2z" />
        <rect x="6" y="2" width="2" height="2" fill="#040712" />
      </g>
      {/* Frame 1 & 3: narrow half-open mouth */}
      <g className="pac-f1" fill="#FACC15">
        <path d="M4 0h5v1h2v1h1v2h-2v1H8v1H6v1h2v1h2v1h2v2h-1v1h-2v1H4v-1H2v-1H1v-2H0V4h1V2h1V1h2z" />
        <rect x="6" y="2" width="2" height="2" fill="#040712" />
      </g>
      {/* Frame 2: wide-open classic wedge */}
      <g className="pac-f2" fill="#FACC15">
        <path d="M4 0h5v1h2v1h1v1h-2v1H8v1H7v1H5v1h2v1h1v1h2v1h2v1h-1v1h-2v1H4v-1H2v-1H1v-2H0V4h1V2h1V1h2z" />
        <rect x="5" y="2" width="2" height="2" fill="#040712" />
      </g>
    </svg>
  );
}

function GhostSprite({ color }: { color: string }) {
  return (
    <svg
      className="pac-ghost-svg"
      viewBox="0 0 14 14"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {/* Skirt frame A */}
      <g className="ghost-body ghost-f0" fill={color}>
        <path d="M4 0h6v1h2v2h1v3h1v8h-2v-2h-2v2H8v-2H6v2H4v-2H2v2H0V6h1V3h1V1h2z" />
      </g>
      {/* Skirt frame B */}
      <g className="ghost-body ghost-f1" fill={color}>
        <path d="M4 0h6v1h2v2h1v3h1v6h-1v2h-2v-2h-1v2H8v-2H6v2H5v-2H3v2H1v-2H0V6h1V3h1V1h2z" />
      </g>
      {/* Normal eyes with directional pupils tracking Pac-Man */}
      <g className="ghost-eyes-normal">
        <path fill="#ffffff" d="M2 4h4v4H2zm6 0h4v4H8z" />
        <g className="ghost-pupils" fill="#0f172a">
          <rect x="3" y="5" width="2" height="2" />
          <rect x="9" y="5" width="2" height="2" />
        </g>
      </g>
      {/* Frightened indigo face with zigzag mouth */}
      <g className="ghost-eyes-fright">
        <path fill="#f8fafc" d="M4 5h2v2H4zm4 0h2v2H8z" />
        <path
          fill="#f8fafc"
          d="M2 10h1v-1h2v1h2v-1h2v1h2v-1h1v2h-1v-1H9v1H7v-1H5v1H3v-1H2z"
        />
      </g>
    </svg>
  );
}

function CherrySprite() {
  return (
    <svg viewBox="0 0 12 12" shapeRendering="crispEdges" aria-hidden="true">
      <path fill="#22c55e" d="M6 1h3v1H7v2H6v1H5V3h1V2h0zm0 2h2v1H7v1H6z" />
      <rect x="2" y="6" width="4" height="4" fill="#ef4444" />
      <rect x="3" y="7" width="1" height="1" fill="#ffffff" />
      <rect x="6" y="7" width="4" height="4" fill="#dc2626" />
      <rect x="7" y="8" width="1" height="1" fill="#ffffff" />
      <path fill="#991b1b" d="M2 10h4v1H2zm4 1h4v1H6z" />
    </svg>
  );
}

function StrawberrySprite() {
  return (
    <svg viewBox="0 0 12 12" shapeRendering="crispEdges" aria-hidden="true">
      <path fill="#22c55e" d="M3 1h2v1h2V1h2v2H3z" />
      <rect x="5" y="0" width="2" height="2" fill="#4ade80" />
      <path fill="#ef4444" d="M2 3h8v4H9v2H8v1H7v1H5v-1H4V9H3V7H2z" />
      <path fill="#fde68a" d="M3 4h1v1H3zm3 0h1v1H6zm2 1h1v1H8zM4 6h1v1H4zm3 1h1v1H7zM5 8h1v1H5z" />
    </svg>
  );
}

function FlyingEyesSprite() {
  return (
    <svg viewBox="0 0 14 8" shapeRendering="crispEdges" aria-hidden="true">
      <path fill="#ffffff" d="M1 1h4v5H1zm7 0h4v5H8z" />
      <path fill="#2563eb" d="M2 2h2v2H2zm7 0h2v2H9z" />
    </svg>
  );
}

function MiniGhost({ color }: { color: string }) {
  return (
    <svg
      className="pac-mini-ghost"
      viewBox="0 0 14 14"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <path
        fill={color}
        d="M4 0h6v1h2v2h1v3h1v8h-2v-2h-2v2H8v-2H6v2H4v-2H2v2H0V6h1V3h1V1h2z"
      />
      <path fill="#fff" d="M2 4h4v4H2zm6 0h4v4H8z" />
      <path fill="#0f172a" d="M3 5h2v2H3zm6 0h2v2H9z" />
    </svg>
  );
}

export function PacManCorridor() {
  const pathname = usePathname();
  const rootRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const pelletsRef = useRef<HTMLDivElement>(null);
  const pacmanRef = useRef<HTMLDivElement>(null);
  const burstRef = useRef<HTMLDivElement>(null);
  const eyesZipRef = useRef<HTMLDivElement>(null);
  const scorePopRef = useRef<HTMLSpanElement>(null);
  const ghostRefs = useRef<(HTMLDivElement | null)[]>([]);
  const fruitRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const root = rootRef.current;
    const track = trackRef.current;
    const pelletsHost = pelletsRef.current;
    const pacman = pacmanRef.current;
    const burst = burstRef.current;
    const eyesZip = eyesZipRef.current;
    const scorePop = scorePopRef.current;
    if (
      !root ||
      !track ||
      !pelletsHost ||
      !pacman ||
      !burst ||
      !eyesZip ||
      !scorePop
    ) {
      return;
    }

    let trackW = 1;
    let maxScroll = 0;
    let lastP = -1;
    let prevP = -1;
    let prevScrollY = window.scrollY;
    let facingLeft = false;
    let state: "alive" | "freeze" | "dying" | "dead" | "reviving" = "alive";
    let stateTimer = 0;
    let subTimer = 0;
    let popTimer = 0;
    let eyesTimer = 0;
    let fastTimer = 0;
    let raf = 0;
    let dots: { frac: number; el: HTMLSpanElement; eaten: boolean }[] = [];
    let powers: { frac: number; el: HTMLSpanElement; eaten: boolean }[] = [];
    const eatenGhosts = [false, false, false, false];
    const eatenFruits = [false, false];
    let spriteHalf = 7;

    function clearTransientEffects() {
      clearTimeout(popTimer);
      clearTimeout(eyesTimer);
      scorePop?.classList.remove("is-popping");
      eyesZip?.classList.remove("is-zipping");
    }

    function triggerScorePop(points: number, xPx: number) {
      if (reduce.matches || !scorePop) return;
      scorePop.textContent = `+${points}`;
      const clampedX = Math.max(26, Math.min(trackW - 26, xPx));
      scorePop.style.left = `${clampedX.toFixed(1)}px`;
      scorePop.classList.remove("is-popping");
      void scorePop.offsetWidth;
      scorePop.classList.add("is-popping");
      clearTimeout(popTimer);
      popTimer = window.setTimeout(() => {
        scorePop.classList.remove("is-popping");
      }, 650);
    }

    function triggerEyesZip(startX: number) {
      if (reduce.matches || !eyesZip) return;
      eyesZip.style.left = `${startX.toFixed(1)}px`;
      eyesZip.classList.remove("is-zipping");
      void eyesZip.offsetWidth;
      eyesZip.classList.add("is-zipping");
      clearTimeout(eyesTimer);
      eyesTimer = window.setTimeout(() => {
        eyesZip.classList.remove("is-zipping");
      }, 440);
    }

    function setState(next: typeof state) {
      state = next;
      root!.dataset.state = next;
      if (next === "freeze" || next === "dying" || next === "dead") {
        clearTransientEffects();
      }
    }

    function ghostPosX(frac: number) {
      return Math.min(trackW - spriteHalf - 8, Math.max(spriteHalf + 8, frac * trackW));
    }

    function buildPellets() {
      if (!pelletsHost || !track) return;
      pelletsHost.innerHTML = "";
      dots = [];
      powers = [];
      const mobile = window.innerWidth < 768;
      spriteHalf = mobile ? 6 : 7;
      const spacing = mobile ? 18 : 22;
      const padL = mobile ? 14 : 18;
      const padR = mobile ? 16 : 20;
      const usable = Math.max(0, trackW - padL - padR);

      // Avoid placing regular dots under power pellets, fruits, or ghosts
      const avoidXs: number[] = [];
      for (const pf of POWER_FRACS) {
        const px = pf * trackW;
        avoidXs.push(px);
        const el = document.createElement("span");
        el.className = "pac-power";
        el.style.left = `${px.toFixed(1)}px`;
        pelletsHost.appendChild(el);
        powers.push({ frac: pf, el, eaten: false });
      }
      for (const fr of FRUITS) {
        avoidXs.push(fr.frac * trackW);
      }
      for (const g of GHOSTS) {
        avoidXs.push(ghostPosX(g.frac));
      }

      const count = Math.floor(usable / spacing);
      for (let i = 0; i <= count; i++) {
        const px = padL + (count > 0 ? (i / count) * usable : 0);
        if (avoidXs.some((ax) => Math.abs(px - ax) < (mobile ? 11 : 13))) continue;
        const frac = trackW > 0 ? px / trackW : 0;
        const el = document.createElement("span");
        el.className = "pac-dot";
        el.style.left = `${px.toFixed(1)}px`;
        pelletsHost.appendChild(el);
        dots.push({ frac, el, eaten: false });
      }

      // Position fruits and ghosts cleanly inside warp-tunnel safe inset
      FRUITS.forEach((fr, idx) => {
        const el = fruitRefs.current[idx];
        if (el) el.style.left = `${(fr.frac * trackW).toFixed(1)}px`;
      });
      GHOSTS.forEach((g, idx) => {
        const el = ghostRefs.current[idx];
        if (el) el.style.left = `${ghostPosX(g.frac).toFixed(1)}px`;
      });
    }

    function paint() {
      raf = 0;
      const scrollable = maxScroll > 40;
      const sy = window.scrollY;
      const rawP = scrollable ? Math.max(0, Math.min(1, sy / maxScroll)) : 0;
      const isInitial = prevP < 0;
      const dy = Math.abs(sy - prevScrollY);
      prevScrollY = sy;

      // Velocity-reactive golden afterglow when scrolling quickly
      if (!isInitial && !reduce.matches && dy > 24 && state === "alive") {
        pacman!.dataset.fast = "true";
        clearTimeout(fastTimer);
        fastTimer = window.setTimeout(() => {
          delete pacman!.dataset.fast;
        }, 160);
      }

      // Flip facing direction matching scroll direction
      if (!isInitial && Math.abs(rawP - prevP) > 0.0001) {
        facingLeft = rawP < prevP;
        pacman!.dataset.dir = facingLeft ? "left" : "right";
      } else if (isInitial) {
        pacman!.dataset.dir = "right";
      }

      const minX = spriteHalf + 8;
      const blinkyX = ghostPosX(GHOSTS[3].frac);
      const xPx = minX + rawP * Math.max(0, blinkyX - minX);

      if (rawP !== lastP || isInitial) {
        const flip = facingLeft ? " scaleX(-1)" : "";
        pacman!.style.transform = `translate3d(${xPx.toFixed(1)}px, -50%, 0)${flip}`;

        // 4-frame ping-pong chomp strictly synced to scroll distance (0-1-2-1)
        const cycle = Math.floor(xPx / 9) % 4;
        const frame = reduce.matches ? 2 : cycle === 3 ? 1 : cycle;
        pacman!.dataset.frame = String(frame);

        const pacFrac = trackW > 0 ? xPx / trackW : rawP;

        // Pellets & power pellets
        for (let i = 0; i < dots.length; i++) {
          const d = dots[i];
          const eaten = pacFrac >= d.frac - 0.003;
          if (eaten !== d.eaten) {
            d.eaten = eaten;
            d.el.toggleAttribute("data-eaten", eaten);
          }
        }
        for (let i = 0; i < powers.length; i++) {
          const pw = powers[i];
          const eaten = pacFrac >= pw.frac - 0.004;
          if (eaten !== pw.eaten) {
            pw.eaten = eaten;
            pw.el.toggleAttribute("data-eaten", eaten);
          }
        }

        // Bonus Fruits (+100 Cherry, +300 Strawberry)
        for (let i = 0; i < FRUITS.length; i++) {
          const fr = FRUITS[i];
          const el = fruitRefs.current[i];
          if (!el) continue;
          const fx = fr.frac * trackW;
          const eaten = xPx >= fx - 2;
          el.toggleAttribute("data-eaten", eaten);
          if (eaten && !eatenFruits[i] && !isInitial && rawP > prevP) {
            triggerScorePop(fr.points, fx);
          }
          eatenFruits[i] = eaten;
        }

        // Ghosts: dynamic eyes track Pac-Man + frightened + zipping eyes on chomp
        for (let i = 0; i < GHOSTS.length; i++) {
          const g = GHOSTS[i];
          const el = ghostRefs.current[i];
          if (!el) continue;
          const gx = ghostPosX(g.frac);
          el.dataset.look = xPx >= gx ? "right" : "left";

          if (g.powerFrac === null) {
            // Final guardian Blinky never turns frightened
            el.dataset.mode = "normal";
            continue;
          }
          const eaten = xPx >= gx - 2;
          const fright = !eaten && pacFrac >= g.powerFrac - 0.004;
          const warning = fright && gx - xPx < trackW * 0.045;
          el.dataset.mode = eaten
            ? "eaten"
            : warning
              ? "fright-flash"
              : fright
                ? "fright"
                : "normal";

          if (eaten && !eatenGhosts[i] && !isInitial && rawP > prevP) {
            triggerScorePop(g.points, gx);
            triggerEyesZip(gx);
          }
          eatenGhosts[i] = eaten;
        }

        // Signature GAME OVER finale: 70ms hit-freeze -> 520ms 6-frame melt -> dead
        if (
          scrollable &&
          rawP >= 0.99 &&
          (state === "alive" || state === "reviving")
        ) {
          clearTimeout(stateTimer);
          clearTimeout(subTimer);
          burst!.style.left = `${blinkyX.toFixed(1)}px`;
          if (reduce.matches || isInitial) {
            setState("dead");
          } else {
            setState("freeze");
            subTimer = window.setTimeout(() => {
              setState("dying");
              stateTimer = window.setTimeout(() => {
                setState("dead");
              }, 520);
            }, 70);
          }
        } else if (
          (!scrollable || rawP < 0.985) &&
          (state === "dead" || state === "dying" || state === "freeze")
        ) {
          // Cinematic 650ms Revival Sequence: green->cyan->cobalt rail reboot,
          // reverse pixel-reassembly burst, 3 invincibility blinks, 1UP • REVIVED!
          clearTimeout(stateTimer);
          clearTimeout(subTimer);
          burst!.style.left = `${Math.max(20, Math.min(trackW - 24, xPx)).toFixed(1)}px`;
          if (reduce.matches || !scrollable) {
            setState("alive");
          } else {
            setState("reviving");
            stateTimer = window.setTimeout(() => {
              setState("alive");
            }, 660);
          }
        }

        lastP = rawP;
        prevP = rawP;
      }
    }

    function schedule() {
      if (!raf) raf = requestAnimationFrame(paint);
    }

    function measure() {
      if (!track) return;
      trackW = Math.max(1, track.clientWidth);
      maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      buildPellets();
      lastP = -1;
      paint();
    }

    setState("alive");
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(document.documentElement);
    ro.observe(track);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", measure, { passive: true });
    const settleId = window.setTimeout(measure, 360);
    void document.fonts?.ready.then(measure);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(stateTimer);
      clearTimeout(subTimer);
      clearTimeout(popTimer);
      clearTimeout(eyesTimer);
      clearTimeout(fastTimer);
      clearTimeout(settleId);
      ro.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", measure);
    };
  }, [pathname]);

  return (
    <div
      ref={rootRef}
      className="pac-corridor"
      data-state="alive"
      aria-hidden="true"
    >
      <span className="pac-warp pac-warp-l" />
      <span className="pac-warp pac-warp-r" />
      <div ref={trackRef} className="pac-track">
        <div className="pac-scan" />
        <div ref={pelletsRef} className="pac-pellets" />

        {FRUITS.map((fr, i) => (
          <div
            key={fr.id}
            ref={(el) => {
              fruitRefs.current[i] = el;
            }}
            className={`pac-fruit pac-fruit-${fr.id}`}
          >
            {fr.id === "cherry" ? <CherrySprite /> : <StrawberrySprite />}
          </div>
        ))}

        {GHOSTS.map((g, i) => (
          <div
            key={g.id}
            ref={(el) => {
              ghostRefs.current[i] = el;
            }}
            className={`pac-ghost pac-ghost-${g.id}`}
            data-mode="normal"
            data-look="left"
          >
            <GhostSprite color={g.color} />
          </div>
        ))}

        <div ref={eyesZipRef} className="pac-eyes-zip">
          <FlyingEyesSprite />
        </div>

        <div ref={pacmanRef} className="pac-actor" data-dir="right" data-frame="2">
          <PacManSprite />
        </div>

        <div ref={burstRef} className="pac-burst">
          {STAR_OFFSETS.map(([dx, dy], i) => (
            <i
              key={i}
              style={
                {
                  "--bx": `${dx}px`,
                  "--by": `${dy}px`,
                } as React.CSSProperties
              }
            />
          ))}
        </div>

        <span ref={scorePopRef} className="pac-score-pop" />

        <div className="pac-banner pac-gameover">
          <span className="pac-go-dash" />
          <MiniGhost color="#EF4444" />
          <strong className="pac-go-text">GAME OVER</strong>
          <MiniGhost color="#38BDF8" />
          <span className="pac-go-dash" />
        </div>

        <div className="pac-banner pac-revival">
          <span className="pac-rev-pip" />
          <strong className="pac-rev-text">1UP • REVIVED!</strong>
          <span className="pac-rev-pip" />
        </div>
      </div>
    </div>
  );
}
