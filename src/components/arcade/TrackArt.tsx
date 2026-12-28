// 64-unit pixel illustrations: verbatim robot, shield, cubes, bulb from prototype TrackArt.tsx,
// plus matching crisp 64-unit pixel SVGs for HealthTech and Space & Defence Tech.

const heart = (
  <>
    <path
      fill="white"
      d="M14 14h12v4h4v4h4v-4h4v-4h12v4h4v14h-4v6h-4v6h-6v6h-6v4h-4v-4h-6v-6h-6v-6h-4v-6h-4V18h4z"
    />
    <path
      fill="var(--accent)"
      d="M16 18h8v4h4v4h8v-4h4v-4h8v4h2v10h-4v6h-4v6h-6v6h-6v-6h-6v-6h-4v-6h-4V22h2z"
    />
    <path
      fill="var(--trim)"
      d="M16 18h8v4h-6v4h-4v-6h2z"
    />
    <path
      className="network"
      stroke="var(--gold)"
      strokeWidth="3"
      fill="none"
      strokeDasharray="4 2"
      d="M12 34h10l4-8 6 16 5-10 3 2h12"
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

const spaceRocket = (
  <>
    <path
      className="orbit"
      stroke="var(--trim)"
      fill="none"
      strokeWidth="3"
      pathLength="100"
      strokeDasharray="8 100"
      d="M8 40Q2 20 32 18T56 44"
    />
    <path
      fill="var(--gold)"
      d="M27 48h10v6h-2v4h-6v-4h-2z"
    />
    <path
      className="led"
      fill="#ff7238"
      d="M29 50h6v6h-6z"
    />
    <path fill="var(--accent)" d="M16 36h8v12h-8zM40 36h8v12h-8z" />
    <path
      fill="white"
      d="M28 6h8v4h4v8h2v22h-4v6H26v-6h-4V18h2v-8h4z"
    />
    <path fill="var(--trim)" d="M28 6h8v6h-8zM26 38h12v4H26z" />
    <path fill="var(--night)" d="M27 20h10v10H27z" />
    <path fill="#62e9ff" d="M29 22h6v6h-6z" />
    <path fill="white" d="M29 22h3v3h-3z" />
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

function Cube({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path fill="white" d="M0 5h4V3h4V1h6v2h4v2h4v3H0z" />
      <path fill="var(--trim)" d="M0 8h5v2h5v12H7v-2H3v-2H0z" />
      <path fill="var(--accent)" d="M12 10h5V8h5v10h-3v2h-4v2h-3z" />
    </g>
  );
}

const sponsorCubes = (
  <>
    <path
      className="network"
      stroke="var(--trim)"
      strokeWidth="2"
      fill="none"
      strokeDasharray="3 2"
      d="M13 37V19h38v18M21 50h22"
    />
    <Cube x={21} y={6} />
    <Cube x={6} y={31} />
    <Cube x={36} y={31} />
    <path
      className="led"
      fill="var(--gold)"
      d="M30 1h4v5h4v4h-4v5h-4v-5h-4V6h4z"
    />
  </>
);

export const diskColors = [
  ["#e11d48", "#fda4af"], // HealthTech
  ["#2563eb", "#93c5fd"], // Finance
  ["#7c3aed", "#d8b4fe"], // AI / Agents
  ["#0891b2", "#67e8f9"], // Space & Defence Tech
  ["#eab308", "#fef08a"], // Open Innovation
  ["#059669", "#6ee7b7"], // Sponsor Track
] as const;

export const trackMeta = [
  { id: "health", tag: "HLTH", exe: "HEALTHTECH.EXE" },
  { id: "finance", tag: "FIN", exe: "FINANCE.EXE" },
  { id: "ai", tag: "AI", exe: "AI_AGENTS.EXE" },
  { id: "space", tag: "SPC", exe: "SPACE_DEFENCE.EXE" },
  { id: "open", tag: "OPEN", exe: "OPEN_INNOVATION.EXE" },
  { id: "sponsor", tag: "SPNR", exe: "SPONSOR.EXE" },
] as const;

export function TrackArt({ index }: { index: number }) {
  return (
    <svg
      className="track-art"
      viewBox="0 0 64 64"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {[heart, shield, robot, spaceRocket, bulb, sponsorCubes][index] ?? bulb}
    </svg>
  );
}

export function Disk({ tag }: { tag: string }) {
  return (
    <span className="floppy" aria-hidden="true">
      <svg viewBox="0 0 100 96" shapeRendering="crispEdges">
        <path fill="#090d21" d="M0 0H89V4H94V9H99V96H0Z" />
        <path fill="var(--accent)" d="M3 3H86V7H91V12H96V93H3Z" />
        <path fill="#020250" opacity=".28" d="M4 88h86V13h6v80H4z" />
        <path fill="white" opacity=".42" d="M3 3h81v4H7v72H3z" />
        <path
          fill="#090d21"
          d="M19 2h61v32H19zM11 41h77v54H11zM5 80h4v7H5zm85 0h4v7h-4z"
        />
        <path fill="#a2aac9" d="M22 3h55v28H22z" />
        <path fill="#e7edf8" d="M32 3h45v25H32z" />
        <path fill="white" d="M32 3h16l-8 25h-8z" />
        <path fill="#090d21" d="M57 6h12v19H57z" />
        <path fill="var(--accent)" d="M60 9h6v13h-6z" />
        <path fill="#f6e8c6" d="M14 44h71v48H14z" />
        <path fill="var(--trim)" d="M14 44h71v8H14z" />
        <path fill="#b0b8ce" d="M20 80h58v2H20zm0 6h40v2H20z" />
        <path fill="var(--accent)" d="M68 84h10v5H68z" />
      </svg>
      <b>{tag}</b>
    </span>
  );
}
