// Core LEFTWORD game state: rounds, submissions, fail/win transitions, and animations.

import { ROUNDS_PER_SET } from './config.js';
import { pickArticleSet, tokenizePassage } from './articles.js';
import {
  collectRemainder,
  parseRemainder,
  scoreLine,
  strikeBounds,
  strikeLetter,
  toggleLetter,
  undoStrike,
} from './strike.js';

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_CLEAR = 'clear';
export const SCREEN_FAIL = 'fail';
export const SCREEN_END = 'end';

/** Create a new LEFTWORD game session over a seeded set of newspaper columns. */
export function createGame(lexicon, articles, rng) {
  const setArticles = pickArticleSet(articles, rng, ROUNDS_PER_SET);
  const game = {
    lexicon,
    allArticles: articles,
    rng,
    setArticles,
    roundIndex: 0,
    score: 0,
    best: 0,
    streak: 0,
    screen: SCREEN_TITLE,
    showRules: true,
    cursor: 0,
    hoverLetter: -1,
    feedbackTimer: 0,
    feedbackText: '',
    feedbackKind: 'info', // 'info' | 'good' | 'bad'
    shakeTimer: 0,
    scorePop: 0,
    round: null,
  };
  startRound(game, 0);
  return game;
}

/** Initialize or switch to a specific round index in the current set. */
export function startRound(game, index = game.roundIndex) {
  const art = game.setArticles[index % game.setArticles.length];
  const { tokens, totalLetters } = tokenizePassage(art.text);
  const { minStrikes, budget } = strikeBounds(totalLetters);
  game.roundIndex = index;
  game.cursor = 0;
  game.round = {
    article: art,
    tokens,
    totalLetters,
    minStrikes,
    budget,
    struck: new Set(),
    history: [],
    parsed: null,
    lastRoundScore: 0,
  };
  refreshParsed(game);
}

/** Recompute the DP remainder parse for the active round. */
export function refreshParsed(game) {
  const r = game.round;
  const letters = collectRemainder(r.tokens, r.struck);
  r.parsed = parseRemainder(letters, game.lexicon, r.article.theme);
  return r.parsed;
}

/** Apply a letter toggle at `letterIndex` and update feedback. */
export function handleLetterToggle(game, letterIndex) {
  if (game.screen !== SCREEN_PLAY) return 'none';
  const res = toggleLetter(game.round, letterIndex);
  if (res === 'blocked') {
    game.feedbackText = 'Ink budget spent! Undo (Z) or Reset (R).';
    game.feedbackKind = 'bad';
    game.feedbackTimer = 2.0;
    game.shakeTimer = 0.25;
    if (game.round.struck.size >= game.round.budget && !canSubmit(game)) {
      game.screen = SCREEN_FAIL;
      game.streak = 0;
      game.feedbackText = 'Out of ink with no legal LEFTWORD line.';
    }
    return 'blocked';
  }
  refreshParsed(game);
  game.cursor = letterIndex;
  return res;
}

/** Undo last strike/restore in the active round. */
export function handleUndo(game) {
  if (game.screen === SCREEN_FAIL) {
    game.screen = SCREEN_PLAY;
  }
  if (game.screen !== SCREEN_PLAY) return false;
  const ok = undoStrike(game.round);
  if (ok) refreshParsed(game);
  return ok;
}

/** Reset all strikes in the current column. */
export function resetColumn(game) {
  startRound(game, game.roundIndex);
  game.screen = SCREEN_PLAY;
  game.feedbackText = 'Column reset — fresh newsprint.';
  game.feedbackKind = 'info';
  game.feedbackTimer = 1.6;
}

/** Return true if the current remainder meets all rules for submission. */
export function canSubmit(game) {
  const r = game.round;
  if (!r || !r.parsed) return false;
  return (
    r.struck.size >= r.minStrikes &&
    r.parsed.allValid &&
    r.parsed.hasTheme
  );
}

/** Submit the current LEFTWORD LINE; advances to clear/end or shows why it was rejected. */
export function submitRemainder(game) {
  if (game.screen !== SCREEN_PLAY) return { ok: false, reason: 'not-playing' };
  const r = game.round;
  refreshParsed(game);

  if (r.struck.size < r.minStrikes) {
    const need = r.minStrikes - r.struck.size;
    game.feedbackText = `Strike at least ${need} more letter${need === 1 ? '' : 's'} (min 40%).`;
    game.feedbackKind = 'bad';
    game.feedbackTimer = 2.4;
    game.shakeTimer = 0.25;
    return { ok: false, reason: 'min-strikes' };
  }
  if (!r.parsed.allValid) {
    game.feedbackText = 'Every leftover group must be a real word.';
    game.feedbackKind = 'bad';
    game.feedbackTimer = 2.4;
    game.shakeTimer = 0.25;
    return { ok: false, reason: 'invalid-words' };
  }
  if (!r.parsed.hasTheme) {
    game.feedbackText = `Missing required theme word: "${r.article.theme.toUpperCase()}".`;
    game.feedbackKind = 'bad';
    game.feedbackTimer = 2.4;
    game.shakeTimer = 0.25;
    return { ok: false, reason: 'missing-theme' };
  }

  const share = r.struck.size / r.totalLetters;
  const pts = scoreLine(r.parsed, r.article.theme, share, game.streak);
  r.lastRoundScore = pts;
  game.score += pts;
  game.streak += 1;
  game.scorePop = pts;
  game.feedbackText = `Edition cleared! +${pts} pts`;
  game.feedbackKind = 'good';
  game.feedbackTimer = 3.0;

  if (game.roundIndex + 1 >= game.setArticles.length) {
    game.screen = SCREEN_END;
  } else {
    game.screen = SCREEN_CLEAR;
  }
  return { ok: true, points: pts };
}

/** Advance to the next column after clearing one, or start a fresh set on end/restart. */
export function advanceRound(game) {
  if (game.screen === SCREEN_CLEAR) {
    startRound(game, game.roundIndex + 1);
    game.screen = SCREEN_PLAY;
    return;
  }
  if (game.screen === SCREEN_END || game.screen === SCREEN_FAIL) {
    game.setArticles = pickArticleSet(game.allArticles, game.rng, ROUNDS_PER_SET);
    game.score = 0;
    game.streak = 0;
    startRound(game, 0);
    game.screen = SCREEN_PLAY;
  }
}

/** Move keyboard cursor across A-Z letter indices. */
export function moveCursor(game, delta) {
  const total = game.round.totalLetters;
  if (total <= 0) return;
  game.cursor = (game.cursor + delta + total) % total;
}

/** Toggle the how-to-play rules card visibility. */
export function toggleRules(game) {
  game.showRules = !game.showRules;
}

/** Advance timers for feedback banner and shake effect. */
export function stepGame(game, dt) {
  if (game.feedbackTimer > 0) game.feedbackTimer = Math.max(0, game.feedbackTimer - dt);
  if (game.shakeTimer > 0) game.shakeTimer = Math.max(0, game.shakeTimer - dt);
}

/** Strike all letters except those matching `targetWords` (used by staged shots). */
export function carveTargetWords(game, targetWords, keepFirstUnstruckCount = 0) {
  const r = game.round;
  r.struck.clear();
  r.history = [];
  const targetStr = targetWords.join('');
  let tIdx = 0;
  const keptIndices = new Set();
  for (const tok of r.tokens) {
    if (!tok.isLetter) continue;
    if (tIdx < targetStr.length && tok.lower === targetStr[tIdx]) {
      keptIndices.add(tok.letterIndex);
      tIdx += 1;
    }
  }
  let extraKept = 0;
  for (const tok of r.tokens) {
    if (!tok.isLetter) continue;
    if (!keptIndices.has(tok.letterIndex)) {
      if (extraKept < keepFirstUnstruckCount) {
        extraKept += 1;
      } else {
        strikeLetter(r, tok.letterIndex);
      }
    }
  }
  refreshParsed(game);
}
