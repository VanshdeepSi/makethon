// Ported verbatim from Makeathon prototype src/components/hero/Wordmark.tsx
// for the bold full-width cobalt-blue footer display lockup.
const glyphs = {
  M: "M0 0H2V1H3V2H4V1H5V0H7V7H5V3H4V5H3V3H2V7H0Z",
  A: "M0 2H1V1H2V0H5V1H6V2H7V7H5V5H2V7H0ZM2 4H5V2H4V1H3V2H2Z",
  K: "M0 0H2V3H3V2H4V1H5V0H7V1H6V2H5V3H4V4H5V5H6V6H7V7H5V6H4V5H3V4H2V7H0Z",
  E: "M0 0H7V1H2V3H6V4H2V6H7V7H0Z",
  T: "M0 0H6V1H4V7H2V1H0Z",
  H: "M0 0H2V3H5V0H7V7H5V4H2V7H0Z",
  O: "M0 1H1V0H6V1H7V6H6V7H1V6H0ZM2 1V6H5V1Z",
  N: "M0 0H2V1H3V2H4V3H5V0H7V7H5V5H4V4H3V3H2V7H0Z",
  "9": "M0 1H1V0H6V1H7V5H6V6H5V7H1V6H4V5H5V4H1V3H0ZM2 1V3H5V1Z",
  ".": "M0 5H2V7H0Z",
  "0": "M0 2H1V1H2V0H5V1H6V2H7V5H6V6H5V7H2V6H1V5H0ZM2 1V5H3V6H5V2H4V1Z",
};

const word = "MAKEATHON";

function Glyph({ letter }: { letter: string }) {
  const d = glyphs[letter as keyof typeof glyphs];
  const width = letter === "." ? 4 : letter === "T" ? 8 : 9;
  return (
    <svg
      viewBox={`-0.5 -0.5 ${width} 9`}
      preserveAspectRatio="none"
      aria-hidden="true"
      fillRule="evenodd"
      fill="currentColor"
      stroke="currentColor"
      strokeWidth="1.06"
      paintOrder="stroke"
    >
      <path d={d} transform="translate(1 1)" />
      <path d={d} transform="translate(.5 .5)" />
      <path d={d} className="arcade-wm-face" />
    </svg>
  );
}

export function ArcadeWordmark() {
  return (
    <div className="arcade-wordmark" role="img" aria-label="MAKEATHON 9.0">
      {Array.from(word, (letter, i) => (
        <div className="arcade-wm-slot" key={i}>
          <Glyph letter={letter} />
        </div>
      ))}
      <div className="arcade-wm-stamp">
        {Array.from("9.0", (letter) => (
          <Glyph key={letter} letter={letter} />
        ))}
      </div>
    </div>
  );
}
