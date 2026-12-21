"use client";
import Link from "next/link";
import { useState } from "react";
import Mascot from "./Mascot";
import useVoice from "./useVoice";
import { play } from "./sound";
import { Land, Sky } from "./Scenery";
import Friend from "./Friend";
import IdeaLab from "./IdeaLab";
import LeadBox from "./LeadBox";
import Icon from "./Icon";
import Nav from "./Nav";

const LINES = {
  welcome: "Hi, I'm Drip! Want to see how Dystil works? Let's play.",
  who: "First, tell me. Are you here for yourself, or for a company?",
  goal: "Great. Are you here to understand Dystil, or to build an idea?",
  idea: "Tell me one task you repeat, and I will suggest what to build.",
  spot: "Level one. This is your Monday. Tap the task you keep repeating.",
  done: "You did it! That is the whole Dystil loop.",
};

// Each audience gets its own day, repeated task and questions.
const PATHS = {
  individual: {
    day: "Level one. This is your Monday. Tap the task you keep repeating.",
    tasks: ["Read team chat", "Send invoice to Acme", "Fix a typo", "Send invoice to Bolt", "Join standup", "Send invoice to Cubit", "Book a flight", "Send invoice to Delta"],
    repeat: "Send invoice",
    icon: "invoice",
    noun: "invoice",
    readings: ["Sending the invoice takes too long.", "Collecting the numbers takes too long."],
    hide: "Level two. This is a note you wrote for yourself. Tap everything private.",
    ask: "Level three. What annoys you most about your invoices?",
    fix: "Level four. What would help you most?",
    secrets: "Simple rules hide the email, phone and password before saving. A local model looks for names afterwards. The amount is not caught by the rules.",
    words: [
      { t: "Email" }, { t: "Priya", by: "model" }, { t: "at" }, { t: "priya@acme.com", by: "rule", as: "[EMAIL]" },
      { t: "or call" }, { t: "(415) 555-0132", by: "rule", as: "[PHONE]" }, { t: "about the" },
      { t: "₹48,000", by: "none" }, { t: "invoice," }, { t: "password: mango42", by: "rule", as: "password: [PASSWORD]" },
    ],
  },
  company: {
    day: "Level one. This is your team's Monday. Tap the work that keeps repeating.",
    tasks: ["Read team chat", "Copy Acme order to CRM", "Fix a typo", "Copy Bolt order to CRM", "Join standup", "Copy Cubit order to CRM", "Book a flight", "Copy Delta order to CRM"],
    repeat: "Copy",
    icon: "save",
    noun: "order",
    readings: ["Typing each order twice is the problem.", "Waiting for approval is the problem."],
    hide: "Level two. This message goes around your team. Tap everything private.",
    ask: "Level three. Where does your team lose the most time on orders?",
    fix: "Level four. What should your team share?",
    secrets: "Simple rules hide the email, card number and password before saving. A local model looks for names afterwards. The order value is not caught by the rules.",
    words: [
      { t: "Ask" }, { t: "Rahul", by: "model" }, { t: "to bill" }, { t: "accounts@northwind.com", by: "rule", as: "[EMAIL]" },
      { t: "on card" }, { t: "4111 1111 1111 1111", by: "rule", as: "[CREDIT_CARD]" }, { t: "for the" },
      { t: "₹2,10,000", by: "none" }, { t: "order," }, { t: "password: river88", by: "rule", as: "password: [PASSWORD]" },
    ],
  },
};

const MAP = [["search", "Spot"], ["hide", "Hide"], ["chat", "Clarify"], ["tools", "Build"]];
const ICON_FOR = { "Read team chat": "chat", "Fix a typo": "pencil", "Join standup": "people", "Book a flight": "plane" };
const MAX = 100;
const POKES = ["Hey, that tickles!", "I love spotting boring tasks.", "Psst. Tap the big buttons to play.", "Drip, drip. I am made of distilled work."];

const IDEAS = {
  individual: ["Draft the Monday report before you sit down", "Turn a repeated reply into a reusable prompt", "Keep a checklist for month-end"],
  company: ["Find where approvals keep stalling", "Spot manual copying between two tools", "Turn one expert's routine into a shared runbook"],
};

export default function Game() {
  const [step, setStep] = useState("welcome");
  const [who, setWho] = useState("individual");
  const [goal, setGoal] = useState("understand");
  const [picked, setPicked] = useState([]);
  const [revealed, setRevealed] = useState(false);
  const [note, setNote] = useState("");
  const [built, setBuilt] = useState("");
  const [score, setScore] = useState(0);
  const [mood, setMood] = useState({ name: "", n: 0 });
  const [pokes, setPokes] = useState(0);
  const voice = useVoice();
  const path = PATHS[who];
  const lineFor = (key) => (key === "spot" ? path.day : path[key] || LINES[key]);
  const react = (name) => setMood((m) => ({ name, n: m.n + 1 }));

  const sfx = (notes) => !voice.muted && play(notes);
  const win = (points) => {
    setScore((n) => n + points);
    react("jump");
    sfx([523, 659, 784]);
  };

  const go = (next) => {
    setStep(next);
    setPicked([]);
    setRevealed(false);
    setNote("");
    if (next === "welcome") setScore(0);
    sfx(next === "done" ? [523, 659, 784, 1047, 1319] : [440, 587]);
    voice.say(lineFor(next));
  };

  const tell = (text) => {
    setNote(text);
    voice.say(text);
  };

  const toggle = (i) => setPicked((p) => (p.includes(i) ? p.filter((x) => x !== i) : [...p, i]));

  const spot = (i) => {
    if (!path.tasks[i].startsWith(path.repeat)) {
      sfx([180, 140]);
      react("shake");
      return tell("That one only happens once. Look again.");
    }
    if (picked.includes(i)) return;
    const next = [...picked, i];
    setPicked(next);
    win(10);
    tell(next.length === 4 ? "Found all four! Dystil calls this worth fixing." : `That's ${next.length} of 4.`);
  };

  const reveal = () => {
    setRevealed(true);
    const points = picked.reduce((n, i) => n + (path.words[i].by ? 10 : -5), 0);
    win(Math.max(0, Math.min(40, points)));
    tell(path.secrets);
  };

  const levels = ["spot", "hide", "ask", "fix"];
  const level = levels.indexOf(step);

  return (
    <>
    {level < 0 && <Sky />}
    <main className="stage">
      <Nav voice={voice} />

      {(level >= 0 || step === "done") && (
        <div className="hud">
          <ol className="map">
            {MAP.map(([icon, name], i) => (
              <li key={name} aria-current={i === level ? "step" : undefined} className={step === "done" || i < level ? "passed" : i === level ? "now" : ""}><Icon name={icon} />{name}</li>
            ))}
          </ol>
          <b key={score} className="score"><Icon name="star" />{score}</b>
        </div>
      )}
      {step === "done" && (
        <div className="confetti" aria-hidden>
          {Array.from({ length: 60 }, (_, i) => (
            <i key={i} style={{ left: `${(i * 37) % 100}%`, animationDelay: `${(i % 12) * 0.12}s`, background: ["#56D59D", "#E8B452", "#E95E54", "#3566a8"][i % 4] }} />
          ))}
        </div>
      )}

      <div className="cast">
        <Friend name="ghost" color="#2f7cf6" happy={step === "done" || mood.name === "jump"} talking={voice.talking} />
        <button key={mood.n} className={`poke ${mood.name}`} aria-label="Poke Drip" onClick={() => { react("jump"); setPokes((n) => n + 1); sfx([660, 880]); tell(POKES[pokes % POKES.length]); }}>
          <Mascot talking={voice.talking} happy={step === "done" || mood.name === "jump"} />
        </button>
        <Friend name="fox" color="#8b5cf6" happy={step === "done" || mood.name === "jump"} talking={voice.talking} />
      </div>
      {step === "welcome" && (
        <div>
          <h1 className="hero">Dystil Quest</h1>
          <p className="sub">Learn how Dystil works by playing.</p>
        </div>
      )}
      <p key={note || step} className="bubble" aria-live="polite">{note || lineFor(step)}</p>
      <button className="replay" disabled={voice.muted} onClick={() => voice.say(note || lineFor(step))}><Icon name="replay" /> Hear it again</button>

      {step === "welcome" && <button onClick={() => go("who")}>Start <Icon name="play" /></button>}

      {step === "who" && (
        <div className="row">
          <button onClick={() => { setWho("individual"); go("goal"); }}><Icon name="person" /> Just me</button>
          <button onClick={() => { setWho("company"); go("goal"); }}><Icon name="building" /> A company</button>
        </div>
      )}

      {step === "goal" && (
        <div className="row">
          <button onClick={() => { setGoal("understand"); go("spot"); }}><Icon name="eye" /> Understand it</button>
          <button onClick={() => { setGoal("build"); go("idea"); }}><Icon name="bulb" /> Build an idea</button>
        </div>
      )}

      {step === "idea" && (
        <>
          <IdeaLab who={who} say={voice.say} />
          <div className="row">
            <button className="ghost" onClick={() => go("spot")}>Play the levels <Icon name="play" /></button>
            <Link className="btn" href="/docs#build">Open the code guide</Link>
          </div>
        </>
      )}

      {step === "spot" && (
        <>
          <div className="grid">
            {path.tasks.map((t, i) => (
              <button key={t} className={`card ${picked.includes(i) ? "on" : ""}`} aria-pressed={picked.includes(i)} onClick={() => spot(i)}><Icon name={ICON_FOR[t] || path.icon} size={34} /><br />{t}</button>
            ))}
          </div>
          {picked.length === 4 && <button onClick={() => go("hide")}>Next level <Icon name="play" /></button>}
        </>
      )}

      {step === "hide" && (
        <>
          <div className="sentence">
            {path.words.map((w, i) =>
              revealed ? (
                <span key={i} className={`word ${w.by || ""}`}>{w.by === "model" ? "[PERSON]" : w.as || w.t}</span>
              ) : (
                <button key={i} className={`word ${picked.includes(i) ? "on" : ""}`} aria-pressed={picked.includes(i)} onClick={() => toggle(i)}>{w.t}</button>
              )
            )}
          </div>
          {revealed ? (
            <>
              <p className="legend"><span className="word rule">rules, before saving</span><span className="word model">local model, later (may vary)</span><span className="word none">not caught by rules</span></p>
              <button onClick={() => go("ask")}>Next level <Icon name="play" /></button>
            </>
          ) : (
            <button onClick={reveal}>Check my answer</button>
          )}
        </>
      )}

      {step === "ask" && (
        <div className="row">
          {path.readings.map((r) => (
            <button key={r} className="card" onClick={() => { win(10); go("fix"); }}>“{r}”</button>
          ))}
        </div>
      )}

      {step === "fix" && (
        <div className="row">
          {["Automation", "Prompt", "Runbook"].map((kind) => (
            <button key={kind} onClick={() => { win(10); setBuilt(kind); go("done"); }}>Build a {kind.toLowerCase()}</button>
          ))}
        </div>
      )}

      {step === "done" && (
        <>
          <p className="badge"><Icon name={score >= MAX ? "trophy" : score >= 70 ? "medal" : "sprout"} size={34} /> {score >= MAX ? "Master Distiller" : score >= 70 ? "Task Hunter" : "Curious Starter"} · {score} / {MAX}</p>
          <section className="panel">
            {who === "company" ? (
              <>
                <h2>Ready to use: {path.noun} {built.toLowerCase()}</h2>
                <p>Sample result. Nothing was really built or sent.</p>
                <h3>What a team could look for</h3>
              </>
            ) : (
              <>
                <h2>Nice work! Your invoice {built.toLowerCase()} is ready.</h2>
                <p>You spotted the same job four times. Dystil is made to notice that for you, ask one question, and help you stop starting from zero.</p>
                <p className="small">This is a sample. Nothing was really built or sent.</p>
                <h3>What would you hand off next?</h3>
              </>
            )}
            <ul>{IDEAS[who].map((x) => <li key={x}>{x}</li>)}</ul>
            <p className="small">
              These are examples, not a feature list.
              {who === "company" && " The Teams edition processes raw capture on Dystil's servers, with an administrator's approval."}
            </p>
          </section>
          {who === "company" && <LeadBox say={voice.say} />}
          <div className="row">
            <Link className="btn" href={goal === "build" ? "/docs#build" : "/docs"}>{goal === "build" ? "Open the code guide" : "Read the simple guide"}</Link>
            <Link className="btn" href="/demo">Watch the intro</Link>
            <button onClick={() => go("idea")}><Icon name="bulb" /> Build my idea</button>
            <button className="ghost" onClick={() => go("welcome")}>Play again</button>
          </div>
        </>
      )}
    </main>
    <Land />
    </>
  );
}
