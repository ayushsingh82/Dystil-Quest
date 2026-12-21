"use client";
import { useState } from "react";
import Icon from "./Icon";

export default function LeadBox({ say }) {
  const [url, setUrl] = useState("");
  const [state, setState] = useState({ busy: false, done: false, error: "" });

  const send = async (e) => {
    e.preventDefault();
    setState({ busy: true, done: false, error: "" });
    try {
      const res = await fetch("/api/lead", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ url }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setState({ busy: false, done: true, error: "" });
      say("Thank you! We will reach out soon.");
    } catch (err) {
      setState({ busy: false, done: false, error: err.message || "Something went wrong. Please try again." });
    }
  };

  if (state.done) {
    return <div className="panel lead-box done" role="status"><Icon name="check" size={40} /><h2>We&apos;ll reach out soon</h2><p>Thanks. We saved your company website.</p></div>;
  }
  return (
    <form className="panel lead-box" onSubmit={send} noValidate>
      <h2><Icon name="building" /> Want this for your team?</h2>
      <label htmlFor="company">Paste your company website</label>
      <div>
        <input id="company" type="url" inputMode="url" autoComplete="url" maxLength={200} value={url} onChange={(e) => setUrl(e.target.value)} placeholder="yourcompany.com" />
        <button type="submit" disabled={state.busy || !url.trim()}>{state.busy ? "Sending…" : "Send"} <Icon name="right" /></button>
      </div>
      {state.error && <p role="alert">{state.error}</p>}
    </form>
  );
}
