"use client";
import { useEffect, useRef } from "react";
import { mountAvatar } from "open-bot-avatar/dom";
import { fluffy } from "open-bot-avatar/materials/fluffy";
import { CHARACTERS } from "./characters";

// Our character, animated by open-bot-avatar (MIT): it blinks and watches the pointer.
export default function Friend({ name, color, happy, talking, furry }) {
  const host = useRef(null);
  const avatar = useRef(null);

  useEffect(() => {
    avatar.current = mountAvatar(host.current, { definition: CHARACTERS[name], color, followPointer: true, material: furry ? fluffy : "flat" });
    return () => avatar.current.destroy();
  }, [name, color, furry]);

  useEffect(() => {
    avatar.current?.update({ mood: happy || talking ? "happy" : "neutral" });
  }, [happy, talking]);

  return <div ref={host} className="friend" />;
}
