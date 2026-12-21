"use client";
import { useState } from "react";
import Icon from "./Icon";

export default function LeadBox({ say }) {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const valid = /^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(email.trim());

  // Nothing is sent or stored: this only shows the thank-you message.
  const send = (e) => {
    e.preventDefault();
    if (!valid) return;
    setDone(true);
    say("Thank you! We will reach out soon.");
  };

  if (done) {
    return <div className="panel lead-box done" role="status"><Icon name="check" size={40} /><h2>We&apos;ll reach out soon</h2><p>Thanks for your interest.</p></div>;
  }
  return (
    <form className="panel lead-box" onSubmit={send} noValidate>
      <h2><Icon name="building" /> Want this for your team?</h2>
      <label htmlFor="company">Your work email</label>
      <div>
        <input id="company" type="email" autoComplete="email" maxLength={200} value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@yourcompany.com" />
        <button type="submit" disabled={!valid}>Contact me <Icon name="right" /></button>
      </div>
    </form>
  );
}
