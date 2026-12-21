"use client";
import { useEffect, useRef } from "react";

// Drip: an original droplet character. Its eyes follow the pointer.
export default function Mascot({ talking, happy }) {
  const svg = useRef(null);
  const eyes = useRef(null);

  useEffect(() => {
    function look(e) {
      const box = svg.current.getBoundingClientRect();
      const x = Math.tanh((e.clientX - box.left - box.width / 2) / 200) * 7;
      const y = Math.tanh((e.clientY - box.top - box.height / 2) / 200) * 5;
      eyes.current.style.transform = `translate(${x}px, ${y}px)`;
    }
    window.addEventListener("pointermove", look);
    return () => window.removeEventListener("pointermove", look);
  }, []);

  return (
    <svg ref={svg} className="mascot" viewBox="0 0 120 140" role="img" aria-label="Drip, the guide">
      <path d="M60 6C60 6 14 62 14 92a46 42 0 0 0 92 0C106 62 60 6 60 6Z" fill="#56D59D" stroke="#151616" strokeWidth="4" strokeLinejoin="round" />
      <path d="M32 84q2-16 14-30" fill="none" stroke="#FFFEFA" strokeWidth="6" strokeLinecap="round" />
      <g ref={eyes} fill="#151616">
        <ellipse cx="46" cy="88" rx="5" ry="9" />
        <ellipse cx="74" cy="88" rx="5" ry="9" />
      </g>
      {talking ? (
        <ellipse className="mouth" cx="60" cy="110" rx="8" ry="7" fill="#151616" />
      ) : (
        <path d={happy ? "M46 106q14 18 28 0" : "M50 108q10 8 20 0"} fill="none" stroke="#151616" strokeWidth="4" strokeLinecap="round" />
      )}
    </svg>
  );
}
