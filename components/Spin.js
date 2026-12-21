"use client";
import { useState } from "react";
import Friend from "./Friend";
import Icon from "./Icon";

// [character, colour, name, who, what was seen, question, choices, result, schedule, evidence]
export const SCENES = [
  ["owl", "#f07656", "Invoices", "One person", "You wrote nearly the same invoice email four times today.", "What is the slow part?", ["Writing the email", "Collecting the amounts"], "Prompt: write a short invoice email for {client} with the amount and due date. Show me the draft first.", "Mondays at 9 am", ["09:10 Acme", "09:24 Bolt", "09:41 Cubit", "10:02 Delta"]],
  ["fox", "#8b5cf6", "Weekly report", "One person", "Every Friday you gather the same numbers into one report.", "What should arrive ready for you?", ["The numbers", "A first draft"], "Runbook: 1. Gather this week's numbers. 2. Mark what changed. 3. Write three lines on why. 4. You review and send.", "Fridays at 4 pm", ["Fri 16:05 sheet opened", "Fri 16:18 figures copied", "Fri 16:40 report sent"]],
  ["ghost", "#2f7cf6", "Order copying", "A team", "Orders are copied by hand from a sheet into the CRM.", "Where does it hurt most?", ["Typing it twice", "Fixing mistakes"], "Automation idea: read each new order row, prepare the CRM entry, and ask a person to approve it.", "Every hour", ["Acme order copied", "Bolt order copied", "Cubit order copied"]],
  ["cloud", "#157252", "Approvals", "A team", "Requests wait a long time for one person to say yes.", "Which is closer to the truth?", ["Details are missing", "Nobody knows it is waiting"], "Runbook: check the request is complete, send one clear summary to the approver, follow up after a day.", "Daily at 10 am", ["Request sent", "Question asked back", "Approved two days later"]],
  ["star", "#e8a317", "Onboarding", "A team", "The same setup steps are explained to every new person.", "What should be captured?", ["The steps", "The common questions"], "Runbook: accounts, tools, first task, who to ask. Keep it next to the team's notes.", "When someone joins", ["Accounts set up", "Tools explained", "Questions answered"]],
];

export default function Spin() {
  const [at, setAt] = useState(0);
  const [answer, setAnswer] = useState("");
  const [typed, setTyped] = useState("");
  const [on, setOn] = useState(false);
  const [face, color, name, who, seen, question, choices, result, schedule, evidence] = SCENES[at];
  const open = (i) => { setAt(i); setAnswer(""); setTyped(""); setOn(false); };

  return (
    <div className="spin">
      <div className="spin-top"><span>Interactive demo · Sample data</span><button className="ghost" onClick={() => open(0)}><Icon name="replay" /> Reset</button></div>
      <div className="spin-window">
        <div className="spin-list">
          <b>Your work</b>
          {SCENES.map((s, i) => (
            <button key={s[2]} aria-current={i === at} onClick={() => open(i)}>
              <Friend name={s[0]} color={s[1]} /><span><strong>{s[2]}</strong><small>{s[3]}</small></span>
            </button>
          ))}
        </div>
        <div className="spin-chat">
          <p className="pill">{name}</p>
          <p className="msg them">{seen}</p>
          {!answer ? (
            <form className="ask" onSubmit={(e) => { e.preventDefault(); if (typed.trim()) setAnswer(typed.trim()); }}>
              <b>{question}</b>
              {choices.map((c, i) => <button type="button" key={c} onClick={() => setAnswer(c)}><i>{i + 1}</i>{c}</button>)}
              <div><input aria-label="Your own answer" maxLength={80} value={typed} onChange={(e) => setTyped(e.target.value)} placeholder="Type your own answer…" /><button type="submit" aria-label="Send"><Icon name="right" /></button></div>
            </form>
          ) : (
            <>
              <p className="msg you">{answer}</p>
              <p className="msg them"><b>Ready to use</b><br />{result}</p>
            </>
          )}
          <div className="spin-foot"><span role="status">{answer ? "Done. Keep it if it helps." : "Waiting for your answer"}</span><button className="ghost" onClick={() => open((at + 1) % SCENES.length)}>Next <Icon name="right" /></button></div>
        </div>
        <div className="spin-side">
          <Friend key={name} name={face} color={color} happy={!!answer} />
          <b>{name}</b>
          <h4>What it saw</h4>
          <ul>{evidence.map((e) => <li key={e}>{e}</li>)}</ul>
          <h4>Schedule</h4>
          <label><input type="checkbox" checked={on} onChange={() => setOn(!on)} /> {schedule}<small>{on ? "On (sample)" : "Off"}</small></label>
        </div>
      </div>
    </div>
  );
}
