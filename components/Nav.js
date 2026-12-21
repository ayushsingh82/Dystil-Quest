"use client";
import Link from "next/link";
import Icon from "./Icon";
import { usePathname } from "next/navigation";

const LINKS = [["/play", "Play"], ["/demo", "Demo"], ["/docs", "Docs"], ["/#faq", "FAQ"]];

export default function Nav({ voice }) {
  const path = usePathname();
  return (
    <header className="nav">
      <Link href="/" className="brand">Dystil Quest</Link>
      <nav aria-label="Main">
        {LINKS.map(([href, name]) => (
          <Link key={href} href={href} aria-current={path === href ? "page" : undefined}>{name}</Link>
        ))}
        {voice && <button className="ghost" onClick={voice.toggle}><Icon name={voice.muted ? "mute" : "sound"} /> {voice.muted ? "Voice off" : "Voice on"}</button>}
      </nav>
    </header>
  );
}
