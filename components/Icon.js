// Our own hand-drawn style icons: ink outline plus one crayon fill.
const Y = "#ffc93c", G = "#56D59D", R = "#f07656", B = "#7aa7ea", W = "#fffdf5";
const f = (color, d) => <path fill={color} d={d} />;
const l = (d) => <path fill="none" d={d} />;

const ICONS = {
  down: l("m7 12 9 9 9-9"),
  left: l("M27 16H5m9-9-9 9 9 9"),
  right: l("M5 16h22m-9-9 9 9-9 9"),
  check: l("m5 17 8 8L27 8"),
  cross: l("M8 8l16 16m0-16L8 24"),
  person: <>{f(Y, "M11 9a5 5 0 1 0 10 0a5 5 0 1 0-10 0")}{f(G, "M6 28q1-11 10-11t10 11Z")}</>,
  building: <>{f(B, "M7 28V5h18v23Z")}{l("M12 10h2m4 0h2m-8 6h2m4 0h2m-6 12v-5h4v5M4 28h24")}</>,
  code: <>{f(W, "M3 6h26v20H3Z")}{l("m11 12-4 4 4 4m10-8 4 4-4 4m-3-10-4 12")}</>,
  sparkle: <>{f(Y, "M14 3q2 9 11 11-9 2-11 13-2-11-11-13 9-2 11-11Z")}{l("M25 22v7m-3.500-3.500h7")}</>,
  search: <>{f(B, "M5 13a9 9 0 1 0 18 0a9 9 0 1 0-18 0")}{l("m21 20 8 8M9 12q1-3 4-4")}</>,
  hide: <>{f(W, "M3 16q13-15 26 0-13 15-26 0Z")}{f(G, "M12 16a4 4 0 1 0 8 0a4 4 0 1 0-8 0")}{l("M6 27 26 5")}</>,
  eye: <>{f(W, "M3 16q13-15 26 0-13 15-26 0Z")}{f(B, "M11 16a5 5 0 1 0 10 0a5 5 0 1 0-10 0")}</>,
  chat: <>{f(G, "M4 6h24v17H14l-7 6v-6H4Z")}{l("M10 12h12m-12 5h8")}</>,
  tools: <>{f(R, "M19 4a7 7 0 0 0-6 10L4 23l5 5 9-9a7 7 0 0 0 10-8l-5 4-5-5 4-5Z")}</>,
  star: f(Y, "m16 3 4 8 9 1-7 6 2 10-8-5-8 5 2-10-7-6 9-1Z"),
  trophy: <>{f(Y, "M9 4h14v8q-1 8-7 8t-7-8Z")}{l("M9 7H4q0 7 6 8m13-8h5q0 7-6 8m-6 5v6m-6 3h12")}</>,
  medal: <>{l("m9 3 5 11m9-11-5 11")}{f(B, "M8 21a8 8 0 1 0 16 0a8 8 0 1 0-16 0")}{f(Y, "m16 17 1.500 3 3 .5-2 2 .5 3-3-1.500-3 1.500.5-3-2-2 3-.5Z")}</>,
  sprout: <>{l("M16 29V15")}{f(G, "M16 17Q4 19 4 7q12-1 12 10Zm0-3q0-11 12-10 0 11-12 10Z")}</>,
  sound: <>{f(Y, "M4 12h6l8-7v22l-8-7H4Z")}{l("M22 11q4 5 0 10m4-14q7 9 0 18")}</>,
  mute: <>{f(W, "M4 12h6l8-7v22l-8-7H4Z")}{l("m22 12 8 8m0-8-8 8")}</>,
  replay: l("M7 12a10 10 0 1 1-1 9M6 4v9h9"),
  play: f(G, "M8 4 28 16 8 28Z"),
  invoice: <>{f(W, "M7 3h18v26l-3-2-3 2-3-2-3 2-3-2-3 2Z")}{l("M11 10h10m-10 6h10m-10 5h5")}</>,
  pencil: <>{f(Y, "m5 27 2-7L22 5l5 5-15 15Z")}{l("m19 8 5 5M5 27l7-2")}</>,
  people: <>{f(B, "M6 10a4 4 0 1 0 8 0a4 4 0 1 0-8 0M3 27q0-10 7-10t7 10Z")}{f(R, "M18 10a4 4 0 1 0 8 0a4 4 0 1 0-8 0M15 27q0-10 7-10t7 10Z")}</>,
  plane: <>{f(W, "M3 14 29 4 18 28l-4-10Z")}{l("m14 18 15-14")}</>,
  wave: <>{f(Y, "M9 17V8q2-3 4 0v6V5q2-3 4 0v9V7q2-3 4 0v9l3-4q4-1 2 3l-6 11q-9 7-15-4l-2-7q3-3 6 2Z")}</>,
  calendar: <>{f(W, "M4 7h24v21H4Z")}{f(R, "M4 7h24v7H4Z")}{l("M10 3v7m12-7v7M10 19h3m6 0h3m-12 5h3")}</>,
  gear: <>{f(B, "m13 3h6l1 4 4-2 4 5-3 3 4 2-2 6h-4l1 4-5 3-3-3-3 3-5-3 1-4H5l-2-6 4-2-3-3 4-5 4 2Z")}{f(W, "M12 16a4 4 0 1 0 8 0a4 4 0 1 0-8 0")}</>,
  lock: <>{l("M10 14V9a6 6 0 0 1 12 0v5")}{f(Y, "M6 14h20v15H6Z")}{l("M16 19v5")}</>,
  rocket: <>{f(W, "M16 3q10 8 6 20H10Q6 11 16 3Z")}{f(R, "m10 17-6 9 6-1m12-8 6 9-6-1M13 23l3 7 3-7")}{f(B, "M13 12a3 3 0 1 0 6 0a3 3 0 1 0-6 0")}</>,
  puzzle: f(G, "M5 9h7q-3-7 4-7t4 7h7v7q7-3 7 4t-7 4v6H5v-7q7 3 7-3t-7-3Z"),
  gift: <>{f(R, "M5 14h22v15H5Z")}{f(Y, "M3 9h26v6H3Z")}{l("M16 9v20M16 9q-11 0-7-6t7 6q3-12 7-6t-7 6")}</>,
  mouse: f(W, "m7 4 19 13-9 1 6 9-5 3-5-10-6 6Z"),
  save: <>{f(B, "M5 8q0-5 11-5t11 5v17q0 5-11 5T5 25Z")}{l("M5 8q0 5 11 5t11-5M5 17q0 5 11 5t11-5")}</>,
  bulb: <>{f(Y, "M16 3a9 9 0 0 1 5 16v4H11v-4a9 9 0 0 1 5-16Z")}{l("M12 27h8m-6 3h4")}</>,
  robot: <>{f(W, "M6 10h20v17H6Z")}{f(G, "M10 15h4v4h-4Zm8 0h4v4h-4Z")}{l("M16 10V4m-4 19h8M3 16v5m26-5v5")}</>,
  loop: l("M26 13A11 11 0 0 0 6 12m0 7a11 11 0 0 0 20 1M6 4v8h8m12 16v-8h-8"),
  plug: <>{f(R, "M8 12h16v5q-1 7-8 7t-8-7Z")}{l("M12 3v9m8-9v9m-4 12v6")}</>,
  palette: <>{f(W, "M16 3C-2 5 1 30 18 29c6-1 0-6 4-8s9 1 8-7Q27 3 16 3Z")}{f(R, "M9 12h.1a2 2 0 1 0 0 .1")}{f(B, "M17 9a2 2 0 1 0 .1 0")}{f(G, "M10 21a2 2 0 1 0 .1 0")}</>,
  thumb: <>{f(B, "M3 14h6v15H3Z")}{f(Y, "M9 15l7-12q5 0 3 9h8q4 3 0 6 2 4-2 5 1 5-4 5h-8l-4-3Z")}</>,
};

export default function Icon({ name, size = "1.35em" }) {
  return (
    <svg className="icon" aria-hidden viewBox="0 0 32 32" width={size} height={size} stroke="#241c1a" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      {ICONS[name]}
    </svg>
  );
}
