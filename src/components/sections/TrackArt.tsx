// 64-unit pixel illustrations, shared by the disk labels and the CRT preview.
const robot = (
  <>
    <path
      fill="var(--trim)"
      d="M30 8h4v10h-4zM11 28h42v14H11zM21 47h22v6H21z"
    />
    <path fill="white" d="M20 16h24v3h4v4h2v22h-4v3H18v-3h-4V23h2v-4h4z" />
    <path
      fill="var(--trim)"
      d="M16 41h32v4h-4v3H20v-3h-4zM9 29h4v11H9zM51 29h4v11h-4z"
    />
    <path fill="var(--night)" d="M21 24h22v2h3v12h-3v3H21v-3h-3V26h3z" />
    <path
      className="bot-eyes"
      fill="var(--trim)"
      d="M23 28h5v7h-5zM36 28h5v7h-5z"
    />
    <path fill="var(--trim)" d="M29 36h6v2h-6z" />
    <path className="led" fill="var(--gold)" d="M28 5h8v7h-8zM29 48h6v3h-6z" />
  </>
);

function Cube({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path fill="white" d="M0 5h4V3h4V1h6v2h4v2h4v3H0z" />
      <path fill="var(--trim)" d="M0 8h5v2h5v12H7v-2H3v-2H0z" />
      <path fill="var(--accent)" d="M12 10h5V8h5v10h-3v2h-4v2h-3z" />
    </g>
  );
}
const cubes = (
  <>
    <path
      className="network"
      stroke="var(--trim)"
      strokeWidth="2"
      fill="none"
      strokeDasharray="3 2"
      d="M13 37V19h38v18M21 50h22"
    />
    <Cube x={21} y={4} />
    <Cube x={6} y={31} />
    <Cube x={36} y={31} />
  </>
);
const chip = (
  <>
    <path
      stroke="var(--trim)"
      strokeWidth="3"
      strokeDasharray="4 4"
      fill="none"
      d="M18 13h31M18 51h31M13 18v31M51 18v31M18 9h31M18 55h31M9 18v31M55 18v31"
    />
    <path fill="white" d="M14 14h36v36H14z" />
    <path fill="var(--accent)" d="M18 18h28v28H18z" />
    <path fill="var(--night)" d="M21 21h22v22H21z" />
    <path
      className="led"
      fill="var(--gold)"
      d="M33 23h5v3h-3v3h-2v2h6v2h-3v3h-3v3h-3v2h-3v-4h2v-3h-5v-3h3v-3h3v-3h3z"
    />
  </>
);
const shield = (
  <>
    <path
      fill="white"
      d="M28 6h8v3h8v3h10v21h-2v6h-3v5h-5v5h-5v4h-4v3h-6v-3h-4v-4h-5v-5h-5v-5h-3v-6h-2V12h10V9h8z"
    />
    <path
      fill="var(--accent)"
      d="M29 11h6v2h7v3h8v16h-2v6h-3v5h-5v4h-5v4h-6v-4h-5v-4h-5v-5h-3v-6h-2V16h8v-3h7z"
    />
    <path fill="var(--trim)" d="M32 11h3v2h7v3h8v16h-2v6h-3v5h-5v4h-5v4h-3z" />
    <path
      stroke="var(--night)"
      strokeWidth="3"
      fill="none"
      d="M26 31v-9h3v-2h6v2h3v9"
    />
    <path fill="var(--night)" d="M22 28h20v12H22z" />
    <path className="led" fill="var(--gold)" d="M30 31h4v6h-4z" />
  </>
);
const planet = (
  <>
    <path
      fill="#499bff"
      d="M24 10h16v3h6v4h4v6h3v17h-3v6h-5v4h-6v3H24v-3h-6v-4h-4v-6h-3V23h3v-6h4v-4h6z"
    />
    <path
      fill="var(--trim)"
      d="M24 10h11v4h-7v4h-4v4h-4v5h4v3h5v3h5v6h-4v5h-4v5h-4V38h-4v-6h-4v-5h-3v-4h3v-6h4v-4h6zm15 6h6v3h5v5h3v7h-4v-3h-5v5h4v6h-6v4h-5V32h-4v-7h5v-3h-3v-4h4z"
    />
    <path fill="white" d="M19 15h6v3h-4v4h-4v-4h2zM23 24h7v2h-7z" />
    <path
      stroke="var(--accent)"
      fill="none"
      strokeWidth="3"
      d="M11 28Q-9 49 29 39T53 20"
    />
    <path
      className="orbit"
      stroke="white"
      fill="none"
      strokeWidth="4"
      pathLength="100"
      strokeDasharray="6 100"
      d="M11 28Q-9 49 29 39T53 20"
    />
  </>
);
const bulb = (
  <>
    <path
      fill="var(--gold)"
      d="M26 12h12v3h6v5h4v15h-4v5h-5v5H25v-5h-5v-5h-4V20h4v-5h6z"
    />
    <path
      fill="white"
      d="M25 17h7v3h-6v4h-3v5h-3v-8h5zM25 47h14v3H25zM27 52h10v3H27z"
    />
    <path fill="var(--night)" d="M24 28h4v3h8v-3h4v5h-6v12h-4V33h-6z" />
    <path
      className="led"
      fill="var(--trim)"
      d="M30 2h4v7h-4zM10 9h4v3h3v4h-4v-3h-3zm37 3h3V9h4v4h-3v3h-4zM5 26h7v4H5zm47 0h7v4h-7zM9 44h3v-3h4v4h-3v3H9zm39-3h4v3h3v4h-4v-3h-3z"
    />
  </>
);

export const diskColors = [
  ["#2549ff", "#62e9ff"],
  ["#8743e7", "#ebacff"],
  ["#ff733b", "#ffbe87"],
  ["#ff4381", "#ffabd1"],
  ["#03a977", "#6dffa1"],
  ["#ffcf19", "#fff5b4"],
];
export function TrackArt({ index }: { index: number }) {
  return (
    <svg
      className="track-art"
      viewBox="0 0 64 64"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {[robot, cubes, chip, shield, planet, bulb][index]}
    </svg>
  );
}

export function Disk({ tag }: { tag: string }) {
  return (
    <span className="floppy" aria-hidden="true">
      <svg viewBox="0 0 100 96" shapeRendering="crispEdges">
        <path fill="var(--ink)" d="M0 0H89V4H94V9H99V96H0Z" />
        <path fill="var(--accent)" d="M3 3H86V7H91V12H96V93H3Z" />
        <path fill="#020250" opacity=".26" d="M4 88h86V13h6v80H4z" />
        <path fill="white" opacity=".48" d="M3 3h81v4H7v72H3z" />
        <path
          fill="var(--ink)"
          d="M19 2h61v32H19zM11 41h77v54H11zM5 80h4v7H5zm85 0h4v7h-4z"
        />
        <path fill="#a2aac9" d="M22 3h55v28H22z" />
        <path fill="#e7edf8" d="M32 3h45v25H32z" />
        <path fill="white" d="M32 3h16l-8 25h-8z" />
        <path fill="var(--ink)" d="M57 6h12v19H57z" />
        <path fill="var(--accent)" d="M60 9h6v13h-6z" />
        <path fill="white" d="M14 44h71v48H14z" />
        <path fill="var(--trim)" d="M14 44h71v8H14z" />
        <path fill="#b0b8ce" d="M20 80h58v2H20zm0 6h40v2H20z" />
        <path fill="var(--accent)" d="M68 84h10v5H68z" />
      </svg>
      <b>{tag}</b>
    </span>
  );
}
