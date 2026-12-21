"use client";
import { useState } from "react";
import Icon from "./Icon";

const EXAMPLES = {
  individual: ["Sending invoices", "Writing a weekly report", "Replying to the same question"],
  company: ["Copying orders into the CRM", "Chasing approvals", "Onboarding a new person"],
};

// A simple rule of thumb, run in the browser. Nothing is sent anywhere.
function suggest(judgement, scheduled) {
  if (judgement) return ["Runbook", "Your judgement matters, so keep clear steps and decide yourself."];
  if (scheduled) return ["Automation", "It arrives on a schedule and needs no decision, so it can run by itself."];
  return ["Prompt", "You do it the same way on demand, so save the instructions and reuse them."];
}

export default function IdeaLab({ who, say }) {
  const [task, setTask] = useState("");
  const [judgement, setJudgement] = useState(false);
  const [scheduled, setScheduled] = useState(false);
  const [idea, setIdea] = useState(null);
  const [copied, setCopied] = useState("Copy the brief");

  const make = (e) => {
    e.preventDefault();
    const [kind, why] = suggest(judgement, scheduled);
    setIdea({ kind, why, brief: `Task: ${task.trim()}\nFor: ${who === "company" ? "a team" : "one person"}\nBuild: ${kind}\nWhy: ${why}\nFirst step: write down the last three times this happened.` });
    setCopied("Copy the brief");
    say(`I suggest a ${kind.toLowerCase()}. ${why}`);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(idea.brief);
      setCopied("Copied");
    } catch {
      setCopied("Select and copy");
    }
  };

  return (
    <form className="panel lab" onSubmit={make}>
      <label htmlFor="task"><b>What do you keep doing?</b></label>
      <input id="task" required maxLength={80} value={task} onChange={(e) => { setTask(e.target.value); setIdea(null); }} placeholder="Type it, or pick one below" />
      <div className="row">
        {EXAMPLES[who].map((x) => <button type="button" className="chip" key={x} onClick={() => { setTask(x); setIdea(null); }}>{x}</button>)}
      </div>
      <label><input type="checkbox" checked={judgement} onChange={(e) => { setJudgement(e.target.checked); setIdea(null); }} /> I need to make a call each time</label>
      <label><input type="checkbox" checked={scheduled} onChange={(e) => { setScheduled(e.target.checked); setIdea(null); }} /> It happens on a schedule</label>
      <button type="submit"><Icon name="bulb" /> Give me an idea</button>
      {idea && (
        <div className="idea">
          <h2><Icon name="gift" /> Build a {idea.kind.toLowerCase()}</h2>
          <pre className="wrap">{idea.brief}</pre>
          <button type="button" onClick={copy}>{copied}</button>
        </div>
      )}
    </form>
  );
}
