"use client";

// Official "On the hackathon floor" content upgraded with the prototype's
// verbatim Retro OS window chrome (MAKEATHON_9.SYS) and scroll-scrubbed launch.
import { useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useMotion } from "@/lib/scroll";
import { event } from "@/config/event";
import { cashPool } from "@/config/prizes";
import { ReachButton } from "@/components/ThaparLink";

function CodeIcon() {
  return (
    <svg className="os-shortcut-icon" viewBox="0 0 44 32" fill="currentColor" aria-hidden="true">
      <path d="M0 0H42V2H44V32H2V30H0Z" fill="#090d21" />
      <path fill="#192248" d="M1 1H41V29H1Z" />
      <path fill="#eab308" d="M1 1H41V9H1Z" />
      <path fill="#090d21" d="M3 4H6V7H3ZM8 4H11V7H8ZM13 4H16V7H13Z" />
      <path
        fill="#93eadb"
        d="M7 18H9V16H11V14H14V16H12V18H10V20H12V22H14V24H11V22H9V20H7ZM17 22H18V20H19V18H21V16H22V14H25V16H24V18H23V20H21V22H20V24H17ZM28 14H31V16H33V18H35V20H33V22H31V24H28V22H30V20H32V18H30V16H28Z"
      />
    </svg>
  );
}

function CursorIcon() {
  return (
    <svg viewBox="0 0 15 21" fill="currentColor" aria-hidden="true">
      <path d="M0 0H2V1H3V2H4V3H5V4H6V5H7V6H8V7H9V8H10V9H11V10H12V11H13V12H14V13H15V15H10V16H11V18H12V20H11V21H8V20H7V18H6V16H5V15H4V16H3V17H2V18H0Z" fill="#090d21" />
      <path
        fill="#fff0d1"
        d="M1 2H2V3H3V4H4V5H5V6H6V7H7V8H8V9H9V10H10V11H11V12H12V13H8V15H9V17H10V19H8V17H7V15H6V13H4V14H3V15H2V16H1Z"
      />
    </svg>
  );
}

export function AboutFloorWindow() {
  const ref = useRef<HTMLElement>(null);
  const [minimized, setMinimized] = useState(false);

  useMotion(ref, () => {
    const scope = ref.current!;
    const poolEl = scope.querySelector<HTMLElement>("[data-count-pool]");
    const hoursEl = scope.querySelector<HTMLElement>("[data-count-hours]");
    const count = { pool: 0, hours: 0 };

    const snapFinal = () => {
      if (poolEl) poolEl.textContent = "₹1,20,000";
      if (hoursEl) hoursEl.textContent = "24 hrs";
    };

    gsap.to(count, {
      pool: 120000,
      hours: 24,
      duration: 0.55,
      ease: "power2.out",
      scrollTrigger: {
        trigger: scope.querySelector(".os-stats"),
        start: "top 98%",
        once: true,
        onLeave: snapFinal,
      },
      onUpdate() {
        if (poolEl) {
          poolEl.textContent = "₹" + Math.round(count.pool).toLocaleString("en-IN");
        }
        if (hoursEl) {
          hoursEl.textContent = Math.round(count.hours) + " hrs";
        }
      },
      onComplete: snapFinal,
    });

    const open = gsap.timeline({
      scrollTrigger: {
        trigger: scope.querySelector(".app-launch"),
        start: "top 92%",
        end: "top 42%",
        scrub: 0.16,
      },
    });

    open
      .fromTo(
        scope.querySelector(".shortcut"),
        { autoAlpha: 1, scale: 1 },
        { scale: 0.82, duration: 0.09, yoyo: true, repeat: 1 },
        0.18,
      )
      .fromTo(
        scope.querySelector(".launch-pointer"),
        { autoAlpha: 1, x: "26vw", y: -44 },
        { x: 0, y: 0, duration: 0.24, ease: "power2.out" },
        0,
      )
      .fromTo(
        scope.querySelector(".click-rays"),
        { autoAlpha: 1, scale: 0 },
        { scale: 1.6, autoAlpha: 0, duration: 0.3 },
        0.2,
      )
      .to(scope.querySelector(".shortcut"), { autoAlpha: 0, scale: 0.5, duration: 0.13 }, 0.31)
      .fromTo(
        scope.querySelectorAll(".window-echo"),
        { scaleX: 0.08, scaleY: 0.06, autoAlpha: 1 },
        {
          scale: 1,
          autoAlpha: 0,
          stagger: 0.07,
          duration: 0.44,
          ease: "power2.out",
          immediateRender: false,
        },
        0.27,
      )
      .from(
        scope.querySelector(".os-window"),
        {
          scaleX: 0.08,
          scaleY: 0.06,
          autoAlpha: 0,
          duration: 0.46,
          ease: "power3.out",
        },
        0.35,
      )
      .to(
        scope.querySelector(".launch-pointer"),
        {
          x: "28vw",
          y: -12,
          rotation: 14,
          duration: 0.53,
          ease: "power2.inOut",
        },
        0.28,
      )
      .to(scope.querySelector(".launch-pointer"), { scale: 0, autoAlpha: 0, duration: 0.22 }, 0.72);

    gsap.from(scope.querySelector(".os-ruler"), {
      scaleX: 0,
      transformOrigin: "left",
      scrollTrigger: {
        trigger: scope.querySelector(".os-ruler"),
        start: "top 95%",
        end: "top 74%",
        scrub: 0.12,
      },
    });
  });

  return (
    <section id="about" ref={ref} className="floor-os-section wrap" aria-labelledby="about-title">
      <div className="app-launch">
        <div className="shortcut" aria-hidden="true">
          <CodeIcon />
          <span>ABOUT.EXE</span>
        </div>
        <div className="launch-pointer" aria-hidden="true">
          <i className="click-rays" />
          <CursorIcon />
        </div>
        {[0, 1, 2].map((i) => (
          <i className="window-echo" aria-hidden="true" key={i} />
        ))}

        <div className={`os-window ${minimized ? "is-minimized" : ""}`}>
          <div className="os-titlebar">
            <span>▣　MAKEATHON_9.SYS</span>
            <div className="os-controls">
              <button
                type="button"
                aria-label={minimized ? "Restore window" : "Minimize window"}
                onClick={() => setMinimized((v) => !v)}
              >
                ━
              </button>
              <button
                type="button"
                aria-label="Restore window"
                onClick={() => setMinimized(false)}
              >
                □
              </button>
              <button
                type="button"
                aria-label="Pulse window"
                onClick={() => setMinimized(false)}
              >
                ×
              </button>
            </div>
          </div>

          {!minimized && (
            <>
              <div className="floor-notes os-window-body">
                <figure className="floor-print">
                  <Image
                    src="/pixel/lab/team-floor.png"
                    alt="Student teams working together on the Makeathon floor"
                    width={360}
                    height={240}
                    unoptimized
                  />
                  <figcaption>Makeathon at Thapar Institute, Patiala</figcaption>
                </figure>
                <div className="floor-brief">
                  <h2 id="about-title">On the hackathon floor</h2>
                  <p>
                    For 24 hours, students turn Thapar into a shared workshop for
                    software and hardware. This is the ninth Makeathon organised by
                    the {event.host}.
                  </p>
                  <p>
                    Mentors work alongside teams, and first-timers can join hands-on
                    workshops.
                  </p>
                  <div className="floor-reach-row">
                    <ReachButton />
                  </div>
                </div>
              </div>

              <div className="os-ruler" aria-hidden="true" />

              <dl className="os-stats">
                <div>
                  <dt>Prize pool</dt>
                  <dd data-count-pool>{cashPool}</dd>
                  <small className="os-stat-note">Cash plus partner rewards</small>
                </div>
                <div>
                  <dt>Team size</dt>
                  <dd>2–4 students</dd>
                </div>
                <div>
                  <dt>Format</dt>
                  <dd data-count-hours>24 hrs</dd>
                </div>
                <div>
                  <dt>Entry</dt>
                  <dd>Free</dd>
                </div>
              </dl>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
