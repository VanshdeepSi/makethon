import type { CSSProperties } from "react";
export const word = "MAKEATHON",
  colors = [
    "#FF4D8D",
    "#FF7A00",
    "#F5B700",
    "#00A86B",
    "#1644F5",
    "#7C3AED",
    "#FF4D8D",
    "#FF7A00",
    "#EAB308",
  ];
export default function KeycapTile({
  index: i,
  hit,
}: {
  index: number;
  hit: (i: number) => void;
}) {
  const angle = [-9, -5, -6, -2, 1, 4, 4, 6, 10][i],
    offset = [0.42, 0.21, 0.1, 0.02, 0, 0.03, 0.12, 0.25, 0.45][i];
  return (
    <div
      className="key-slot"
      style={
        {
          "--turn": angle + "deg",
          "--shift": offset,
          "--ink": colors[i],
        } as CSSProperties
      }
    >
      <div className="key-depth"><div className="drop">
        <button
          className="key"
          aria-label={word[i] + " key " + (i + 1)}
          onPointerEnter={(e) => {
            if (e.pointerType === "mouse") hit(i);
          }}
          onClick={() => hit(i)}
        >
          <small>{i + 1}</small>
          <span>{word[i]}</span>
        </button></div>
      </div>
    </div>
  );
}
