"use client";
import { useState } from "react";
import Icon from "./Icon";

export default function LeadBox({ say }) {
  const [url, setUrl] = useState("");
  const [done, setDone] = useState(false);

  // Nothing is sent or stored: this only shows the thank-you message.
  const send = (e) => {
    e.preventDefault();
    if (!url.trim()) return;
    setDone(true);
    say("Thank you! We will reach out soon.");
  };

  if (done) {
    return <div className="panel lead-box done" role="status"><Icon name="check" size={40} /><h2>We&apos;ll reach out soon</h2><p>Thanks for your interest.</p></div>;
  }
  return (
    <form className="panel lead-box" onSubmit={send} noValidate>
      <h2><Icon name="building" /> Want this for your team?</h2>
      <label htmlFor="company">Paste your company website</label>
      <div>
        <input id="company" type="url" inputMode="url" autoComplete="url" maxLength={200} value={url} onChange={(e) => setUrl(e.target.value)} placeholder="yourcompany.com" />
        <button type="submit" disabled={!url.trim()}>Send <Icon name="right" /></button>
      </div>
    </form>
  );
}
