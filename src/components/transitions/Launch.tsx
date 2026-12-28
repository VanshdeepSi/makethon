"use client";

// Ported verbatim from Makeathon prototype src/components/transitions/Launch.tsx,
// blending its bottom skyline seamlessly into the Prizes dark navy grid background.
import { useRef } from "react";
import gsap from "gsap";
import { useMotion } from "@/lib/scroll";

function Skyline({ near }: { near?: boolean }) {
  const fill = near ? "#0f1428" : "#1830a6";
  const id = near ? "mk-lights" : "mk-haze";
  const edges =
    "M0 62V29h10v4h4v12h6V23h3V10h5V6h2v4h4v14h3v15h4v-7h11v10h6V29h3v-7h8v5h4v19h5V25h12v7h3v12h4V14h3V9h4V0h1v9h5v5h4v24h5v-7h8v5h4v9h3V22h9v-6h3v6h4v19h6V29h8v33Z";
  return (
    <svg
      className={near ? "skyline near" : "skyline far"}
      width="1312"
      height="62"
      viewBox="0 0 1312 62"
      shapeRendering="crispEdges"
    >
      <defs>
        <pattern id={id} patternUnits="userSpaceOnUse" width="19" height="17">
          <path fill={fill} d="M0 0H19V17H0Z" />
          <path
            fill={near ? "#2563eb" : "#3650d3"}
            d="M1 2h2v2H1zm0 4h2v2H1zm4 0h2v2H5zm4 4h2v2H9zm4-8h2v2h-2zm0 8h2v2h-2zm-8 4h2v2H5Z"
          />
          <path
            fill={near ? "#eab308" : "#678eff"}
            d="M5 2h2v2H5zm8 4h2v2h-2zm-12 4h2v2H1Z"
          />
        </pattern>
        <g id={id + "-block"}>
          <path
            d={edges}
            fill={"url(#" + id + ")"}
            stroke={fill}
            strokeWidth="2"
          />
          <path fill="#ff507d" d="M103 -1h3v2h-3ZM27 4h3v2h-3Z" />
        </g>
      </defs>
      {Array.from({ length: 8 }, (_, i) => (
        <use key={i} href={"#" + id + "-block"} x={164 * i} />
      ))}
    </svg>
  );
}

function Ship() {
  return (
    <svg viewBox="0 0 76 66" className="ship" shapeRendering="crispEdges">
      <g className="exhaust">
        <path
          fill="#ff7238"
          d="M45 31H29v3h-8v3H11v4H3v3h14v3H8v3H3v4h13v-2h6v4h-8v3h11v-3h8v-3h5v-5h5Z"
        />
        <path
          fill="#eab308"
          d="M43 34H30v4h-7v3h-4v3h6v3h-7v3h12v-3h6v-3h6Z"
        />
        <path
          fill="white"
          d="M40 35H30v4h-3v3h10v-3h3ZM7 57h4v3H7ZM0 49h4v3H0Z"
        />
      </g>
      <path
        fill="#090d21"
        d="M22 29v-5h5v-5h5v-3h12v-3h5v-3h6V7h9V5h11v11h-2v6h-3v6h-4v5h-5v10h-4v5h-5v4h-6v-9h-6v-3h-5v-5h-4v-6Z"
      />
      <path
        fill="#2563eb"
        d="M27 26v-2h4v-3h4v-2h8v4h-5v3ZM49 40h4v-3h5v5h-4v4h-5Z"
      />
      <path
        fill="#fff0d1"
        d="M34 29h4v-4h5v-4h4v-4h4v-4h6v-3h9V8h6v7h-2v6h-3v6h-4v4h-5v4h-6v3H41v-2h-4v-4h-3Z"
      />
      <path fill="#a7c7ff" d="M43 35h8v-3h6v-3h5v-4h5v3h-4v4h-5v4h-6v2h-9Z" />
      <path
        fill="#eab308"
        d="M62 10h5V8h5v7h-2v5h-3v-4h-3v-3h-2ZM36 30h7v-3h6v4h-5v3h-8Z"
      />
      <path fill="#090d21" d="M51 18h3v-2h7v3h2v6h-3v2h-7v-2h-2Z" />
      <path fill="#58e9ff" d="M54 19h6v5h-6Z" />
      <path fill="white" d="M54 19h3v2h-3Z" />
    </svg>
  );
}

export default function Launch() {
  const ref = useRef<HTMLDivElement>(null);

  useMotion(ref, () => {
    const scope = ref.current!;
    gsap
      .timeline({
        scrollTrigger: {
          trigger: scope,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.16,
        },
        defaults: { ease: "none", duration: 1 },
      })
      .fromTo(scope.querySelector(".ship"), { x: "-68vw", y: "55%" }, { x: "57vw", y: "-85%" }, 0)
      .fromTo(scope.querySelector(".far"), { x: "-5vw" }, { x: "-15vw" }, 0)
      .fromTo(scope.querySelector(".near"), { x: "-25vw" }, { x: "-50vw" }, 0)
      .fromTo(scope.querySelector(".luna"), { yPercent: 30 }, { yPercent: -16 }, 0)
      .fromTo(
        scope.querySelector(".sky-stars"),
        { x: "4vw", yPercent: -5 },
        { x: "-4vw", yPercent: 10 },
        0,
      )
      .fromTo(scope.querySelector(".cloud-bank"), { x: "12vw" }, { x: "-24vw" }, 0);
  });

  return (
    <div className="launch" ref={ref} aria-hidden="true">
      <div className="sky-stars">
        {Array.from({ length: 26 }, (_, i) => (
          <i
            key={i}
            style={{
              left: ((i * 23) % 97) + "%",
              top: ((i * i * 41 + 7) % 73) + "%",
              animationDelay: i * -0.43 + "s",
            }}
          />
        ))}
      </div>
      <svg className="luna" viewBox="0 0 44 44" shapeRendering="crispEdges">
        <path
          fill="#eab308"
          d="M14 0h16v2h5v3h4v4h3v5h2v16h-2v5h-3v4h-4v3h-5v2H14v-2H9v-3H5v-4H2v-5H0V14h2V9h3V5h4V2h5Z"
        />
        <path
          fill="#fff596"
          d="M14 0h14v2H15v2h-5v3H7v4H4v5H2v12H0V14h2V9h3V5h4V2h5Z"
        />
        <path
          fill="#ffab16"
          d="M42 14h2v16h-2v5h-3v4h-4v3h-5v2H14v-2H9v-3h18v-2h5v-3h4v-4h3v-5h3ZM11 10h6v2h2v6h-2v2h-6v-2H9v-6h2zm13 16h6v6h-6zm4-17h4v4h-4ZM8 24h4v4H8Z"
        />
      </svg>
      <div className="cloud-bank">
        {[1, 2, 3, 4].map((n) => (
          <svg key={n} viewBox="0 0 64 13">
            <path
              fill="currentColor"
              d="M0 12h10V9h7V6h7V2h10V0h8v3h6v4h7v2h9v3Z"
            />
          </svg>
        ))}
      </div>
      <Skyline />
      <Ship />
      <Skyline near />
    </div>
  );
}
