// Boot, fixed-timestep 60 Hz loop, ?shot= / ?seed= routing, and window.__shotReady.

import { BEST_KEY, HEIGHT, STEP, WIDTH } from './config.js';
import { createRandom } from './random.js';
import { createLexicon } from './lexicon.js';
import { loadArticles } from './articles.js';
import { createGame, stepGame } from './game.js';
import { drawNewspaper } from './render.js';
import { drawRemainder, drawRulesCard, drawScore, drawThemeSlip } from './hud.js';
import { drawOverlayBanner } from './ui.js';
import { attachInput } from './input.js';
import { createAudio } from './audio.js';
import { stageShot } from './shots.js';

const MAX_FRAME = 0.25;

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seedParam = Number.parseInt(params.get('seed') ?? '', 10);
const seed = Number.isInteger(seedParam) ? seedParam : Math.floor(Math.random() * 4294967296);

const canvas = document.getElementById('game');
const status = document.getElementById('status');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(WIDTH * dpr);
  canvas.height = Math.round(HEIGHT * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

function readBest() {
  try {
    return Number.parseInt(window.localStorage.getItem(BEST_KEY) ?? '0', 10) || 0;
  } catch {
    return 0;
  }
}

function saveBest(val) {
  try {
    window.localStorage.setItem(BEST_KEY, String(val));
  } catch {
    // Ignore storage errors in private browsing.
  }
}

const lexicon = createLexicon();
const articles = loadArticles();
const rng = createRandom(seed);
const game = createGame(lexicon, articles, rng);
game.best = readBest();

const hitboxes = { letters: [], buttons: [] };

function drawFrame() {
  hitboxes.letters.length = 0;
  hitboxes.buttons.length = 0;
  drawNewspaper(ctx, game, hitboxes);
  drawScore(ctx, game);
  drawThemeSlip(ctx, game);
  drawRulesCard(ctx, game);
  drawRemainder(ctx, game, hitboxes);
  drawOverlayBanner(ctx, game, hitboxes);
}

if (shot) {
  stageShot(shot, game);
  let painted = 0;
  function paintShot() {
    drawFrame();
    painted += 1;
    if (painted < 2) requestAnimationFrame(paintShot);
    else window.__shotReady = true;
  }
  requestAnimationFrame(paintShot);
} else {
  const audio = createAudio();
  function announce(msg) {
    status.textContent = msg;
  }
  attachInput(canvas, game, hitboxes, audio, announce);

  let acc = 0;
  let last = performance.now();
  function loop(now) {
    requestAnimationFrame(loop);
    acc += Math.min((now - last) / 1000, MAX_FRAME);
    last = now;
    while (acc >= STEP) {
      stepGame(game, STEP);
      if (game.score > game.best) {
        game.best = game.score;
        saveBest(game.best);
      }
      acc -= STEP;
    }
    drawFrame();
  }
  requestAnimationFrame(loop);
}
