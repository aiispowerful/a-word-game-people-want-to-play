# LEFTWORD — make.fun word game bounty

You are Antigravity. This repository is a make.fun entry for competition `u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01` ("Build a Word Game People Want to Play"). Build only in this recorded Antigravity (agy CLI or IDE) session, on a machine that keeps the transcript. A handed-over session is ranked but takes no paid place (`handed_over_places: none`).

If this session began before 2026-12-02 19:40:12 UTC (3 Dec 2026, 1:10:12 AM IST), write no files and tell the person.

The person runs final checks and submits themselves. Never submit, never sign a wallet transaction, never register, log in, or touch their make.fun account or wallet.

## First action

If this is a source-bundle repo with no commit and no LICENSE yet, run the kit's init before writing any game file (the person gives absolute kit and keypair paths):

```
(cd <this repo> && node <kit>/cli/makefun.mjs init --license MIT --keypair <keypair>)
```

It prints `makefun anchor <root sha> round <round>`. That line must appear in a tool result before the first counted write. If this is a GitHub repo that already has a LICENSE or a commit, do not run init (it will refuse). Copy `starter/` in first, then replace it in later phases. If the GitHub owner is not the login on the make.fun account, include `.makefun/owner.json` with `{"wallet": "<base58>"}` on the first commit.

The GitHub repository must be created at or after the opening (2026-12-02 19:40:12 UTC). Do not reuse an older repo. A GitHub entry must also carry the required README badges and the About website plus topic `makefun` (see the skill).

## The game

Build **LEFTWORD**, an original 2D word game for a desktop browser, not a Wordle, crossword, hangman, Boggle, Scrabble, word-ladder, last-letter chain, falling-letter, anagram-rush, rot/shift, blend, palindrome or rhyme clone, and not a reskin of one.

Pitch, shown on the title screen and the how-to-play card: "Strike the type. The letters that remain, in order, must be real words — and they must include today's theme."

Rules:

- A short newspaper column is already set. The player strikes letters (red ink). Spaces and punctuation do not count as breaks: the leftover letters, in order, must be split into real dictionary words. The original word boundaries do not count.
- A theme slip names one required leftover word. A LEFTWORD LINE under the column groups the remainder into candidate words, each marked valid (green) or not a word (red) at once.
- Keyboard and mouse. Click a letter to strike or restore, Z to undo, Enter to submit, R to reset the column, H to toggle the how-to-play card. A strike budget or a minimum strike share stops a free win from leaving the column unstruck.
- Goal: clear a short set of columns (or a daily seeded column) by submitting legal leftover lines that include each theme. Fail: budget spent with no legal line. Title, win, lose, restart.
- Bundled word list and original passages only. Procedural canvas art, WebAudio procedural sound, no network, no external assets, no `eval` or `new Function`.

## Layout

Static files only, no bundler, no runtime network.

- `game/index.html` and ES modules under `game/src/`
- Word list and passages under `game/data/` (offline JSON, modest size)
- No library required. If you vendor one, put a `*.min.js` under `game/vendor/` with an import map; otherwise none.
- Keep root `vendor/makefun-game.ts` unchanged (copy from this bounty's kit starter, not from another bounty)
- Root `main.ts` copies `game/` and `screenshots/` to `/output` (or `MAKEFUN_OUTPUT_DIR`) and writes `dossier.json` via `buildDossier`, same bytes on two runs
- `node serve.ts` serves `game/` at http://localhost:8080

Source files, one job each, names that describe the work: `main.js`, `config.js`, `random.js`, `lexicon.js`, `articles.js`, `strike.js`, `input.js`, `render.js`, `hud.js`, `audio.js`, `ui.js`, `shots.js`, `game.js`.

Functions the outline should show include `createLexicon`, `isWord`, `loadArticles`, `strikeLetter`, `restoreLetter`, `parseRemainder`, `scoreLine`, `includesTheme`, `startRound`, `submitRemainder`, `drawNewspaper`, `drawRulesCard`, `drawThemeSlip`, `drawRemainder`, `stageShot`.

Logical playfield 1280×720, fixed step `1/60`, 60 fps. Screenshots are 1280×720 JPEGs. Official cap: 3 or 4 PNG or JPEG files, long side at most 1280, short side at least 480, each at most 256 KiB. The cover is later fitted inside 768×480.

## Screenshots

Replace the starter shots with 4 real 1280×720 JPEGs, each ≤ 256 KiB, never edited. First by name is the cover. Every required element must be readable on the cover and on shots 2–3: the wordplay twist, a how-to-play or rules card (rules, controls, the twist), leftover words with green/red feedback, the theme slip, and the score.

Cover `1-play.jpg` is a mid-column carve with the rules card visible, not a title-only still. `?shot=play|how|clear|end&seed=7` stages the four scenes; `window.__shotReady` is set after two paints, as the starter does.

## How to work

Follow `skills/word-game/SKILL.md`. One phase at a time. Keep the game fully offline. Do not fetch a dictionary, a font, a CDN script or any `http(s)` URL from the game. Do not use `eval`, `new Function` or `vm`. Do not copy another feed entry. Do not hand in the starter Block Dodger unchanged (its dossier is a house game).

If `AGENTS.md` is in the repo, never pass `--instructions none` when bundling transcripts. Never redact the system prompt away (a withheld or almost-all-redacted system prompt is rejected). Never commit secrets, private keys, API keys or env files (including `.env`, `.env.local`, `tatum-private.env`, `netlify-token.env`).

## Final checklist

The person, not you, bundles transcripts, runs `check`, and submits. There is no local grade; the server grades every entry. Re-download the kit before the final `check` or submit if the CLI says it is behind the site's kit level.

Push every file the grader needs, including `main.ts`, `vendor/makefun-game.ts`, `AGENTS.md`, `LICENSE`, `game/` and `screenshots/`. A GitHub `--repo-url` entry is graded from the pushed commit, not from files that exist only on disk.
