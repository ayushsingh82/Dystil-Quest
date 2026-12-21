import Link from "next/link";
import Architecture from "../../components/Architecture";
import Code from "../../components/Code";
import PrivacyCheck from "../../components/PrivacyCheck";
import Icon from "../../components/Icon";
import Quiz from "../../components/Quiz";
import Spin from "../../components/Spin";

const Tiles = ({ items }) => (
  <div className="tiles">
    {items.map(([icon, title, text]) => (
      <div className="tile" key={title}><Icon name={icon} size={34} /><b>{title}</b><span>{text}</span></div>
    ))}
  </div>
);

const Note = ({ children }) => <div className="callout"><Icon name="bulb" size={26} /><div>{children}</div></div>;

const Table = ({ head, rows }) => (
  <div className="scroll">
    <table>
      <thead><tr>{head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
      <tbody>{rows.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i}>{c}</td>)}</tr>)}</tbody>
    </table>
  </div>
);

const Chat = ({ lines }) => (
  <div className="chat">
    {lines.map(([who, text]) => <p key={text} className={who === "You" ? "you" : "them"}><small>{who}</small>{text}</p>)}
  </div>
);

export const GROUPS = [
  ["Get started", [
    { id: "hello", icon: "wave", title: "Introduction", lead: "A desktop app that finds the work you repeat and helps you hand it over.",
      tip: "Hi, I'm Drip. Start here, then press Next at the bottom of each page.",
      body: <>
        <p>You know that task you have done a hundred times? The same email, the same report, the same copy and paste. Dystil notices it, shows you what it saw, and helps you build something to do it.</p>
        <Tiles items={[["search", "Worth fixing", "Here is what you keep doing."], ["chat", "Ask for fix", "Tell me what you really meant."], ["gift", "Ready to use", "A prompt, runbook or automation."]]} />
        <h2>Try it right here</h2>
        <Spin />
        <h2>Pick your way in</h2>
        <div className="tiles">
          <a className="tile" href="#loop"><Icon name="person" size={34} /><b>I want to understand it</b><span>See the whole loop with one story.</span></a>
          <a className="tile" href="#quickstart"><Icon name="rocket" size={34} /><b>I want to run it</b><span>Install it on your computer.</span></a>
          <a className="tile" href="#build"><Icon name="puzzle" size={34} /><b>I want to build on it</b><span>Find the right folder to change.</span></a>
          <a className="tile" href="#teams"><Icon name="building" size={34} /><b>I am asking for a team</b><span>Know what differs first.</span></a>
        </div>
      </> },
    { id: "loop", icon: "loop", title: "The loop", lead: "Three steps: it finds, you clarify, you keep.",
      tip: "This Monday is made up, but the three steps are how Dystil is designed.",
      body: <>
        <h2>A made-up Monday</h2>
        <Chat lines={[["Dystil", "You wrote nearly the same invoice email four times this morning. Worth fixing?"], ["You", "Show me what you saw."], ["Dystil", "Acme, Bolt, Cubit and Delta. Is writing the email slow, or collecting the amounts?"], ["You", "Collecting the amounts."], ["Dystil", "Here is a checklist for gathering them. Keep it if it helps."]]} />
        <h2>Five kinds of work it looks for</h2>
        <Table head={["Kind", "Example"]} rows={[["The same work, over and over", "Copying details between two tools"], ["Work on a schedule", "The Monday report"], ["Work where you make the call", "Preparing before you approve something"], ["Work that could be better", "A reply written in a hurry"], ["What you would do with more time", "Reading up before a call"]]} />
        <h2>What you can keep today</h2>
        <p>Prompts, runbooks, automations that run through Claude Code or Codex, and pointers to tools you already own. Agents, more skills work, n8n workflows and a browser extension are still being built.</p>
      </> },
    { id: "try", icon: "play", title: "Try it live", lead: "Pick some work, answer one question, keep the result.", tip: "Choose anything on the left. You cannot break it.",
      body: <><Spin /><p>This panel uses sample data and is a teaching model, not the real app.</p></> },
    { id: "quickstart", icon: "rocket", title: "Quickstart", lead: "Three things to install and four lines to type.",
      tip: "If the app sees nothing, check the accessibility permission first.",
      body: <>
        <h2>1. Install the tools</h2>
        <Tiles items={[["gear", "Rust", "From rustup.rs. The repo pins the version."], ["sparkle", "Bun", "From bun.sh. It is the package manager here."], ["puzzle", "Tauri requirements", "See v2.tauri.app, under prerequisites."]]} />
        <h2>2. Run the app</h2>
        <Code text={`git clone https://github.com/Second-Order-Systems/Dystil.git\ncd Dystil/apps/dystil\nbun install\nbunx tauri dev`} />
        <h2>3. Give it permission</h2>
        <p>On first launch Dystil asks for accessibility permission. It needs that to read text on screen. If the permission goes stale after an update, a recovery screen walks you through it.</p>
        <h2>4. Connect a model</h2>
        <p>Choose Ollama to stay on your computer, or add a cloud provider in settings.</p>
        <Note>Do not use <code>cargo run</code>. It starts the backend without the screen.</Note>
      </> },
  ]],
  ["How it works", [
    { id: "capture", icon: "eye", title: "Capture", lead: "It reads text around moments of activity. It does not run a nonstop recording.",
      tip: "Reading text is what a screen reader does. Pictures are a separate, optional thing.",
      body: <>
        <p>Dystil reads the operating system&apos;s accessibility data: the AX tree on macOS and UI Automation on Windows. That includes visible text, window and app names, and interface events.</p>
        <Tiles items={[["mouse", "Activity triggers it", "Clicks, typing and switching apps."], ["eye", "Text first", "Screenshots are off by default in the open source app."], ["gear", "Then tidied", "A background worker groups it into short visits."]]} />
        <Note>The work index records what happened. It does not guess your intent. Guessing is left to the part that finds repeated work.</Note>
      </> },
    { id: "redaction", icon: "hide", title: "Hiding secrets", lead: "Two passes: fast rules before saving, then a local model.",
      tip: "Try level two of the game. It shows exactly this.",
      body: <>
        <Table head={["", "Pass 1: rules", "Pass 2: model"]} rows={[["When", "Before anything is written", "Afterwards, in the background"], ["Good at", "Fixed shapes: emails, keys, cards", "Context: names and places"], ["Where", "Your computer", "Your computer"]]} />
        <h2>Example</h2>
        <Code text={`before  Email priya@acme.com about ₹48,000, password: mango42\nrules   Email [EMAIL] about ₹48,000, password: [PASSWORD]`} />
        <p>Notice the amount stays. The rules look for particular shapes, and an ordinary amount is not one of them.</p>
        <Note>No redaction is perfect. Pictures are never inspected by the redaction code.</Note>
      </> },
    { id: "storage", icon: "save", title: "Storage and search", lead: "One SQLite database on your computer.",
      tip: "Search matches words. It does not understand meaning yet.",
      body: <>
        <Table head={["What", "Table"]} rows={[["Captured screens and events", <code key="c">frames, elements, ui_events</code>], ["Search index", <code key="s">activity_search_fts</code>], ["Model redaction progress", <code key="r">dystil_text_redaction_state</code>], ["Your AI provider settings", <code key="a">ai_presets</code>], ["Local chats", <code key="l">local_chat_sessions</code>]]} />
        <h2>Search</h2>
        <p>Search is keyword based, using SQLite full-text search (FTS5). Semantic search is planned, not built.</p>
        <h2>Deleting</h2>
        <p>You can delete by time range, app or site, or reset everything. What Dystil derived from that history is removed too.</p>
      </> },
    { id: "ai", icon: "robot", title: "AI providers", lead: "No model is bundled. You choose one.",
      tip: "Ollama keeps inference on your computer.",
      body: <>
        <Table head={["Provider", "Where it runs", "API key"]} rows={[["Ollama", "Your computer", "Not needed"], ["Anthropic", "Cloud", "Needed"], ["OpenAI", "Cloud", "Needed"], ["Custom", "Any OpenAI-compatible address", "Depends"]]} />
        <p>With Ollama, Dystil lists the models you have already downloaded. It expects Ollama at <code>http://localhost:11434</code> and does not start it for you.</p>
        <Note>With a cloud provider, your prompt and a limited amount of cleaned context leave your computer.</Note>
      </> },
    { id: "mcp", icon: "plug", title: "Use it from other agents", lead: "Claude Code, Codex and other MCP clients can ask about your work.",
      tip: "MCP is a shared plug between AI tools and data.",
      body: <>
        <p>Dystil ships a small MCP server. Agents get a limited, cleaned view, never the raw database.</p>
        <Table head={["Tool", "What it does"]} rows={[["dystil_search_activity", "Search your captured work"], ["dystil_get_activity_overview", "Summarise a period"], ["dystil_get_activity_range", "List activity between two times"], ["dystil_get_activity_context", "Show what surrounds a result"], ["dystil_get_source", "Open the source of a piece of evidence"]]} />
        <Note>If the connected agent uses a cloud model, what these tools return can reach that provider.</Note>
      </> },
  ]],
  ["Trust", [
    { id: "privacy", icon: "lock", title: "Privacy", lead: "A straight answer: the good parts and the catches.",
      tip: "Read both columns before you decide.",
      body: <>
        <div className="pair">
          <div className="good"><h3><Icon name="thumb" /> The good part</h3><ul><li>In the open source app, captured work stays on your computer.</li><li>Rules clean text before it is saved.</li><li>You can delete it at any time.</li></ul></div>
          <div className="care"><h3><Icon name="eye" /> The catches</h3><ul><li>Redaction can miss things.</li><li>A cloud model receives your prompt and some context.</li><li>Anonymous usage counts are on by default.</li></ul></div>
        </div>
        <h2>Guess: stays or leaves?</h2>
        <PrivacyCheck />
        <h2>What the counts contain</h2>
        <p>Numbers, timings, fixed error categories, app version, platform and a random install ID. Not your text, window titles, addresses, file paths or prompts.</p>
        <p>Turn them off in Settings, or set <code>DYSTIL_TELEMETRY=0</code>.</p>
      </> },
    { id: "teams", icon: "building", title: "For teams", lead: "Teams works differently. Check this before using it at work.",
      tip: "Tell your colleagues what will be collected. It is their work too.",
      body: <>
        <Table head={["", "Open source", "Teams"]} rows={[["For", "One person", "A company"], ["Work is processed", "On your machine", "On Dystil's servers, per the README"], ["Usage counts", "You can turn them off", "Managed by the organisation"], ["Server code", "Not needed", "Not public"]]} />
        <h2>Questions to ask first</h2>
        <ul><li>Exactly what leaves each computer?</li><li>Is it cleaned before it leaves?</li><li>Who can see it, and for how long?</li><li>Can a person delete their own data?</li></ul>
        <Note>This guide cannot answer these, because the server side is not public.</Note>
      </> },
  ]],
  ["Build", [
    { id: "layout", icon: "code", title: "Project layout", lead: "A Next.js screen, a Rust backend and a set of small Rust crates.",
      tip: "Each crate has one job. That makes the code easier to learn.",
      body: <>
        <h2>Meet the parts</h2>
        <Architecture />
        <h2>Folders</h2>
        <Code text={`apps/dystil/        screens (Next.js) and desktop shell (Tauri)\ncrates/             Rust libraries, one job each\nagent_docs/         engineering notes, checked against code\npublic_docs/        marketing, not a specification`} />
        <Table head={["Crate", "Job"]} rows={[["dystil-capture", "Reads text and events"], ["dystil-redact", "Hides sensitive text"], ["dystil-storage", "Owns the database"], ["dystil-work-index", "Groups activity into visits"], ["dystil-retrieval", "Safe search for agents"], ["dystil-insights", "Finds work worth fixing"], ["dystil-ai", "Talks to AI providers"], ["dystil-automation", "Saves and runs automations"], ["dystil-mcp", "The MCP server"], ["dystil-telemetry", "Anonymous counts"]]} />
      </> },
    { id: "build", icon: "puzzle", title: "Your first change", lead: "Do not read everything. Pick a goal and open one folder.",
      tip: "Start tiny. A clearer message or a new test is a great first change.",
      body: <>
        <Tiles items={[["hide", "Hide a new secret", "crates/dystil-redact"], ["bulb", "Better findings", "crates/dystil-insights"], ["robot", "AI providers", "crates/dystil-ai"], ["loop", "Automations", "crates/dystil-automation"], ["plug", "Agent access", "crates/dystil-retrieval"], ["palette", "Screens and buttons", "apps/dystil"]]} />
        <h2>Check your work</h2>
        <Code text={`# in apps/dystil\nbun run test\nbun run typecheck\n\n# in the main folder (example: redaction)\ncargo fmt\ncargo test -p dystil-redact`} />
        <h2>Watch out for</h2>
        <ul><li>Changed a command the screen calls? Run <code>bun run bindings:generate</code>.</li><li>Sending more data off the device needs an explicit opt-in and a note in the privacy document.</li><li>Read <code>CONTRIBUTING.md</code> before you open a pull request.</li></ul>
      </> },
    { id: "skill", icon: "bulb", title: "Skills", lead: "Two skills: one that comes with Dystil, and one we wrote for developers.",
      tip: "A skill is a set of saved instructions that Claude can follow again.",
      body: <>
        <Table head={["Skill", "Who made it", "Who uses it"]} rows={[["skill-creator", "Anthropic. Dystil includes it unchanged.", "The Dystil app, to build skills"], ["add-redaction-rule", "This site's starter kit", "Developers working on Dystil"]]} />

        <h2>skill-creator (inside Dystil)</h2>
        <p>Instructions for writing, testing and improving a skill. Dystil uses it when the app builds a skill from work you repeat.</p>
        <ul><li>It is in <code>crates/dystil-insights/resources/skill-creator</code>.</li><li>It comes from Anthropic&apos;s public skills repository, under the Apache 2.0 licence.</li><li>Dystil uses it while building. It is not installed as a skill in your Claude Code.</li><li>We did not write it or copy it into our repository. You get it when you download Dystil.</li></ul>

        <h2>add-redaction-rule (ours)</h2>
        <p>Hides a new kind of secret, such as an API key format. It is not part of Dystil itself.</p>
        <ul><li>Asks for the format of the secret.</li><li>Adds tests and sees the new one fail.</li><li>Adds the rule to both rule lists: <code>dystil-redact</code> and <code>dystil-capture</code>.</li><li>Reports what passed and what was not checked.</li></ul>
        <h3>Install it</h3>
        <p>One command downloads Dystil, adds the skill and checks your tools.</p>
        <Code text="git clone https://github.com/ayushsingh82/Dystil-Quest.git && sh Dystil-Quest/starter-kit/setup.sh" />
        <h3>Use it</h3>
        <p>Open Claude Code inside the <code>Dystil</code> folder and type:</p>
        <Code text="/add-redaction-rule hide keys starting with dyst_demo_ followed by 32 letters or numbers" />
        <Note>The steps were tested on copies of the two rule files with a made-up key. They have not been tested on the full app. Rules only catch formats they know.</Note>
      </> },
  ]],
  ["Help", [
    { id: "faq", icon: "chat", title: "Questions", lead: "The things people ask first.", tip: "Still stuck? Check the repository's own notes.",
      body: [
        ["Is it recording my screen?", "The open source app reads text, not pictures. Screenshots happen only if you turn them on."],
        ["Do I need an API key?", "Not with Ollama. Yes for a cloud provider."],
        ["Does it act without asking?", "You choose what to keep and what to run."],
        ["Is it free?", "The desktop app and crates are open source under Apache 2.0."],
        ["Can I ship my own copy?", "You can build on the code, but the Dystil name and logo are trademarks."],
      ].map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>) },
    { id: "words", icon: "calendar", title: "Glossary", lead: "Plain meanings for the words you will meet.", tip: "Come back here whenever a word feels strange.",
      body: <Table head={["Word", "Meaning"]} rows={[["Evidence", "The observed moments behind a finding"], ["Runbook", "A clear list of steps you follow"], ["Redaction", "Hiding sensitive text"], ["MCP", "Model Context Protocol, a way for AI tools to ask for data"], ["Crate", "A Rust library"], ["Tauri", "The kit that turns web screens into a desktop app"]]} /> },
    { id: "quiz", icon: "trophy", title: "Test yourself", lead: "Four quick questions.", tip: "No pressure. You can change your answers.",
      body: <><Quiz /><p><Link className="btn" href="/play">Play the game <Icon name="play" /></Link></p></> },
  ]],
];

export const PAGES = GROUPS.flatMap(([group, pages]) => pages.map((p) => ({ ...p, group })));
