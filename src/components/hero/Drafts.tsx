// Isometric assembly drawings, in the same ink as the monitor's CAD screen.
export default function Drafts() {
  return (
    <div className="drafts" aria-hidden>
      <svg className="drawing switch-drawing" viewBox="0 0 210 180">
        <g strokeDasharray="3 4">
          <path d="M20 44v92M115 26v104M64 73v99M167 51H55M5 130h155" />
        </g>
        <path d="M20 47l47-24 49 19-49 27zM20 47l11-27L68 3l35 13 13 26M31 20l36 15 36-19M67 35v34M20 47v6l47 23 49-27v-7M67 69v7" />
        <path d="M50 20l15-7 20 6-16 8zM20 119l44-24 51 20-48 27zM20 119v13l47 26 48-29v-14M67 142v16M23 127l44 23 45-27M35 140v9l27 15 40-23v-4" />
        <path d="M34 119v-12l27-14 36 14v10l-30 16zM34 107l33 15 30-15M67 122v11M49 104V88l8-4 3 1v-6l7-3 8 4v6l7 3v14l-16 9zM49 88l17 8 16-7M66 96v16M60 85l8 4 7-3M68 89V77" />
        <path d="M96 98l40-28h50M40 149v12m13-5v12m30-14v10" />
        <circle cx="96" cy="98" r="3" />
        <text x="143" y="65">
          SWITCH
        </text>
      </svg>
      <svg className="drawing pad-drawing" viewBox="0 0 220 145">
        <path d="M24 91Q18 68 41 55l107-36q21-7 37 7 21 18 14 37-6 21-32 25l-24-3-55 18q-13 24-39 17-23-6-25-29Z" />
        <path d="M24 81Q35 127 79 104L89 94l55-19 22 3q36-5 33-30M33 71q12-17 33-15t19 27q-2 17-25 21Q25 106 33 71ZM146 32q21-15 39 5t-11 32q-19 6-31-9t3-28Z" />
        <path d="M38 79l13-5-4-9 10-3 5 8 11-4 5 9-12 5 5 10-11 4-5-10-12 4zM79 54l51-17 4 6-51 17zM85 63l50-17 3 5-50 17zM98 77l10-4 2 4-10 4zM113 72l11-4 2 4-11 4z" />
        {[0, 1].map((i) => (
          <g key={i}>
            <ellipse cx={156 + i * 19} cy={53 - i * 7} rx="7" ry="6" />
            <ellipse cx={156 + i * 19} cy={51 - i * 7} rx="7" ry="6" />
          </g>
        ))}
        <path d="M86 40C55 12 128 16 95 0M126 91l30 22h47" />
        <circle cx="126" cy="91" r="3" />
        <text x="157" y="108">
          PAD_09
        </text>
        <path
          strokeDasharray="4 4"
          d="M12 59L189 0M75 117l138-46M20 42l47 98"
        />
      </svg>
      <svg className="drawing computer" viewBox="0 0 225 200">
        <path d="M19 43l82-23 55 26v80l-80 28-57-27zM19 43l56 25 81-22M75 68l1 86M24 49l46 21M24 54l46 21M24 59l46 21M24 64l46 21M24 69l46 21M24 74l46 21" />
        <path d="M84 77q0-6 6-8l50-14q8-2 8 5v38q0 5-5 7l-53 17q-6 2-6-4zM90 76l52-15v38l-52 16zM90 115l6-6V75M96 109l46-15M102 83l6 4-6 7m8 0 9-3M83 132l14-5v8l-14 5zm39-9 26-9v5l-26 9zM37 136v6l39 19 70-24v-8M76 161v-7" />
        <path d="M85 165l80-30 37 14-83 34-34-14zM85 169v5l34 16 83-35v-6M119 183v7" />
        {Array.from({ length: 12 }, (_, i) => (
          <path
            key={i}
            d={"M" + (94 + i * 6) + " " + (165 - i * 2.3) + "l25 11"}
          />
        ))}
        <path d="M101 171l79-30M110 175l79-31M23 111L5 100m51 44-22 21H3" />
        <circle cx="56" cy="144" r="3" />
        <text x="3" y="178">
          CRT
        </text>
        <path
          strokeDasharray="3 4"
          d="M75 21v161M7 38l173 76M8 133L172 82M157 18v134"
        />
      </svg>
      <svg className="drawing disk" viewBox="0 0 190 172">
        <path d="M40 26l94 21 12 19-17 90-108-23zM40 26l6-4 93 20 12 18-17 91-5 5M146 66l5-6M134 47l5-5M63 31l-7 37 63 14 7-37M70 33l-6 33 46 10 6-32M99 44l10 2-4 22-11-2zM33 135l9-48q1-7 8-5l71 15q6 1 4 8l-9 48M48 89l67 15M46 97l67 15M44 105l67 15M42 113l67 15M36 124l82 19M26 124l5 1-1 5-5-1zM120 144l6 1-1 5-6-1zM131 83l31-28h24" />
        <circle cx="131" cy="83" r="3" />
        <text x="163" y="49">
          3.5”
        </text>
        <path
          strokeDasharray="4 4"
          d="M13 20l156 35M45 6L16 160M155 24l-29 146M5 130l160 35"
        />
      </svg>
      {[
        [20, 30],
        [77, 24],
        [12, 57],
        [88, 57],
        [26, 74],
        [70, 79],
        [37, 22],
        [61, 63],
        [32, 58],
        [81, 68],
        [22, 46],
        [68, 32],
      ].map(([x, y], i) => (
        <i key={i} style={{ left: x + "%", top: y + "%" }} />
      ))}
    </div>
  );
}
