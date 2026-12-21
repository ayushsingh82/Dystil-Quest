"use client";
import { useEffect, useRef, useState } from "react";
import Icon from "./Icon";
import Mascot from "./Mascot";
import useVoice from "./useVoice";

const IDEAS = ["What is Dystil?", "Is it private?", "How do I run it?", "What about teams?"];

// Drip as a floating chat helper. `greeting` changes with the page; `actions` are page shortcuts.
export default function Chat({ greeting = "Hi, I'm Drip. Ask me anything about Dystil.", actions = [] }) {
  const voice = useVoice();
  const [open, setOpen] = useState(false);
  const [seen, setSeen] = useState("");
  const [log, setLog] = useState([]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const end = useRef(null);

  useEffect(() => { end.current?.scrollIntoView({ block: "nearest" }); }, [log, busy, open]);

  const ask = async (question) => {
    if (!question.trim() || busy) return;
    setText("");
    setBusy(true);
    setLog((l) => [...l, { from: "you", text: question }]);
    let reply;
    try {
      const res = await fetch("/api/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ question }) });
      if (!res.ok) throw new Error();
      reply = await res.json();
    } catch {
      reply = { answer: "I could not reach the server. Please try again.", source: "" };
    }
    setBusy(false);
    setLog((l) => [...l, { from: "drip", text: reply.answer, source: reply.source }]);
    voice.say(reply.answer);
  };

  return (
    <div className="chatbot">
      {open && (
        <section className="chatbox" aria-label="Chat with Drip" onKeyDown={(e) => e.key === "Escape" && setOpen(false)}>
          <header>
            <b>Ask Drip</b>
            <button className="bare" onClick={voice.toggle} aria-label={voice.muted ? "Turn voice on" : "Turn voice off"}><Icon name={voice.muted ? "mute" : "sound"} /></button>
            <button className="bare" onClick={() => setOpen(false)} aria-label="Close chat"><Icon name="cross" /></button>
          </header>
          <div className="talk" aria-live="polite">
            <p className="msg them">{greeting}</p>
            {log.map((m, i) => <p key={i} className={`msg ${m.from === "you" ? "you" : "them"}`}>{m.text}{m.source && <small>{m.source}</small>}</p>)}
            {busy && <p className="msg them dots">Drip is thinking…</p>}
            <span ref={end} />
          </div>
          <div className="chips">
            {actions.map(([label, run]) => <button key={label} className="chip go" onClick={() => run(voice.say)}>{label}</button>)}
            {IDEAS.map((q) => <button key={q} className="chip" onClick={() => ask(q)}>{q}</button>)}
          </div>
          <form onSubmit={(e) => { e.preventDefault(); ask(text); }}>
            <input aria-label="Your question" value={text} maxLength={300} onChange={(e) => setText(e.target.value)} placeholder="Ask about Dystil…" autoFocus />
            <button type="submit" aria-label="Send" disabled={busy}><Icon name="right" /></button>
          </form>
        </section>
      )}
      {!open && seen !== greeting && (
        <div className="tipbox">
          <button className="x bare" aria-label="Close tip" onClick={() => setSeen(greeting)}><Icon name="cross" size="0.9em" /></button>
          <button className="bare tiptext" onClick={() => setOpen(true)}>{greeting}</button>
        </div>
      )}
      <button className="poke" aria-expanded={open} aria-label="Chat with Drip" onClick={() => setOpen(!open)}><Mascot talking={voice.talking} /></button>
    </div>
  );
}
