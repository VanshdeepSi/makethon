import { useLayoutEffect, useState, useRef } from "react";
import { Download, X } from "lucide-react";
import QRCode from "qrcode";
import { tracks } from "../../lib/event";
import { lock } from "../../lib/scroll";
type Details = { name: string; college: string; track: string; github: string };
function draw(canvas: HTMLCanvasElement, details: Details, id: string) {
  const { name, college, track, github } = details;
  const ctx = canvas.getContext("2d")!;
  const blue = "#1f3df0",
    black = "#020205",
    white = "#ffffff",
    gold = "#ffd500";
  function rect(color: string, x: number, y: number, w: number, h: number) {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
  }
  function label(
    text: string,
    x: number,
    y: number,
    size: number,
    color = white,
    font = "Space Grotesk Variable",
    width = 1080,
  ) {
    ctx.fillStyle = color;
    ctx.font =
      (font === "Press Start 2P" ? "" : "bold ") + size + 'px "' + font + '"';
    ctx.fillText(text, x, y, width);
  }
  rect(blue, 0, 0, 1600, 960);
  for (let i = 0; i < 1600; i += 40) {
    rect("#ffffff29", i, 0, 1, 960);
    rect("#ffffff29", 0, i, 1600, 1);
  }
  ctx.strokeStyle = white;
  ctx.lineWidth = 3;
  ctx.strokeRect(38, 38, 1524, 884);
  for (let x = 40; x < 1560; x += 20) {
    rect(x % 40 ? white : "#0b1030", x, 40, 20, 18);
  }
  rect(black, 90, 96, 158, 158);
  rect(white, 80, 84, 156, 156);
  label("9", 115, 210, 84, blue, "Press Start 2P");
  label("MAKEATHON 9.0", 280, 164, 65, white, "Press Start 2P");
  label(
    "HACKER PASS   //   MLSC TIET   ×   MLH 2027",
    280,
    228,
    36,
    gold,
    "JetBrains Mono Variable",
  );
  rect(white, 80, 296, 1440, 3);
  label(name.trim() || "Your name", 80, 445, 96);
  label(college.trim() || "Your college", 84, 528, 50);
  label(track, 84, 650, 54, gold);
  label(
    "@" + (github || "github"),
    84,
    742,
    44,
    white,
    "JetBrains Mono Variable",
  );
  rect(white, 80, 794, 1440, 3);
  label("30–31 JAN 2027    /    TIET, PATIALA", 80, 876, 40);
  label(id, 1130, 876, 38, gold, "JetBrains Mono Variable", 390);
  const matrix = QRCode.create("https://github.com/" + github).modules;
  const unit = Math.floor(360 / (matrix.size + 8)),
    offset = Math.floor((360 - matrix.size * unit) / 2);
  rect(white, 1160, 368, 360, 360);
  for (let y = 0; y < matrix.size; y++)
    for (let x = 0; x < matrix.size; x++)
      if (matrix.get(y, x))
        rect(
          black,
          1160 + offset + x * unit,
          368 + offset + y * unit,
          unit,
          unit,
        );
}
export default function HackerPassModal({ close, track }: { close: () => void; track: string }) {
  const dialog = useRef<HTMLDialogElement>(null),
    preview = useRef<HTMLCanvasElement>(null);
  const [details, set] = useState<Details>({
    name: "",
    college: "",
    github: "",
    track: track || tracks[0].name,
  });
  const [id] = useState(
    () =>
      "MK9-" +
      crypto
        .getRandomValues(new Uint32Array(1))[0]
        .toString(16)
        .padStart(8, "0")
        .toUpperCase(),
  );
  useLayoutEffect(() => {
    const el = dialog.current!,
      unlock = lock();
    el.showModal();
    return () => {
      el.close();
      unlock();
    };
  }, []);
  useLayoutEffect(() => {
    let alive = true;
    const render = () => {
      if (alive) draw(preview.current!, details, id);
    };
    render();
    void document.fonts.ready.then(render);
    return () => {
      alive = false;
    };
  }, [details, id]);
  function save() {
    const output = document.createElement("canvas");
    output.width = 1600;
    output.height = 960;
    draw(output, details, id);
    const a = document.createElement("a");
    a.download = id + ".png";
    a.href = output.toDataURL("image/png");
    a.click();
  }
  return (
    <dialog
      className="studio"
      ref={dialog}
      onCancel={close}
      aria-label="Hacker Pass Studio"
      data-lenis-prevent
      onClick={(e) => {
        if (e.target === dialog.current) close();
      }}
    >
      <div>
        <div className="titlebar">
          HACKER PASS STUDIO
          <button aria-label="Close" onClick={close}>
            <X />
          </button>
        </div>
        <div className="studio-body">
          <canvas
            ref={preview}
            width="1600"
            height="960"
            aria-label="Live Hacker Pass preview"
          />
          <form
            onSubmit={(e) => {
              e.preventDefault();
              save();
            }}
          >
            {(["name", "college", "track", "github"] as const).map((key) => (
              <label key={key}>
                {key === "github" ? "GitHub handle" : key}
                {key === "track" ? (
                  <select
                    value={details.track}
                    onChange={(e) => set({ ...details, track: e.target.value })}
                  >
                    {tracks.map((t) => (
                      <option key={t.tag}>{t.name}</option>
                    ))}
                  </select>
                ) : (
                  <input
                    required
                    maxLength={key === "github" ? 39 : 55}
                    pattern={
                      key === "github"
                        ? "[a-zA-Z0-9]+(?:-[a-zA-Z0-9]+)*"
                        : ".*\\S.*"
                    }
                    value={details[key]}
                    onChange={(e) =>
                      set({
                        ...details,
                        [key]:
                          key === "github"
                            ? e.target.value.replace(/^@/, "")
                            : e.target.value,
                      })
                    }
                  />
                )}
              </label>
            ))}
            <p>
              Made on your device. This pass links to your GitHub profile and
              doesn’t submit an event application.
            </p>
            <button className="switch" type="submit">
              <Download size={19} /> DOWNLOAD PNG
            </button>
          </form>
        </div>
      </div>
    </dialog>
  );
}
