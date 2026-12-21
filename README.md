# Dystil Quest

An interactive guide to [Dystil](https://github.com/Second-Order-Systems/Dystil), a
local-first desktop app that finds the work you repeat and helps you build a fix for it.

Reading a repository is slow. This project lets you play through the product, watch
it, read it in plain language, and set up a developer environment with one command.

**Live site:** https://dystil-quest.vercel.app

## Contents

- [Features](#features)
- [For Dystil developers](#for-dystil-developers)
- [Getting started](#getting-started)
- [Intro video](#intro-video)
- [Project structure](#project-structure)
- [Privacy and limitations](#privacy-and-limitations)

## Features

| Page | What it offers |
|---|---|
| [Home](https://dystil-quest.vercel.app) | The product in one minute, characters that each share a fact, the seven main parts, a privacy quiz |
| [Play](https://dystil-quest.vercel.app/play) | A four-level game with separate stories for individuals and companies, and an idea builder |
| [Demo](https://dystil-quest.vercel.app/demo) | A short animated introduction |
| [Docs](https://dystil-quest.vercel.app/docs) | Plain-language documentation with search, a glossary and a quiz |
| [Skills](https://dystil-quest.vercel.app/docs#skill) | The Claude Code skills and how to use them |

A guide character answers common questions from a reviewed list of answers. The site
works on desktop and mobile, with optional voice.

## For Dystil developers

One command downloads Dystil, adds the skill and checks your tools:

```bash
git clone https://github.com/ayushsingh82/Dystil-Quest.git && sh Dystil-Quest/starter-kit/setup.sh
```

Then open Claude Code inside the `Dystil` folder:

```
/add-redaction-rule hide keys starting with dyst_demo_ followed by 32 letters or numbers
```

`add-redaction-rule` adds a new secret format to both of Dystil's redaction rule
lists, with tests for the new rule and for text that must stay unchanged. Its steps
were tested on copies of those two files with a made-up key, not on the full app.

Setup details and first-contribution ideas are in the
[starter kit guide](starter-kit/README.md).

## Getting started

Requires Node.js 20.9 or later.

```bash
git clone https://github.com/ayushsingh82/Dystil-Quest.git
cd Dystil-Quest
npm install
npm run dev -- -p 3001
```

Open http://localhost:3001. For a production build, run `npm run build` and then
`npm start -- -p 3001`.

No environment variables or API keys are needed. If [Ollama](https://ollama.com) is
running on the same machine, the guide also answers questions outside its reviewed
list and labels those answers as possibly wrong.

## Intro video

The video is generated from code: scenes in HTML, rendered frame by frame.

```bash
node video/render.mjs
```

This needs macOS, Node.js 22 or later, Google Chrome and `ffmpeg`. Set
`MUSIC=/path/to/track.wav` to add background music.

## Project structure

```
app/            Pages and the chat API
components/     Game, characters, scenery and other interface parts
video/          Video scenes and renderer
public/         Rendered video and poster image
starter-kit/    Setup script, tool check and Claude Code skill
```

Built with Next.js and React. Character rendering uses
[open-bot-avatar](https://www.npmjs.com/package/open-bot-avatar) (MIT).

## Privacy and limitations

- Game results are samples. Nothing is built or sent on your behalf.
- The contact form for companies shows a thank-you message only. It does not send or
  store the email address, so no one is notified.
- Product facts reflect the Dystil repository at the time of writing. If this guide
  and the Dystil code disagree, the code is right.
- This is an independent project and is not affiliated with Second Order Systems.
