"use client";
import { useState } from "react";
import Icon from "./Icon";

// [question, can it leave your computer?, explanation]
const ITEMS = [
  ["Text Dystil reads from your screen", false, "In the open source app it stays. If you pick a cloud model, a limited, cleaned part of it can go along with your prompt."],
  ["Screenshots", false, "Not taken at all unless you turn them on."],
  ["Anonymous usage counts", true, "Sent by default: numbers and timings, not your content. You can switch this off."],
  ["A question to Claude or GPT", true, "If you choose a cloud model, your prompt and some context go to that provider."],
  ["Captured activity in the Teams edition", true, "According to the README, raw capture goes to Dystil's servers. Ask about this before using it."],
];

export default function PrivacyCheck() {
  const [guess, setGuess] = useState({});
  const right = ITEMS.filter(([, leaves], i) => guess[i] === leaves).length;

  return (
    <div className="privacy">
      {ITEMS.map(([what, leaves, why], i) => (
        <div key={what} className="pcard">
          <b>{what}</b>
          <div>
            {[[false, "lock", "Stays"], [true, "plane", "Can leave"]].map(([value, icon, label]) => (
              <button key={label} className={guess[i] === value ? "" : "ghost"} aria-pressed={guess[i] === value} onClick={() => setGuess((g) => ({ ...g, [i]: value }))}><Icon name={icon} /> {label}</button>
            ))}
          </div>
          {i in guess && <p role="status"><Icon name={guess[i] === leaves ? "check" : "cross"} /> <strong>{guess[i] === leaves ? "Yes." : "Not quite."}</strong> {why}</p>}
        </div>
      ))}
      <p className="pscore">{right} of {ITEMS.length} right</p>
    </div>
  );
}
