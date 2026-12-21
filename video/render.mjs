// Renders public/intro.mp4. Usage: node video/render.mjs
import { execFileSync, spawn } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { CHARACTERS } from "../components/characters.js";
import { open } from "./cdp.mjs";

const here = fileURLToPath(new URL(".", import.meta.url));
const tmp = mkdtempSync(join(tmpdir(), "dq-video-"));
const FPS = 30;
const MUSIC = process.env.MUSIC || "";

// One line per scene in intro.html.
const LINES = [
  "Monday. Invoice. Invoice. Invoice. Again?",
  "What if your computer noticed?",
  "Meet Distil.",
  "It spots the work you keep repeating.",
  "Then it asks you one question.",
  "And you keep the fix.",
  "Rules hide emails and passwords before saving.",
  "Private by architecture. Usage counts can leave, and so can a prompt to a cloud model.",
  "Seven small parts, each with one job.",
  "Stop repeating. Start distilling.",
];

const MIN = [4.2, 3, 3, 3.6, 3.4, 4, 3.8, 3.6, 3.2, 4.8];
let start = 0;
const times = [], clips = [];
LINES.forEach((line, i) => {
  const file = join(tmp, `v${i}.aiff`);
  execFileSync("say", ["-v", "Samantha", "-r", "178", "-o", file, line]);
  const spoken = +execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", file]).toString();
  const length = Math.max(MIN[i], spoken + 0.8);
  times.push([start, length]);
  clips.push(file);
  start += length;
});
const total = start;

const b = await open(1920, 1080, 9336);
await b.send("Page.navigate", { url: new URL("./intro.html", import.meta.url).href });
await new Promise((r) => setTimeout(r, 800));
await b.run(`window.CHARS = ${JSON.stringify(CHARACTERS)}; build(${JSON.stringify(times)})`);

// Synthesise the sound effects the animation asked for into one track.
const RATE = 44100;
const track = new Int16Array(Math.ceil(total * RATE));
let seed = 1;
const noise = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) * 2 - 1;
const SOUNDS = {
  pop: [0.09, (t) => Math.sin(2 * Math.PI * (520 + 2600 * t) * t) * Math.exp(-t * 40) * 0.22],
  click: [0.05, (t) => Math.sin(2 * Math.PI * 1500 * t) * Math.exp(-t * 90) * 0.3],
  thud: [0.3, (t) => Math.sin(2 * Math.PI * 90 * t) * Math.exp(-t * 14) * 0.7],
  whoosh: [0.45, (t) => noise() * Math.sin((Math.PI * t) / 0.45) ** 3 * 0.09],
};
for (const [at, kind] of await b.run("sfx")) {
  const [length, wave] = SOUNDS[kind];
  for (let i = 0; i < length * RATE; i++) {
    const n = Math.round(at * RATE) + i;
    if (n < track.length) track[n] = Math.max(-32767, Math.min(32767, track[n] + wave(i / RATE) * 32767));
  }
}
const header = Buffer.alloc(44);
header.write("RIFF"); header.writeUInt32LE(36 + track.byteLength, 4); header.write("WAVEfmt ", 8);
header.writeUInt32LE(16, 16); header.writeUInt16LE(1, 20); header.writeUInt16LE(1, 22);
header.writeUInt32LE(RATE, 24); header.writeUInt32LE(RATE * 2, 28); header.writeUInt16LE(2, 32); header.writeUInt16LE(16, 34);
header.write("data", 36); header.writeUInt32LE(track.byteLength, 40);
const effects = join(tmp, "sfx.wav");
writeFileSync(effects, Buffer.concat([header, Buffer.from(track.buffer)]));
clips.push(effects);

mkdirSync(join(here, "../public"), { recursive: true });
const music = existsSync(MUSIC);
const delays = clips.map((_, i) => `[${i + 1}:a]adelay=${times[i] ? Math.round((times[i][0] + 0.35) * 1000) : 0}:all=1[a${i}]`);
const voices = clips.map((_, i) => `[a${i}]`).join("");
const mix = music
  ? `${delays.join(";")};${voices}amix=inputs=${clips.length}:normalize=0[v];[${clips.length + 1}:a]volume=0.18[m];[v][m]amix=inputs=2:normalize=0,alimiter=limit=0.95,afade=t=out:st=${total - 1.5}:d=1.5[out]`
  : `${delays.join(";")};${voices}amix=inputs=${clips.length}:normalize=0[out]`;
const ff = spawn("ffmpeg", ["-y", "-v", "error", "-f", "image2pipe", "-framerate", String(FPS), "-i", "-", ...clips.flatMap((c) => ["-i", c]), ...(music ? ["-i", MUSIC] : []), "-filter_complex", mix, "-map", "0:v", "-map", "[out]", "-c:v", "libx264", "-crf", "20", "-pix_fmt", "yuv420p", "-c:a", "aac", "-t", String(total), "-movflags", "+faststart", join(here, "../public/intro.mp4")], { stdio: ["pipe", "inherit", "inherit"] });

for (let f = 0; f < Math.round(total * FPS); f++) {
  await b.run(`seek(${f / FPS})`);
  const s = await b.send("Page.captureScreenshot", { format: "jpeg", quality: 92 });
  if (!ff.stdin.write(Buffer.from(s.data, "base64"))) await new Promise((r) => ff.stdin.once("drain", r));
}
ff.stdin.end();
await new Promise((r) => ff.on("close", r));
b.close();
console.log(`intro.mp4: ${total.toFixed(1)}s`);
process.exit(0);
