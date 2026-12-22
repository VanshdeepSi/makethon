import { existsSync, mkdirSync, statSync, readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { join } from "node:path";
const src = ["loader/video_1.mp4.mp4", "loader/video_1.mp4"].find(existsSync);
if (!src) throw Error("Missing loader source video");
mkdirSync("public/loader", { recursive: true });
const bin = process.env.FFMPEG_BIN ?? "";
const paths = ["desktop", "mobile"].map((k) =>
  join("public/loader", "desk-" + k + ".mp4"),
);
execFileSync(
  process.env.PYTHON || "python",
  ["scripts/plates.py", src, ...paths],
  { stdio: "inherit", env: { ...process.env, FFMPEG: join(bin, "ffmpeg") } },
);
for (const [i, file] of paths.entries()) {
  const probe = JSON.parse(
    execFileSync(
      join(bin, "ffprobe"),
      [
        "-v",
        "error",
        "-show_entries",
        "format=duration,size:stream=codec_name,width,height,pix_fmt,nb_frames,avg_frame_rate",
        "-of",
        "json",
        file,
      ],
      { encoding: "utf8" },
    ),
  );
  const { streams, format } = probe;
  const data = readFileSync(file);
  const poster = statSync(file.replace(".mp4", "-poster.webp")).size;
  if (
    !poster ||
    streams.length !== 1 ||
    streams[0].width !== [1920, 864][i] ||
    streams[0].height !== [1080, 1800][i] ||
    streams[0].codec_name !== "h264" ||
    +streams[0].nb_frames !== 216 ||
    streams[0].avg_frame_rate !== "60/1" ||
    Math.abs(+format.duration - 3.6) > 0.001 ||
    data.length >= 1500000 ||
    data.indexOf("moov") < 0 ||
    data.indexOf("moov") > data.indexOf("mdat")
  )
    throw Error("Invalid output " + file);
  console.log(file, format, streams[0], { poster });
}
await import("./compact-media.mjs");
