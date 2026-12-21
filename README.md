# Dystil Quest

An interactive guide to [Dystil](https://github.com/Second-Order-Systems/Dystil), the
desktop app that finds repeated work and helps you build a fix for it.

**Live site:** https://dystil-quest.vercel.app

## What's inside

| Page | What you get |
|---|---|
| [Home](https://dystil-quest.vercel.app) | The product in one minute, clickable characters, how the parts fit together, a privacy quiz |
| [Play](https://dystil-quest.vercel.app/play) | A four-level game with separate stories for individuals and companies, plus an idea builder |
| [Demo](https://dystil-quest.vercel.app/demo) | A short animated intro video |
| [Docs](https://dystil-quest.vercel.app/docs) | Plain-language documentation with search and a glossary |
| [Skills](https://dystil-quest.vercel.app/docs#skill) | The Claude Code skills for developers |

A guide character answers common questions from a checked list of answers.

## For Dystil developers

One command downloads Dystil, adds the `add-redaction-rule` skill and checks your tools:

```bash
git clone https://github.com/ayushsingh82/Dystil-Quest.git && sh Dystil-Quest/starter-kit/setup.sh
```

The skill adds a new secret format to both of Dystil's redaction rule lists, with
tests. Its steps were tested on copies of those two files, not on the full app.
See [`starter-kit/`](starter-kit/README.md).

## Run the site

Needs Node.js 20.9 or later.

```bash
npm install
npm run dev -- -p 3001
```

Then open http://localhost:3001.

If [Ollama](https://ollama.com) is running on the same machine, the chat also
answers questions outside the checked list and labels those answers as possibly wrong.

## Rebuild the intro video

macOS only. Needs Node.js 22 or later, Google Chrome and `ffmpeg`.

```bash
node video/render.mjs
```

Set `MUSIC=/path/to/track.wav` to add background music.

## Project layout

| Folder | Contents |
|---|---|
| `app/` | Pages and the chat API |
| `components/` | Game, characters, scenery and other interface parts |
| `video/` | Video scenes and renderer |
| `public/` | Rendered video and poster |
| `starter-kit/` | Setup script, tool check and skill |

Built with Next.js and React. Character rendering uses
[open-bot-avatar](https://www.npmjs.com/package/open-bot-avatar) (MIT).

## Good to know

- Game results are samples. Nothing is built or sent.
- The company website box shows a thank-you message only. It does not send or store the address.
- This is an independent project and is not affiliated with Second Order Systems.
