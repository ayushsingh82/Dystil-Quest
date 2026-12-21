# Dystil starter kit

An unofficial guide for developers who want to run Dystil and make a first change.
If this kit and the code disagree, the code is right.

## Start here

One command gets Dystil, adds the skill and checks your tools:

```bash
git clone https://github.com/ayushsingh82/Dystil-Quest.git && sh Dystil-Quest/starter-kit/setup.sh
```

## 1. Check your tools

```bash
sh check.sh
```

You also need the [Tauri v2 system dependencies](https://v2.tauri.app/start/prerequisites/).
Ollama is optional, for running a model on your own computer.

## 2. Run the app

```bash
git clone https://github.com/Second-Order-Systems/Dystil.git
cd Dystil/apps/dystil
bun install
bunx tauri dev
```

The first run downloads and compiles things, so give it time. The app asks for
accessibility permission; it reads your screen text only after you allow it.

## 3. Find your way

| You want to change | Look in |
|---|---|
| Screens and buttons | `apps/dystil/app`, `apps/dystil/components` |
| What gets captured | `crates/dystil-capture` |
| What gets hidden | `crates/dystil-redact` |
| What gets stored | `crates/dystil-storage` |
| How repeated work is found | `crates/dystil-insights` |
| Model providers | `crates/dystil-ai` |
| Tools for other AI apps | `crates/dystil-mcp` |

Read `AGENTS.md`, then `agent_docs/README.md`. `public_docs/` is marketing, so do
not build from it.

## 4. Good first changes

1. Add a redaction rule for a new secret format (there is a skill for this below).
2. Check one `unreviewed` document in `agent_docs/` against the code.
3. Compare the feature table in `README.md` with the app and report differences.

## 5. Before a pull request

```bash
cd apps/dystil
bun run test
bun run typecheck
bun run bindings:check
cd ../..
cargo fmt
cargo clippy -p dystil-<crate> --all-targets -- -W clippy::all
cargo test -p dystil-<crate>
git commit -s -m "your message"   # -s signs off; the project requires it
```

## Skill: add a redaction rule

For Claude Code. Tell it which secret format to hide, and it adds the rule to both
rule lists, with tests. `setup.sh` installs it for you.
