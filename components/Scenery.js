// Original crayon-style art: sun, paper plane, hills, houses and flowers.
const ink = { stroke: "#241c1a", strokeWidth: 3, strokeLinecap: "round", strokeLinejoin: "round" };

function Flower({ x, y, s }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} {...ink}>
      <path d="M0 0Q-8 50 2 100" fill="none" />
      <path d="M0 66q24-24 40-16-8 24-40 16Z" fill="#f07656" />
      {[0, 60, 120, 180, 240, 300].map((a) => <ellipse key={a} cx="0" cy="-27" rx="12" ry="24" fill="#fffdf5" transform={`rotate(${a})`} />)}
      <circle r="14" fill="#ffc93c" />
    </g>
  );
}

function House({ x, y }) {
  return (
    <g transform={`translate(${x} ${y})`} {...ink}>
      <path d="M0 20h60v42H0Z" fill="#fffdf5" />
      <path d="M-8 22 30-8l38 30Z" fill="#f07656" />
      <path d="M22 62V42h16v20" fill="#5685cc" />
    </g>
  );
}

export function Sky() {
  return (
    <svg className="sky" viewBox="0 0 1200 160" aria-hidden>
      <g {...ink} fill="#ffc93c">
        <path d="m130 40 9 25 26 8-26 9-9 27-9-27-26-9 26-8Z" />
        <path d="m200 20 5 13 13 5-13 5-5 14-5-14-13-5 13-5Z" />
      </g>
      <g className="plane" {...ink}>
        <path d="M930 110q50 20 80-15t-12-35q-30 8 8 32t70-30" fill="none" strokeDasharray="8 10" />
        <path d="m1080 60 80-36-40 70-12-22Z" fill="#fffdf5" />
        <path d="m1108 72 52-48" fill="none" />
      </g>
    </svg>
  );
}

export function Land() {
  return (
    <svg className="land" viewBox="0 0 1200 220" preserveAspectRatio="xMidYMax slice" aria-hidden>
      <path d="M0 170Q180 90 400 160T780 140t420 10v70H0Z" fill="#ffe9a3" {...ink} />
      <path d="M0 200q260-60 560-10t640-30v60H0Z" fill="#bfe3b4" {...ink} />
      <g {...ink} fill="#5685cc">
        <ellipse cx="70" cy="115" rx="13" ry="46" />
        <ellipse cx="104" cy="135" rx="10" ry="32" />
        <path d="M70 160v25M104 165v15" />
      </g>
      <House x={150} y={112} />
      <House x={240} y={130} />
      <Flower x={1090} y={96} s={1.2} />
      <Flower x={990} y={130} s={0.8} />
    </svg>
  );
}
