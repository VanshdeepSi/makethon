import { execFileSync } from "node:child_process";
import { mkdirSync, statSync } from "node:fs";
import { join } from "node:path";

const bin = process.env.FFMPEG_BIN ?? "";
mkdirSync("public/loader/compact", { recursive: true });
for (const [name, size] of [
  ["desktop", "1440:810"],
  ["mobile", "720:1500"],
]) {
  const filename = "desk-" + name + ".mp4";
  const output = join("public/loader/compact", filename);
  // Retain frames 0, 2, 4 ... so the same time-indexed CRT projection applies.
  execFileSync(
    join(bin, "ffmpeg"),
    [
      "-v",
      "error",
      "-y",
      "-i",
      join("public/loader", filename),
      "-an",
      "-vf",
      "select=not(mod(n\\,2)),scale=" + size + ":flags=lanczos",
      "-r",
      "30",
      "-fps_mode",
      "cfr",
      "-c:v",
      "libx264",
      "-crf",
      "20",
      "-preset",
      "medium",
      "-pix_fmt",
      "yuv420p",
      "-movflags",
      "+faststart",
      output,
    ],
    { stdio: "inherit" },
  );
  const {
    streams: [v],
  } = JSON.parse(
    execFileSync(
      join(bin, "ffprobe"),
      [
        "-v",
        "error",
        "-show_entries",
        "stream=nb_frames,avg_frame_rate,duration",
        "-of",
        "json",
        output,
      ],
      { encoding: "utf8" },
    ),
  );
  if (
    +v.nb_frames !== 108 ||
    v.avg_frame_rate !== "30/1" ||
    +v.duration !== 3.6
  )
    throw Error("Incorrect compact intro timing");
  console.log(output, v, statSync(output).size);
}
