"use client";
import { useState } from "react";

export default function Code({ text }) {
  const [copied, setCopied] = useState({ text: "", label: "Copy" });
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied({ text, label: "Copied" });
    } catch {
      setCopied({ text, label: "Select and copy" });
    }
  };
  return (
    <div className="code">
      <button onClick={copy}>{copied.text === text ? copied.label : "Copy"}</button>
      <pre>{text}</pre>
    </div>
  );
}
