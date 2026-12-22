import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { useMotion } from "../../lib/scroll";
import { contact } from "../../lib/event";
import { Emblem } from "../layout/Navbar";
export default function SponsorsSection() {
  const ref = useRef<HTMLElement>(null);
  useMotion(ref, (compact) => {
    gsap.from(".tile-wave i", {
      scaleY: 0.01,
      transformOrigin: "bottom",
      stagger: { amount: 0.48, from: "center" },
      ease: "steps(5)",
      duration: 0.54,
      scrollTrigger: {
        trigger: ref.current,
        start: "top 95%",
        end: "top 42%",
        scrub: 0.18,
      },
    });
    gsap.from(".matrix a", {
      y: compact ? 36 : 65,
      rotationX: -70,
      transformPerspective: 540,
      stagger: 0.1,
      scrollTrigger: {
        trigger: ".matrix",
        start: "top 92%",
        end: "top 35%",
        scrub: 0.14,
      },
    });
    gsap
      .timeline({
        scrollTrigger: {
          trigger: ".matrix",
          start: "top 90%",
          end: "top 43%",
          scrub: 0.12,
        },
      })
      .from(".matrix", { clipPath: "inset(0 100% 0 0)", duration: 0.55 })
      .from(
        ".matrix a > *",
        {
          clipPath: "inset(50% 0)",
          stagger: 0.08,
          duration: 0.32,
          ease: "power2.out",
        },
        0.33,
      );
  });
  return (
    <section id="sponsors" ref={ref} data-surface="dark" className="midnight">
      <div className="tile-wave" aria-hidden="true">
        {Array.from({ length: 40 }, (_, i) => (
          <i
            key={i}
            style={{ height: 17 + ((i * i * 13 + i * 19) % 37) * 2 + "%" }}
          />
        ))}
      </div>
      <div className="wrap">
        <h2>Sponsors & partners</h2>
        <div className="matrix">
          <a href={contact}>
            <span>
              <Emblem />
              MLSC TIET
            </span>
            <small>ORGANIZER</small>
          </a>
          <a href="https://mlh.io">
            <svg width="115" viewBox="0 0 106 44" aria-label="MLH">
              <path
                fill="#ec3836"
                d="M0 44V0h11l9 18L29 0h11v44H29V21l-9 16-9-16v23z"
              />
              <path fill="#176aca" d="M43 0h11v33h12v11H43z" />
              <path fill="#fec633" d="M69 0h11v16h15V0h11v44H95V27H80v17H69z" />
            </svg>
            <small>2027 SEASON</small>
          </a>
          <a href="https://www.thapar.edu/">
            <span>
              <svg
                width="46"
                viewBox="0 0 48 48"
                fill="none"
                stroke="#ff4356"
                strokeWidth="4"
                aria-hidden
              >
                <path d="M4 6h40v36H4zM11 13h26M24 13v23M12 20v15m24-15v15" />
              </svg>
              TIET
            </span>
            <small>HOST INSTITUTE</small>
          </a>
        </div>
        <a
          className="switch"
          href="mailto:msc@thapar.edu?subject=Makeathon%209.0%20sponsorship"
        >
          BECOME A SPONSOR <ArrowUpRight />
        </a>
      </div>
    </section>
  );
}
