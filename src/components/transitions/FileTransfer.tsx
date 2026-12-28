"use client";

// Ported verbatim from Makeathon prototype src/components/transitions/FileTransfer.tsx,
// re-skinned to dark navy pixel-grid canvas with the 6 official Makeathon 9.0 tracks.
import { useRef, type CSSProperties } from "react";
import gsap from "gsap";
import { useMotion } from "@/lib/scroll";
import { Disk, diskColors, trackMeta } from "@/components/arcade/TrackArt";

function Folder() {
  return (
    <svg
      className="source-folder"
      viewBox="0 0 44 37"
      shapeRendering="crispEdges"
    >
      <path d="M1 1h17v2h3v3h18v3h2v7h3v6h-1v6h-1v7h-3v2H4v-2H1V19H0V1Z" fill="#090d21" />
      <path fill="#fa0" d="M2 3h15v2h3v3h18v19H4V17H2z" />
      <path d="M5 10h31v13H5z" fill="#090d21" />
      <path fill="#fff0d1" d="M7 12h27v9H7z" />
      <g className="flap">
        <path d="M0 14h16v2h5v-3h3v-1h20v6h-1v7h-1v7h-2v2H2V23H0Z" fill="#090d21" />
        <path
          fill="#eab308"
          d="M2 16h13v2h7v-2h3v-2h17v3h-1v8h-1v6h-2v1H4v-9H2Z"
        />
        <path fill="#fff3a8" d="M2 16h13v2H5v4H2ZM25 14h17v2H25Z" />
        <path fill="#fff0d1" d="M8 22h12v6H8Z" />
        <path d="M10 24h8v2h-8Z" fill="#090d21" />
      </g>
    </svg>
  );
}

function Desktop() {
  return (
    <svg className="target-pc" viewBox="0 0 44 46" shapeRendering="crispEdges">
      <path d="M4 0h34v2h3v3h2v28h-4v4h5v9H0v-9h6v-4H2v-2H0V2h4Z" fill="#090d21" />
      <path fill="#7b8ab8" d="M3 3h34v2h4v26h-5v4h-4v3H10v-7H3Z" />
      <path fill="#f6e8c6" d="M2 2h34v27H2ZM2 39h37v4H2Z" />
      <path d="M5 5h28v19H5ZM26 26h7v2h-7ZM5 40h2v2H5zm4 0h2v2H9zm4 0h2v2h-2zm4 0h11v2H17Z" fill="#090d21" />
      <path fill="#2563eb" d="M7 7h24v15H7Z" />
      <g className="pc-face" fill="#eab308">
        <path d="M13 9h3v5h-3zm9 0h3v5h-3zM12 15h3v2h8v-2h3v3h-2v2H14v-2h-2Z" />
      </g>
      <path fill="#93eadb" d="M6 26h4v2H6Z" />
    </svg>
  );
}

export default function FileTransfer() {
  const ref = useRef<HTMLDivElement>(null);

  useMotion(ref, () => {
    const scope = ref.current!;
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: scope,
        start: "top 93%",
        end: "bottom 35%",
        scrub: 0.14,
        invalidateOnRefresh: true,
      },
    });
    tl.from(scope.querySelector(".copy-progress"), {
      scaleX: 0,
      transformOrigin: "left",
      ease: "none",
      duration: 1,
    })
      .from(
        scope.querySelector(".flap"),
        { scaleY: 1.28, transformOrigin: "bottom", duration: 0.12 },
        0,
      )
      .from(
        scope.querySelector(".pc-face"),
        {
          scaleY: 0,
          transformOrigin: "center",
          duration: 0.14,
          ease: "back.out(2)",
        },
        0.75,
      )
      .to(
        scope.querySelector(".target-pc"),
        { yPercent: -11, yoyo: true, repeat: 1, duration: 0.07 },
        0.86,
      );

    scope.querySelectorAll(".file").forEach((disk, i) => {
      const start = i * 0.106;
      tl.fromTo(
        disk,
        { x: 0, xPercent: -50, rotation: -39 },
        {
          x: () => disk.parentElement!.clientWidth,
          rotation: 32,
          duration: 0.47,
          ease: "none",
        },
        start,
      )
        .fromTo(
          disk,
          { yPercent: 0 },
          { yPercent: -165, ease: "power1.out", duration: 0.235 },
          start,
        )
        .to(
          disk,
          { yPercent: 0, ease: "power1.in", duration: 0.235 },
          start + 0.235,
        )
        .fromTo(
          disk,
          { autoAlpha: 0, scale: 0.24 },
          { autoAlpha: 1, scale: 1, duration: 0.08 },
          start,
        )
        .to(disk, { autoAlpha: 0, scale: 0, duration: 0.075 }, start + 0.395);
    });
  });

  return (
    <div className="transfer dark-grid" ref={ref} aria-hidden="true">
      <div className="transfer-line">
        <Folder />
        <div className="file-flight">
          {trackMeta.map(({ tag }, i) => (
            <div
              className="file"
              key={tag}
              style={
                {
                  "--accent": diskColors[i][0],
                  "--trim": diskColors[i][1],
                } as CSSProperties
              }
            >
              <Disk tag={tag} />
            </div>
          ))}
          <div className="copy-bar">
            <div className="copy-progress" />
          </div>
          <span>TRACKS.ZIP</span>
        </div>
        <Desktop />
      </div>
    </div>
  );
}
