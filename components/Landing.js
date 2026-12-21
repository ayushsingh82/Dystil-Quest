"use client";
import Link from "next/link";
import { useState } from "react";
import Architecture from "./Architecture";
import Chat from "./Chat";
import Code from "./Code";
import PrivacyCheck from "./PrivacyCheck";
import Friend from "./Friend";
import Icon from "./Icon";
import Mascot from "./Mascot";
import Nav from "./Nav";
import { Land, Sky } from "./Scenery";
import Spin from "./Spin";
import Walkers from "./Walkers";

const CARDS = [
  ["blue wide", "owl", "#2f7cf6", "Finds repeated work", "You do not write a list. Dystil brings the list to you."],
  ["pink", "fox", "#f07656", "Shows its evidence", "Open a finding and see what it saw."],
  ["violet", "cloud", "#8b5cf6", "Asks, then builds", "Your judgement is the part it cannot guess."],
  ["yellow", "ghost", "#e8a317", "Stays on your computer", "In the open source app, captured work is not sent away."],
  ["green wide", "jelly", "#157252", "Your choice of model", "Run one locally with Ollama, or connect Anthropic or OpenAI."],
  ["orange", "star", "#d9548b", "Things you keep", "Prompts, runbooks and automations."],
];

const DAY = [
  ["9 am", "Spot it", "You send the fourth invoice email of the morning.", "That makes four similar emails. Worth fixing?"],
  ["Noon", "Clarify it", "Dystil asks which part is slow. You say collecting the amounts.", "Got it. The amounts, not the writing."],
  ["6 pm", "Keep it", "A checklist is ready. Use it next Monday.", "Your checklist is in Ready to use."],
];

const PROMPTS = {
  "Just me": [
    ["Draft the Monday report", "Every Monday, gather last week's numbers, note what changed, and draft a short report for me to review."],
    ["Reply to common questions", "When I get a question I have answered before, draft a reply from my earlier answer. Do not send it."],
    ["Prepare for a call", "Before my next call, list what we decided last time and what is still open."],
  ],
  "My team": [
    ["Check a request is complete", "Before a request goes to approval, check the needed details and list what is missing."],
    ["Onboard a new person", "Make a first-week checklist with accounts, tools, first task and who to ask."],
    ["Hand over work", "Summarise what is in progress, what is blocked and the next step for each item."],
  ],
};

const FAQ = [
  ["What is Dystil?", "A desktop app that finds work you repeat and helps you build something to do it."],
  ["Is it recording my screen?", "The open source app reads text, not pictures. Screenshots happen only if you turn them on."],
  ["Does anything leave my computer?", "Anonymous usage counts are on by default and can be turned off. A cloud model, if you choose one, receives your prompt and some context."],
  ["What about teams?", "The Teams edition finds work that repeats across people. To do that it processes raw captured activity on Dystil's servers, with an administrator's approval."],
  ["Is it open source?", "The desktop app and crates are under Apache 2.0."],
];

export default function Landing() {
  const [day, setDay] = useState(0);
  const [group, setGroup] = useState("Just me");

  return (
    <>
      <Nav />
      <main className="landing">
        <section className="hero-big">
          <Sky />
          <h1>Your busywork,<br /><mark>handled.</mark></h1>
          <p>Dystil notices the work you repeat and helps you build the fix.</p>
          <div className="row">
            <Link className="btn" href="/play">Play the quest <Icon name="play" /></Link>
            <Link className="btn ghost" href="/demo">Watch the intro</Link>
          </div>
          <Walkers />
          <div className="hill">
            <Land />
          </div>
        </section>

        <section>
          <h2>Dystil in one minute</h2>
          <div className="steps3">
            {[["owl", "#f07656", "It watches", "You work as usual. It notes what keeps coming back.", "That is the fourth invoice today."], ["fox", "#8b5cf6", "It asks", "One question, so it fixes the right problem.", "Is it the writing, or the numbers?"], ["ghost", "#2f7cf6", "You keep the fix", "A prompt, checklist or automation to use again.", "Here is your checklist."]].map(([face, color, title, text, says], i) => (
              <div key={title} className="step">
                <span className="num">{i + 1}</span>
                <Friend name={face} color={color} furry />
                <q>{says}</q>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2>Leave it to Dystil</h2>
          <div className="bento">
            {CARDS.map(([tone, face, color, title, text]) => (
              <div key={title} className={`bcard ${tone}`}><h3>{title}</h3><p>{text}</p><Friend name={face} color={color} furry /></div>
            ))}
          </div>
        </section>

        <section id="spin">
          <h2>Take Dystil for a spin</h2>
          <p className="intro">Pick some work, answer one question, and see what you get.</p>
          <Spin />
        </section>

        <section>
          <h2>Meet the crew inside</h2>
          <p className="intro">Seven parts, seven characters. Tap one to hear what it does.</p>
          <Architecture />
        </section>

        <section>
          <h2>Is it private?</h2>
          <p className="intro">Guess first, then see the answer. These are about the open source app unless it says Teams.</p>
          <PrivacyCheck />
        </section>

        <section className="night">
          <div>
            <h2>Works with your AI tools</h2>
            <p>Automations run through Claude Code or Codex. Other agents can ask about your work over MCP.</p>
            <div className="toolchips">{["Claude Code", "Codex", "Ollama", "Anthropic", "OpenAI", "MCP"].map((t) => <span key={t}>{t}</span>)}</div>
          </div>
          <div className="chatcard">
            <b><Icon name="plug" /> Another agent, over MCP</b>
            <p className="msg you">What did I work on yesterday?</p>
            <p className="msg them">Mostly invoices: four similar emails between 9 and 10.</p>
            <small>Example only. No accounts connected.</small>
          </div>
        </section>

        <section className="split">
          <div>
            <h2>A day with Dystil</h2>
            {DAY.map(([time, title, text], i) => (
              <button key={title} className="hour" aria-expanded={day === i} onClick={() => setDay(i)}>
                <span>{time}</span><strong>{title}</strong>{day === i && <em>{text}</em>}
              </button>
            ))}
          </div>
          <div className="chatcard">
            <b><Friend name="cloud" color="#157252" /> Dystil</b>
            <p className="msg them" key={day}>{DAY[day][3]}</p>
            <small>Example chat</small>
          </div>
        </section>

        <section className="split">
          <div>
            <h2>What would you hand off?</h2>
            <p>Copy a starting prompt and change it to fit you.</p>
            <div className="row left">{Object.keys(PROMPTS).map((g) => <button key={g} className={g === group ? "" : "ghost"} aria-pressed={g === group} onClick={() => setGroup(g)}>{g}</button>)}</div>
          </div>
          <div>{PROMPTS[group].map(([title, text]) => <div key={title} className="prompt"><h3>{title}</h3><Code text={text} /></div>)}</div>
        </section>

        <section id="faq" className="split">
          <h2>Curious about Dystil?</h2>
          <div>{FAQ.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
        </section>

        <footer>
          <Mascot happy />
          <h2>What do you keep doing?</h2>
          <Link className="btn" href="/play">Find out <Icon name="right" /></Link>
        </footer>
      </main>
      <Chat />
    </>
  );
}
