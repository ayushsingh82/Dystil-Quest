"use client";
import { useState } from "react";
import Friend from "./Friend";
import Icon from "./Icon";
import useVoice from "./useVoice";

// One mascot per part of the app. Each tells one fact.
const PARTS = [
  ["owl", "#f07656", "Capture", "dystil-capture", "I read the text on your screen, like a screen reader does. I work around your activity, not nonstop."],
  ["fox", "#8b5cf6", "Redact", "dystil-redact", "I blank out emails, keys and passwords before anything is saved. I am careful, but not perfect."],
  ["jelly", "#2f7cf6", "Storage", "dystil-storage", "I keep one SQLite database on your computer."],
  ["leaf", "#157252", "Work index", "dystil-work-index", "I group activity into short visits. I record what happened and never guess why."],
  ["cloud", "#e8a317", "Insights", "dystil-insights", "I find repeated work and put it in Worth fixing."],
  ["ghost", "#d9548b", "AI", "dystil-ai", "I talk to the model you choose. No model is built into the app."],
  ["star", "#3a9b52", "Automation", "dystil-automation", "I save what you decide to keep, so it can run again."],
];

export default function Architecture() {
  const [at, setAt] = useState(0);
  const voice = useVoice();
  const [, , name, crate, fact] = PARTS[at];
  const pick = (i) => { setAt(i); voice.say(PARTS[i][4]); };

  return (
    <div className="arch">
      <div className="arch-row">
        {PARTS.map(([face, color, part], i) => (
          <button key={part} style={{ animationDelay: `${i * -0.45}s` }} aria-pressed={i === at} onClick={() => pick(i)}>
            <Friend name={face} color={color} happy={i === at} />
            <span>{i + 1}. {part}</span>
          </button>
        ))}
      </div>
      <div className="fact" key={name} style={{ "--tone": PARTS[at][1] }}>
        <div className="fact-face">
          <Friend furry name={PARTS[at][0]} color={PARTS[at][1]} happy talking={voice.talking} />
          <span>Part {at + 1} of {PARTS.length}</span>
        </div>
        <div className="fact-body">
          <h3>{name}</h3>
          <code>{crate}</code>
          <p role="status">“{fact}”</p>
          <div className="fact-actions">
            <button className="ghost" onClick={() => voice.say(fact)}><Icon name="sound" /> Hear it</button>
            <button className="ghost" aria-label="Previous part" onClick={() => pick((at + PARTS.length - 1) % PARTS.length)}><Icon name="left" /></button>
            <button onClick={() => pick((at + 1) % PARTS.length)}>Next part <Icon name="right" /></button>
          </div>
          <div className="dots" aria-hidden>{PARTS.map((part, i) => <i key={part[2]} className={i === at ? "on" : ""} />)}</div>
        </div>
      </div>
    </div>
  );
}
