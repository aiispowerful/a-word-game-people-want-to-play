# LEFTWORD

**Strike the type. The letters that remain, in order, must be real words — and they must include today's theme.**

LEFTWORD is an offline, single-player newspaper-column word game built with plain HTML5 Canvas, ES modules, and procedural WebAudio.

---

## Screenshots

### Gameplay — Mid-Column Carve
![LEFTWORD gameplay](screenshots/1-play.jpg)

### How to Play & Worked Example
![LEFTWORD rules and worked example](screenshots/2-how.jpg)

### Column Cleared
![LEFTWORD column cleared](screenshots/3-clear.jpg)

### Set Complete
![LEFTWORD final edition complete](screenshots/4-end.jpg)

---

## How to Play

1. **Strike letters in red ink:** Click any letter in the newspaper column (or press `Space` at the cursor) to strike it out. Click again to restore it.
2. **Spaces & punctuation vanish:** Word boundaries in the original column do not matter. All remaining un-struck letters are joined in order into the **LEFTWORD LINE**.
3. **Form real words:** A dynamic-programming parser immediately groups the remaining letters into words:
   - **Green (`✓ WORD`)**: Valid dictionary word.
   - **Gold/Green (`★ THEME`)**: Required theme word found.
   - **Red (`not a word`)**: Unmatched letters that still need to be carved or restored.
4. **Meet the editorial rules:** Strike at least **40%** of the column's letters (within the ink budget), make every segment in the LEFTWORD LINE a valid word, and include **Today's Theme** word.
5. **Clear the 3-column edition:** Submit legal lines across 3 seeded newspaper columns to build your score and streak.

### Worked Example

Start with **`P L A N E T S`** → strike **`L`**, **`E`**, **`S`** → remaining letters **`P A N T`** ✓ (a valid word!).

---

## Controls

| Input | Action |
| --- | --- |
| **Left Click** | Strike or restore a letter / click HUD buttons |
| **Arrow Keys** / **Tab** | Move letter cursor |
| **Space** | Strike or restore letter at cursor |
| **Z** | Undo last strike or restore |
| **R** | Reset the current column |
| **H** | Toggle the How-To-Play rules card |
| **Enter** | Start / Submit LEFTWORD LINE / Advance to next column |

---

## Run Locally

Requires **Node.js 22+** (no `npm install`, no bundler, and no network requests at runtime).

```bash
node serve.ts
```

Then open [http://localhost:8080](http://localhost:8080) in a desktop browser.

### Staged Views

You can also open the deterministic staged scenes directly:

- `http://localhost:8080/?shot=play&seed=7`
- `http://localhost:8080/?shot=how&seed=7`
- `http://localhost:8080/?shot=clear&seed=7`
- `http://localhost:8080/?shot=end&seed=7`

### Build Deterministic Dossier

```bash
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

## Project Structure

- `game/index.html` — Canvas host and module entry
- `game/src/` — Modular game engine (`main.js`, `config.js`, `random.js`, `lexicon.js`, `articles.js`, `strike.js`, `game.js`, `input.js`, `render.js`, `hud.js`, `audio.js`, `ui.js`, `shots.js`)
- `game/data/` — Bundled offline dictionary (`words.json`, 9,288 words) and 12 original newspaper columns (`articles.json`)
- `screenshots/` — 1280×720 JPEG screenshots of staged gameplay scenes
- `serve.ts` — Local static dev server
- `main.ts` — Deterministic output packager

---

## License

[MIT](LICENSE)
