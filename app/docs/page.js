"use client";
import { useEffect, useState } from "react";
import Chat from "../../components/Chat";
import Icon from "../../components/Icon";
import Nav from "../../components/Nav";
import useVoice from "../../components/useVoice";
import { GROUPS, PAGES } from "./content";

export default function Docs() {
  const voice = useVoice();
  const [id, setId] = useState(PAGES[0].id);
  const [query, setQuery] = useState("");
  const [menu, setMenu] = useState(false);

  // The address bar's #page decides what is shown, so links and Back work.
  useEffect(() => {
    const read = () => {
      const next = window.location.hash.slice(1);
      setId(PAGES.some((p) => p.id === next) ? next : PAGES[0].id);
      setMenu(false);
      window.scrollTo({ top: 0, behavior: "instant" });
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);

  const at = PAGES.findIndex((p) => p.id === id);
  const page = PAGES[at];
  const prev = PAGES[at - 1];
  const next = PAGES[at + 1];
  const match = (p) => `${p.title} ${p.lead}`.toLowerCase().includes(query.trim().toLowerCase());
  const found = PAGES.filter(match);

  return (
    <>
      <Nav voice={voice} />
      <div className="docs">
        <aside className={menu ? "open" : ""}>
          <button className="menu" aria-expanded={menu} onClick={() => setMenu(!menu)}><Icon name={page.icon} /> {page.title} <Icon name="down" /></button>
          <div className="side-body">
            <input type="search" aria-label="Search the docs" placeholder="Search pages…" value={query} onChange={(e) => setQuery(e.target.value)} />
            {GROUPS.map(([group, pages]) => {
              const shown = pages.filter(match);
              return shown.length > 0 && (
                <div key={group}>
                  <p>{group}</p>
                  {shown.map((p) => (
                    <a key={p.id} href={`#${p.id}`} aria-current={p.id === id ? "page" : undefined} onClick={() => setMenu(false)}><span className={`ico c${PAGES.findIndex((x) => x.id === p.id) % 6}`}><Icon name={p.icon} size={22} /></span>{p.title}</a>
                  ))}
                </div>
              );
            })}
            {!found.length && <p>No page matches.</p>}
          </div>
        </aside>

        <article key={id}>
          <div className="crumb">{page.group} / {page.title}</div>
          <h1>{page.title}</h1>
          <p className="lead">{page.lead}</p>
          <button className="listen" disabled={voice.muted} onClick={() => voice.say(`${page.title}. ${page.lead} ${page.tip}`)}><Icon name="sound" /> Listen</button>
          <div className="content">{page.body}</div>
          <div className="pager">
            {prev ? <a href={`#${prev.id}`}><small><Icon name="left" /> Previous</small>{prev.title}</a> : <span />}
            {next && <a className="fwd" href={`#${next.id}`}><small>Next <Icon name="right" /></small>{next.title}</a>}
          </div>
        </article>
      </div>
      <Chat
        greeting={page.tip}
        actions={[
          ["Read this page", (say) => say(`${page.title}. ${page.lead}`)],
          ...(next ? [[`Next: ${next.title}`, () => { window.location.hash = next.id; }]] : []),
        ]}
      />
    </>
  );
}
