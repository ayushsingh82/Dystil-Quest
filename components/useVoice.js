"use client";
import { useCallback, useEffect, useState } from "react";

// Browser speech: free, no API key. Silent until the visitor clicks something.
// Voices differ per computer, so take the most natural one that is installed.
const PREFERRED = [/premium|enhanced|natural/i, /^Samantha/, /Google UK English Female/, /Google US English/, /^Karen/, /^Daniel/];

function bestVoice(synth) {
  const english = synth.getVoices().filter((v) => v.lang.startsWith("en"));
  for (const pattern of PREFERRED) {
    const found = english.find((v) => pattern.test(v.name));
    if (found) return found;
  }
  return english.find((v) => v.default) || english[0];
}

export default function useVoice() {
  const [muted, setMuted] = useState(false);
  const [talking, setTalking] = useState(false);

  const say = useCallback(
    (text) => {
      const synth = window.speechSynthesis;
      if (!synth) return;
      synth.cancel();
      setTalking(false);
      if (muted) return;
      const line = new SpeechSynthesisUtterance(text);
      const chosen = bestVoice(synth);
      if (chosen) line.voice = chosen;
      line.pitch = 1.15;
      line.rate = 1;
      line.onstart = () => setTalking(true);
      line.onend = line.onerror = () => setTalking(false);
      synth.speak(line);
    },
    [muted]
  );

  const toggle = () => {
    window.speechSynthesis?.cancel();
    setTalking(false);
    setMuted((m) => !m);
  };

  useEffect(() => {
    window.speechSynthesis?.getVoices(); // starts loading the voice list early
    return () => window.speechSynthesis?.cancel();
  }, []);

  return { say, toggle, muted, talking };
}
