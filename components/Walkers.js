"use client";
import { useState } from "react";
import Friend from "./Friend";
import Icon from "./Icon";
import Mascot from "./Mascot";
import useVoice from "./useVoice";

// The five characters on the hill. Each tells one fact in a cloud bubble.
const CAST = [
  ["owl", "#f07656", "I read text like a screen reader does. Screenshots stay off unless you turn them on."],
  ["ghost", "#2f7cf6", "Before anything is saved, rules hide emails, keys and passwords. They are not perfect."],
  ["drip", null, "Dystil works in three steps: Worth fixing, Ask for fix, Ready to use."],
  ["fox", "#8b5cf6", "You choose the model. With Ollama it runs on your own computer."],
  ["star", "#157252", "You keep prompts, runbooks and automations, and use them again."],
];

export default function Walkers() {
  const [at, setAt] = useState(null);
  const voice = useVoice();
  const tell = (i) => {
    if (i === at) { setAt(null); window.speechSynthesis?.cancel(); return; }
    setAt(i);
    voice.say(CAST[i][2]);
  };

  return (
    <div className="walkers" onKeyDown={(e) => e.key === "Escape" && setAt(null)}>
      {at !== null && (
        <div className="cloud" key={at} role="status">
          <p>{CAST[at][2]}</p>
          <button onClick={() => voice.say(CAST[at][2])}><Icon name="sound" /> Hear again</button>
          <button className="ghost" onClick={() => setAt(null)}><Icon name="cross" /> Close</button>
        </div>
      )}
      {CAST.map(([name, color], i) => (
        <button key={name} className={`walker w-${name}`} aria-pressed={at === i} aria-label={`Hear a fact from ${name}`} onClick={() => tell(i)}>
          {name === "drip" ? <Mascot happy talking={voice.talking && at === i} /> : <Friend furry name={name} color={color} happy={at === i} />}
        </button>
      ))}
    </div>
  );
}
