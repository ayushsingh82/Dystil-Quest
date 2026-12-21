// Facts Drip is allowed to use. Keywords pick a built-in answer when no local model is running.
export const ANSWERS = [
  [["skill", "redaction rule", "add a redaction"], "There are two skills: skill-creator, which Dystil includes to build skills, and add-redaction-rule from this guide, for developers. Open Docs, then Skills."],
  [["what is", "what does dystil", "who are you"], "Dystil is a desktop app that finds work you repeat and helps you build something to do it."],
  [["how does", "loop", "steps"], "Three steps: Worth fixing shows repeated work, Ask for fix lets you clarify, and Ready to use keeps the result."],
  [["private", "privacy", "data", "leave", "send", "safe"], "In the open source app captured work stays on your computer. Anonymous usage counts are on by default and can be turned off. A cloud model receives your prompt and some context."],
  [["screenshot", "record", "screen"], "It reads text through accessibility features. Screenshots happen only if you turn them on."],
  [["password", "secret", "redact", "hide"], "Rules blank out emails, keys and passwords before saving, then a local model checks again. It can still miss things."],
  [["team", "company", "enterprise"], "The Teams edition finds work that repeats across people. To do that it processes raw capture on Dystil's servers, with an administrator's approval."],
  [["run", "install", "start", "setup"], "Install Rust, Bun and the Tauri requirements. Then in Dystil/apps/dystil run: bun install, then bunx tauri dev."],
  [["build", "contribute", "code", "change", "crate"], "Pick one folder. Redaction is crates/dystil-redact, findings are crates/dystil-insights, screens are apps/dystil."],
  [["model", "ollama", "api", "key", "claude", "openai"], "You choose the model. Ollama runs on your computer with no key. Anthropic, OpenAI and compatible endpoints are also supported."],
  [["free", "license", "open source", "price"], "The desktop app and crates are open source under Apache 2.0."],
  [["mcp", "agent", "codex"], "Dystil has an MCP server, so agents such as Claude Code or Codex can search a limited, cleaned view of your work."],
];

// Returns a checked answer, or null when no fact matches.
export function builtIn(question) {
  const q = question.toLowerCase();
  let best = null;
  let top = 0;
  for (const [words, answer] of ANSWERS) {
    const hits = words.filter((w) => new RegExp(`\\b${w}`).test(q)).length;
    if (hits > top) [best, top] = [answer, hits];
  }
  return best;
}
