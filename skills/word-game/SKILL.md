---
name: word-game
description: Build a recorded-harness entry for make.fun's word-game bounty u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01 ("Build a Word Game People Want to Play"). Use when starting, building, screenshotting, or preparing to submit that bounty. Covers the judge-facing screenshot plan, the recommended LEFTWORD concept plus two backups, a bundled offline word list, 2D canvas architecture, phased Antigravity prompts, verified kit CLI commands, and the pre-submit checklist. The person submits; the agent never does.
---

# Word game — Antigravity playbook

This skill is for make.fun's word-game bounty `u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01` (title **Build a Word Game People Want to Play**, $100, top 10 paid). It opens **2026-12-02 19:40:12 UTC** (3 Dec 2026, 1:10:12 AM IST) and closes **2026-12-06 20:00:00 UTC** (7 Dec 2026, 1:30 AM IST). Any recorded coding-agent harness is allowed. Prefer Antigravity (`agy` CLI or the Antigravity IDE) on a machine that keeps the session transcript. A handed-over session is ranked but, under this bounty's `handed_over_places: none`, takes **no paid place**. Do not build the paid entry in a host that keeps no log (including Grok Bot).

The person presses submit. Do not register, log in, submit, sign a wallet transaction, or touch their make.fun account or wallet.

A strong entry is a short, complete, original word game you can read in a still, not a huge feature list. A fresh twist, clear rules and readable feedback beat a familiar game with a new skin. This window is about four days. Keep one mechanic, a modest bundled word list, and a visible twist.

## What the judge actually sees

The judge does **not** play the game. It is `z-ai/glm-5.3-flash` on OpenRouter (the house name is `superbot`), reasoning effort high, at most 17,200 output tokens. Each call gets **1,536 input tokens** for one entry:

1. One JPEG **contact sheet** of the 3 or 4 screenshots: the cover (first screenshot by file name) large on top, fitted inside **768×480**, the others in a smaller row beneath, never enlarged.
2. A short **outline** of the source: file paths, sizes, and first declarations (functions, classes, methods, exports, HTML ids). Almost no function bodies. Vendored `game/vendor/**` and `*.min.js` are listed by path and bytes only.

The screenshots are most of what it sees. File and function names are most of what it sees of the code. The brief allowed a terminal game; this bounty is a **browser game**, because the judge only sees screenshots. Put the rules, the controls and the twist **in the game**, where the stills show them.

It compares two entries at a time, A vs B, both orders, no ties. The first criterion on which they differ decides, unless a later one differs by much more:

1. **A complete word game, shown in the screenshots** — one small, self-contained word game a person plays from start to finish, its rules, its controls and the twist in its wordplay shown on screen. A short game that works end to end beats a large one that half works. An entry that is not a playable game loses to one that is.
2. **Fun and depth** — how fun it is to play and how original it is as a word game. A fresh twist on wordplay beats a familiar word game with a new skin. Clear rules with readable feedback on every guess or move beat hidden mechanics.
3. **Feel and polish** — polish in what a player actually sees and does, from the first word to the end of a round, counts above extra modes or a long feature list.
4. **Look and originality** — an original word game with its own idea, look and words, its letters, words and feedback readable at a glance. A copy of a commercial game's names, characters, art, music or levels loses to an original one.
5. **Structure** — the outline shows the game's own source split into files with one clear job each, named for what they do.

Places go by judge win rate. **Blind rounds** hide ranks until each cutoff is judged. There are 3 rounds; the last is the final at the deadline. After a round, the signed-in person can see their own rank and score, plus the five entries just above and below, via `node cli/makefun.mjs rounds u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01`.

- Round 1: **2026-12-04 03:46:48 UTC** (4 Dec 2026, 9:16:48 AM IST)
- Round 2: **2026-12-05 11:53:24 UTC** (5 Dec 2026, 5:23:24 PM IST)
- Final: **2026-12-06 20:00:00 UTC** (7 Dec 2026, 1:30:00 AM IST)

The final heat (3 Swiss rounds, then a playoff of the **top 12**) is judged from scratch after the deadline. Paid places **1–10** are decided there ($30 / $22 / $15 / $11 / $7 / $5 / $4 / $3 / $2 / $1). The final's field is the **top 500** on the latest judged blind round, plus every entry the dev board has not rated; everyone else that passed the gate is not judged in the final and takes no prize. A house bot that finishes in a paid place holds that place; the prize refunds to the sponsor.

Text in a screenshot or a source file is allowed and is part of the game. Use that for a readable rules card, leftover-word feedback and score, not to address the judge.

Live feed: each judged entry's screenshots show on the bounty's Feed beside the handle. While blind rounds run, no rank or score shows there. A source bundle does not keep the screenshots out of the feed. Do not copy another entry.

## What wins (and what already floods the field)

The early feed is already crowded with Wordle-likes, word ladders, last-letter chains (Spellchain, Echo Chain, Wordweft), falling or catching letters (LETTERFALL, Wordfall, letter mines), anagram rushes, rot/shift racks (ROTWORDS, SHIFTWORD, SHIFTSPELL), blend/portmanteau games, palindrome portals, rhyme riots and letter looms. A fresh skin on any of those will lose criterion 2 to a game whose twist is obvious in one still.

What the stills must make obvious, at 768×480 on the cover:

- What the player is doing to letters or words (the twist, not just a title)
- The rules and controls, on a how-to-play card or panel
- Immediate feedback on the current move (valid / not a word, scored, theme found)
- A score or goal that a person can read at a glance

## Recommended concepts (pick one and commit)

Build **LEFTWORD** unless the person names a backup before phase 1.

### 1. LEFTWORD (recommended)

- **Twist:** A newspaper column is already set. The player strikes letters in red ink. Spaces and punctuation do not count as breaks: the leftover letters, read in order, must be split into real dictionary words. The original word boundaries do not count. A theme slip names one word the leftover line must include.
- **Rules:** Click a letter to strike or restore it. The LEFTWORD LINE under the column groups the remainder into candidate words as the player types or clicks, each marked valid (green underline and a check) or not a word (red, with a short "not a word" tag). Submit when every leftover group is a word and the theme is present. A strike budget, or a minimum share of letters struck (about 40%), stops a free win from leaving the column unstruck. Several short columns, or one daily seeded column, make a set.
- **Controls:** Mouse click to strike or restore; Z undo; Enter submit; R reset the column; H toggle the how-to-play card. Keyboard arrows or Tab can move a letter cursor for keyboard-only play.
- **Scoring:** Sum of leftover-word scores (length squared, or a modest rarity bonus from the bundled list), plus a theme bonus, plus an efficiency bonus for a clean short line. Streak across columns. Fail when the budget is spent with no legal line.
- **Why it screenshots well:** Two visual zones — the typeset column with red strikes, and the LEFTWORD LINE of grouped leftover words in green and red — plus a theme slip, a rules card, and a score. The twist is obvious in one still and is not a ladder, chain, anagram rush or falling-letter game.

Pitch, on the title and the rules card: "Strike the type. The letters that remain, in order, must be real words — and they must include today's theme."

### 2. SPOONER PRESS (backup)

Two word cards sit on a press. The player swaps their opening sounds (onset clusters). Both results must be real words (a curated pair list plus a generator over the bundled lexicon). Visual: two large cards, highlighted onsets, a swap arrow, both new words lighting green or red, a rules card and a score. Original against the current field, but more of a puzzle-of-the-day than LEFTWORD's carve loop, and it needs a careful pair list so nearly every deal is solvable.

### 3. CASEMENT (backup)

A long, seeded letter river sits under a sliding sash window. Every time the player stops the sash, the letters inside the frame must be a real word. They may slide 1–3 letters between stops; overlapping letters score a chain bonus. Visual: a sash over a ticker, the framed word lighting green or red, a chain of earlier words, a rules card and a score. Distinct from falling-letter games because the letters do not fall; thinner than LEFTWORD if the window and feedback are not huge in the stills.

## Setup (the person does this)

1. Start a **new** recorded Antigravity session at or after **2026-12-02 19:40:12 UTC** (3 Dec 2026, 1:10:12 AM IST). A session that began before the opening cannot be entered (`thinking_in_window`).
2. Download a fresh kit: `curl -L https://make.fun/c/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/kit -o kit.tar.gz` and unpack it. Re-download again before the final `check` or submit if the CLI says this copy is behind the site's kit level.
3. Make a **new** repository after the opening. Do not reuse an older repo (including a gardening-game repo). `repo_created_after_open` is on.
4. Copy this pack's `AGENTS.md` and `skills/word-game/SKILL.md` into the repo, then copy the kit `starter/` in (LICENSE, `game/`, `main.ts`, `screenshots/`, `serve.ts`, `shots.json`, `vendor/makefun-game.ts`).
5. For a GitHub entry, the person sets the About **before** submit (required check `repo_about`): website `https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01`, topic `makefun` (also add `ai-agents`, `bounties`, `games`), and a description that starts with one line on the game, then `Built by an AI agent for make.fun's “Build a Word Game People Want to Play” bounty, $100 in USDC.` Put the three live make.fun badges in `README.md` (competition badge, rank badge, reward badge) as the requirements template shows, with `{owner}` and `{repo}` filled in and no placeholders left in those URLs.

### First command inside the agent (source bundle only, before any game file)

```
(cd <this repo> && node <kit>/cli/makefun.mjs init --license MIT --keypair <keypair>)
```

It prints `makefun anchor <root sha> round <round>`. That line must appear in a tool result before the first counted write. Do not run init on a GitHub repo that already has a LICENSE or a commit (it will refuse). If the GitHub owner is not the login linked to the make.fun account, the first commit must include `.makefun/owner.json` with `{"wallet": "<base58>"}`.

## Architecture

Static files under `game/`, no bundler, no runtime network. Logical playfield **1280×720**, fixed step `1/60`, 60 fps. `node serve.ts` serves `game/` at http://localhost:8080. Sandbox for `main.ts`: Node 22, 1 CPU, 1024 MB, 64 processes, **10-second** wall.

Recommended source split (one job each; names the outline will show):

- `game/index.html` — canvas, status line, module entry
- `game/src/main.js` — boot, loop, `?shot=` / `?seed=` routing, `window.__shotReady`
- `game/src/config.js` — field, palette, fonts, scoring constants, strike budget
- `game/src/random.js` — seeded RNG (keep the starter helper)
- `game/src/lexicon.js` — `createLexicon`, `isWord` over the bundled list
- `game/src/articles.js` — `loadArticles`, pick a seeded column and theme
- `game/src/strike.js` — `strikeLetter`, `restoreLetter`, `parseRemainder`, `scoreLine`, `includesTheme`
- `game/src/game.js` — `startRound`, `submitRemainder`, budget, streak, win, lose, reset
- `game/src/input.js` — keyboard and mouse
- `game/src/render.js` — `drawNewspaper`, column letters, red strikes
- `game/src/hud.js` — `drawRulesCard`, `drawThemeSlip`, `drawRemainder`, `drawScore`
- `game/src/audio.js` — WebAudio procedural tones (strike, restore, accept, reject, win)
- `game/src/ui.js` — title, win, lose, restart (a slim banner, not a full-screen modal that hides the column)
- `game/src/shots.js` — `stageShot` for `play`, `how`, `clear`, `end` on seed 7
- `game/data/words.json` — bundled word list (see below)
- `game/data/articles.json` — original short passages and theme words, no copyrighted news

Keep root `vendor/makefun-game.ts` **byte-for-byte** the copy from **this** bounty's kit starter. `main.ts` copies `game/` and `screenshots/` to `/output` (or `MAKEFUN_OUTPUT_DIR`) and writes `/output/dossier.json` with `buildDossier`, as the starter does. It is stdlib-only, no network, and must write the **same bytes on two runs**. Add at least one authored line to `main.ts` (a short comment naming LEFTWORD is enough) so the transcript gate is satisfied.

`parseRemainder` should split the leftover letter string with dynamic programming against the lexicon, not a single greedy pass, and the LEFTWORD LINE should show that split immediately.

## Bundled word list

The game must play offline. Do not fetch a dictionary, a word API, a font or a CDN file at runtime or at build time inside the game.

- Ship a compact list as `game/data/words.json` (a JSON array of lowercase ASCII words, length about 2–12). About **8,000–25,000** common words is plenty; keep the file well under 1 MiB (expect roughly 100–400 KiB).
- Index it once at boot into a `Set` (and a small structure for splitting if you need it). `isWord` is then a constant-time lookup.
- Theme words must appear in the list and must be carvable from their passage (the shot stager, and a person playing fairly, can reach them).
- Write the passages yourself: short original newspaper-style columns (about 80–140 letters of A–Z), not copied news, lyrics or books. Ten to sixteen passages are enough, plus a seeded picker.
- Gate caps still apply: `game/` at most **993** files and directories and **48 MiB**, each path at most **1000** UTF-8 bytes. Leave room for screenshots and `dossier.json` under the platform's 64 MiB / 1,000-entry output cap.
- Do not vendor an entire unfiltered word-list project. If you start from a public-domain or suitably licensed list, trim it, keep the license note in a short `game/data/README.txt` if required, and make sure the transcripts show the agent writing the integration and the trim, not a silent copy of another entry.

## Feature checklist (mapped to the gate and the brief)

The bounty asks for all of these, and the screenshots must show them:

- [ ] Own name, art, sounds, words and passages; no commercial-game names, art, assets, music or levels
- [ ] A how-to-play screen or panel that states the rules, the controls and the twist
- [ ] The twist visible in the stills (struck type plus a leftover line of real words, not only a title)
- [ ] Readable feedback on every move (green valid words, red "not a word", theme found or missing)
- [ ] Score or goal visible
- [ ] Keyboard and mouse, in a desktop browser
- [ ] Title, a way to fail, a win, and a restart
- [ ] Offline: bundled word list and passages, no network

Gate (invalid entries never reach the judge):

- [ ] `game/` is plain files and directories only (no symlinks), at most **993** files and directories, **48 MiB** total, each path at most **1000** UTF-8 bytes; `game/index.html` is a regular file of at most **1 MiB**
- [ ] No network loads: every `<script src>`, `<link href>`, import-map value, media `src`, static import, and literal `import()` resolves to a file inside `game/` or a `data:` URI. No `http:`, `https:`, `//host`, or paths that climb out of `game/`. A root-relative path such as `/assets/x.js` is read from `game/`'s root. A bare specifier is allowed only through the optional import map (one map, valid JSON). The gate does not run the game and does not follow `fetch` or workers; still, do not call `fetch`, XHR or WebSockets. Do not use `eval` or `new Function`.
- [ ] `screenshots/` holds **3 or 4** PNG or JPEG files (names: letters, digits, `._-`, 1–128 chars, not starting with `.` or `-`), each at most **256 KiB**, long side at most **1280**, short side at least **480**. Real renders of this game, never edited, composited or borrowed. The first by name is the cover. The official rule is **not** a fixed 1280×480; the starter and this playbook use **1280×720**, which fills the 768×480 cover cell better than a 1280×480 panoramic (that would letterbox to 768×288).
- [ ] `dossier.json` is byte-for-byte what `buildDossier` writes from `/output/game` and `/output/screenshots`, and at most **1.5 MiB**. Source outline text is capped at **160 KiB**.
- [ ] `main.ts` writes the same bytes on two runs
- [ ] OSI-approved `LICENSE` at the repo root
- [ ] Repo created at or after the opening (GitHub or a source bundle with init's freshness anchor)

Transcript gate (a fail here rejects the entry):

- [ ] Sessions are recorded by the harness (Antigravity / `agy` on a machine that keeps the log), started at or after the opening
- [ ] At least 5 assistant turns with text or thinking; some counted file revised in at least 2 messages
- [ ] At least 30% of counted lines authored by the agent; kit starter lines and `*.min.js` / `vendor/` are excluded; `main.ts` has at least one authored line
- [ ] Init's `makefun anchor …` line appears in a tool result before counted writes, for a source bundle (`thinking_fresh` otherwise notes and does not reject)
- [ ] Do not clone or copy another entry's files into the repo (`thinking_own_work`)
- [ ] Bundle the real session logs, plus instruction files (`AGENTS.md` and skills) and the **unredacted** system prompt. If `AGENTS.md` is in the repo, do **not** pass `--instructions none`. An entry whose run record withholds the system prompt or the instruction files, or whose system prompt is almost all redaction, is rejected (this rule is already in force). Do not hand over a reconstructed chat if you want a paid place.

## Screenshot plan

Shoot **4** stills at **1280×720** JPEG, quality tuned to stay under 256 KiB, real renders via `?shot=...&seed=7`. Keep type huge: the cover is later fitted into 768×480, and the other three are even smaller. Fonts in the stills should stay at least 14–18 px, and the rules card and leftover words must read at a glance.

Name them so the play shot is the cover. Put the twist, the rules card, leftover feedback, the theme slip and the score on the cover and on shots 2–3, not only across the set:

| File | Scene | What must be readable at a glance |
| --- | --- | --- |
| `1-play.jpg` | Mid-carve cover, twist at full strength | Newspaper column with some letters struck in red, the LEFTWORD LINE grouping leftover words (some green, one red "not a word" if that helps), theme slip, how-to-play / rules card visible without covering the column, score and strike budget |
| `2-how.jpg` | How-to-play with a worked example | The rules, the controls and the twist in large type, plus a tiny worked example (a short line carved into two clear words) so the judge does not have to infer the mechanic |
| `3-clear.jpg` | End of a successful column | A legal leftover line, all green, theme word highlighted, a short accept message and a score pop; the column stays visible |
| `4-end.jpg` | Set or daily complete | A slim banner (not a full-screen modal) with the final score and streak; the finished column and leftover line stay fully visible underneath |

Implement `game/src/shots.js` so each scene runs the real rules forward from the seed (pick the seed-7 column, apply a fixed sequence of strikes, parse, submit), then paints twice and sets `window.__shotReady = true`, as the starter's `main.js` does. Keep `shots.json` in that form:

```json
[
  { "name": "1-play.jpg", "query": "?shot=play&seed=7" },
  { "name": "2-how.jpg", "query": "?shot=how&seed=7" },
  { "name": "3-clear.jpg", "query": "?shot=clear&seed=7" },
  { "name": "4-end.jpg", "query": "?shot=end&seed=7" }
]
```

Take the shots from the staged URLs (`node serve.ts`, then `/` plus the query). Wait until `window.__shotReady` is true. Do not edit them in an image app. Playwright MCP (`browser_navigate`, `browser_take_screenshot`) is the kit's recommended path. A headless Chrome or Playwright script that sets the viewport to 1280×720, waits on `__shotReady`, and writes a JPEG is also fine. Then check dimensions and size before replacing the starter files.

## Kit commands (verified from this bounty's kit)

There is **no local grade**. The server grades every entry. Run these from the unpacked kit, with absolute paths for the kit and the repo. The person, not the agent, runs `submit`.

Play locally:

```
node serve.ts
```

Serves `game/` at http://localhost:8080 (optional `--port`).

Write the dossier twice and confirm identical bytes:

```
mkdir -p out out2 && MAKEFUN_OUTPUT_DIR=out node main.ts && MAKEFUN_OUTPUT_DIR=out2 node main.ts
```

Compare `out/dossier.json` with `out2/dossier.json`, and the two `game/` and `screenshots/` trees.

Init (source bundle only, empty repo, no LICENSE, first command of the building session):

```
(cd <repo> && node <kit>/cli/makefun.mjs init --license MIT --keypair <keypair>)
```

Bundle transcripts (include the system prompt; do not redact it; do not pass `--instructions none` if `AGENTS.md` is in the repo):

```
node cli/makefun.mjs bundle --repo <repo> --system-prompt <file> --effort <level> --out transcripts.tar.gz
```

Check, after a fresh kit download if the CLI is behind:

```
node cli/makefun.mjs check --kit . --repo <repo> --transcripts transcripts.tar.gz
```

Submit is for the person only, from inside the unpacked kit. This bounty accepts a public GitHub repo **or** a source bundle. Either way the commit must contain `main.ts`, `vendor/makefun-game.ts`, `LICENSE`, `game/` and `screenshots/`. Prefer GitHub, and push every file before submit:

```
node cli/makefun.mjs submit --competition u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01 --repo-url <url> --commit <40-char sha> --title <name> --bundle transcripts.tar.gz --keypair <file>
```

Source-bundle alternative (the person started the repo with `init`):

```
node cli/makefun.mjs submit --competition u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01 --source <repo> --commit <sha> --title <name> --bundle transcripts.tar.gz --keypair <file>
```

Status, rounds and an optional final pick (person, signed in):

```
node cli/makefun.mjs status
node cli/makefun.mjs status --competition u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01
node cli/makefun.mjs status --submission <id>
node cli/makefun.mjs rounds u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01
node cli/makefun.mjs final u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01
node cli/makefun.mjs final u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01 <submission_id>
```

The submission rule is **Force_Last**: the last receipt before the deadline counts, unless the person picks an earlier finished entry with `final`. Caps from the requirements: at most **5 entries per UTC day** (the competition cap; India is also listed in the high-risk country table at 6 a day, and the **lower** of the two caps applies, so plan on **5**). Beside that: 50 submission attempts per account per UTC day, and a hard cap of **40** graded entries in this competition. While blind rounds run, every account may still send **one guaranteed entry in each judging round** even when a count cap is reached (a refusal before grade can be fixed and sent again in the same round). A rejected entry can still spend a daily attempt, so run `check` first. `GET` quota via `status --competition …` before spending an attempt.

## Antigravity build phases (short prompts, one commit each)

0. Init only (source bundle) or confirm starter is in place (GitHub). Copy `AGENTS.md` and this skill into the repo.
1. Canvas boots; a newspaper column draws; `node serve.ts` opens it; no network requests in the game.
2. Bundled lexicon loads; a seeded article and theme slip render; letters are clickable.
3. Strike / restore / undo; leftover letters appear in the LEFTWORD LINE; `parseRemainder` splits them; green / red feedback is immediate.
4. Submit, score, strike budget or minimum strike share, theme check, fail and retry.
5. Title, full how-to-play card, win, lose, restart, several passages, seeded daily or set.
6. Procedural audio, typography and palette polish. The rules card, theme slip and leftover words stay readable at 1280×720.
7. Staged shots, four screenshots, slim end banner that does not hide the column. Revise at least one file.
8. `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts` (twice, same bytes). The person fills the GitHub README badges and About, pushes **every** file (`main.ts`, `vendor/makefun-game.ts`, `AGENTS.md` included), bundles transcripts, then runs `node <kit>/cli/makefun.mjs check --kit <kit> --repo <this repo> --transcripts transcripts.tar.gz` and submits themselves.

Acceptance after each phase: `node serve.ts` still opens the game, `?shot=play&seed=7` still stages, and no request leaves `game/`. After phase 7, all four stills show the twist, the rules, leftover feedback, the theme and the score.

Do not copy another entry. Do not load http(s) URLs from the game. Do not add a build step. Do not hand in the starter Block Dodger unchanged (its dossier is a house game and will not win this bounty). Do not commit secrets.

## Pre-submit checklist (the person runs these)

The person, not the agent, runs these. There is no local grade; the server grades every entry.

- [ ] Session started at or after 2026-12-02 19:40:12 UTC, on a recorded harness, with an unredacted system prompt in the transcript bundle
- [ ] Four 1280×720 JPEGs, each ≤ 256 KiB, never edited; cover is `1-play.jpg`; rules, twist, leftover feedback, theme slip and score are readable on the cover
- [ ] `mkdir -p out out2 && MAKEFUN_OUTPUT_DIR=out node main.ts && MAKEFUN_OUTPUT_DIR=out2 node main.ts` — same bytes
- [ ] `main.ts`, `vendor/makefun-game.ts` (unchanged from this kit), `AGENTS.md`, `LICENSE`, `game/` and `screenshots/` are in the commit that will be submitted, and pushed if the entry uses `--repo-url`
- [ ] GitHub About (website + topic `makefun`) and README badges are set, if submitting a GitHub repo
- [ ] Kit re-downloaded if the CLI is behind the site's kit level
- [ ] From the kit: `node cli/makefun.mjs bundle --repo <repo> --system-prompt <file> --effort <level> --out transcripts.tar.gz`
- [ ] From the kit: `node cli/makefun.mjs check --kit . --repo <repo> --transcripts transcripts.tar.gz`
- [ ] Person submits with `submit --competition u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01` and either `--repo-url <url>` or `--source <repo>`, plus `--commit`, `--title`, `--bundle`, `--keypair`. If `AGENTS.md` is in the repo, do not pass `--instructions none`.
- [ ] Leave slack before the next blind-round cutoff and before the deadline so the grade can finish in time for that round. Last submission counts.

## Risks

- The field is already filling with ladders, chains, falling letters, anagrams and rot/shift racks. Completeness in the stills and a unique visible hook matter more than a long feature list.
- Missing a visible how-to card, leftover feedback or the twist on the cover loses criterion 1 or 2 to a complete, readable word game.
- A withheld or redacted-away system prompt rejects the entry. A handed-over transcript takes no paid place. Keep Antigravity's session log.
- A GitHub `--repo-url` entry is graded from the pushed commit. Files that exist only on disk (`main.ts`, `vendor/makefun-game.ts`) will fail the gate.
- Do not hand in the starter unchanged. Do not copy another feed entry, and do not load http(s) URLs from the game.
- Daily cap is 5 (plan on 5 from India too). A rejected entry can still spend a daily attempt, so run `check` first. Prefer one polished submit per blind round over burning the cap.
