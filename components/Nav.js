"use client";
import Link from "next/link";
import Icon from "./Icon";
import { usePathname } from "next/navigation";
import { useState } from "react";

const LINKS = [["/play", "Play"], ["/demo", "Demo"], ["/docs", "Docs"], ["/#faq", "FAQ"]];

export default function Nav({ voice }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header className="nav" onKeyDown={(e) => e.key === "Escape" && setOpen(false)}>
      <Link href="/" className="brand">Dystil Quest</Link>
      <button className="burger" aria-label="Menu" aria-expanded={open} aria-controls="main-menu" onClick={() => setOpen((o) => !o)}>
        {open ? <Icon name="cross" size={22} /> : <span />}
      </button>
      <nav id="main-menu" aria-label="Main" className={open ? "open" : ""} onClick={(e) => e.target.closest("a") && setOpen(false)}>
        {LINKS.map(([href, name]) => (
          <Link key={href} href={href} aria-current={path === href ? "page" : undefined}>{name}</Link>
        ))}
        {voice && <button className="ghost" onClick={voice.toggle}><Icon name={voice.muted ? "mute" : "sound"} /> {voice.muted ? "Voice off" : "Voice on"}</button>}
      </nav>
    </header>
  );
}
