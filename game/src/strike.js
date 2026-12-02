// Strike/restore state, dynamic-programming remainder parser, theme check, and scoring.

import { MAX_STRIKE_SHARE, MIN_STRIKE_SHARE, SCORE } from './config.js';
import { isWord } from './lexicon.js';

/** Build the un-struck lowercase letter string from tokenized passage and struck set. */
export function collectRemainder(tokens, struck) {
  let letters = '';
  for (const tok of tokens) {
    if (tok.isLetter && !struck.has(tok.letterIndex)) {
      letters += tok.lower;
    }
  }
  return letters;
}

/** Strike a letter by its letterIndex if not already struck and within budget. */
export function strikeLetter(round, letterIndex) {
  if (letterIndex < 0 || letterIndex >= round.totalLetters) return false;
  if (round.struck.has(letterIndex)) return false;
  if (round.struck.size >= round.budget) return false;
  round.struck.add(letterIndex);
  round.history.push({ type: 'strike', letterIndex });
  return true;
}

/** Restore a previously struck letter by its letterIndex. */
export function restoreLetter(round, letterIndex) {
  if (letterIndex < 0 || letterIndex >= round.totalLetters) return false;
  if (!round.struck.has(letterIndex)) return false;
  round.struck.delete(letterIndex);
  round.history.push({ type: 'restore', letterIndex });
  return true;
}

/** Toggle a letter's struck state; returns 'strike', 'restore', or 'blocked'. */
export function toggleLetter(round, letterIndex) {
  if (round.struck.has(letterIndex)) {
    return restoreLetter(round, letterIndex) ? 'restore' : 'blocked';
  }
  return strikeLetter(round, letterIndex) ? 'strike' : 'blocked';
}

/** Undo the most recent strike or restore action. */
export function undoStrike(round) {
  const last = round.history.pop();
  if (!last) return false;
  if (last.type === 'strike') {
    round.struck.delete(last.letterIndex);
  } else {
    round.struck.add(last.letterIndex);
  }
  return true;
}

/**
 * Split the un-struck letter string into dictionary words via dynamic programming.
 * Minimizes invalid characters first, then maximizes sum(len^2) + theme bonus.
 * Adjacent unmatched characters are merged into a single `{ text, valid: false }` token.
 */
export function parseRemainder(letters, lexicon, theme = '') {
  const n = letters.length;
  if (n === 0) {
    return { letters: '', segments: [], allValid: false, hasTheme: false };
  }

  const dp = new Array(n + 1);
  dp[n] = { invalid: 0, score: 0, step: 0, valid: true };

  for (let i = n - 1; i >= 0; i -= 1) {
    // Fallback: mark single character as invalid
    let best = {
      invalid: dp[i + 1].invalid + 1,
      score: dp[i + 1].score,
      step: 1,
      valid: false,
    };

    const limit = Math.min(lexicon.maxLen, n - i);
    for (let len = 2; len <= limit; len += 1) {
      const sub = letters.slice(i, i + len);
      if (!isWord(lexicon, sub)) continue;
      const next = dp[i + len];
      const candInvalid = next.invalid;
      const candScore = next.score + len * len + (sub === theme ? 500 : 0);
      if (
        candInvalid < best.invalid ||
        (candInvalid === best.invalid && candScore > best.score)
      ) {
        best = {
          invalid: candInvalid,
          score: candScore,
          step: len,
          valid: true,
        };
      }
    }
    dp[i] = best;
  }

  const segments = [];
  let idx = 0;
  while (idx < n) {
    const choice = dp[idx];
    const text = letters.slice(idx, idx + choice.step);
    if (!choice.valid && segments.length > 0 && !segments[segments.length - 1].valid) {
      segments[segments.length - 1].text += text;
    } else {
      segments.push({ text, valid: choice.valid, isTheme: choice.valid && text === theme });
    }
    idx += choice.step;
  }

  const allValid = segments.length > 0 && segments.every((s) => s.valid);
  const hasTheme = includesTheme(segments, theme);
  return { letters, segments, allValid, hasTheme };
}

/** Return true when the parsed segments include the required theme word. */
export function includesTheme(segments, theme) {
  if (!theme) return false;
  const list = Array.isArray(segments) ? segments : segments?.segments ?? [];
  return list.some((s) => s.valid && s.text === theme);
}

/** Compute the score for a legal leftover line. */
export function scoreLine(parsed, theme, strikeShare, streak = 0) {
  if (!parsed.allValid) return 0;
  let base = 0;
  for (const seg of parsed.segments) {
    base += seg.text.length * seg.text.length;
  }
  const themeBonus = includesTheme(parsed, theme) ? SCORE.themeBonus : 0;
  const effBonus = Math.round(Math.max(0, strikeShare - MIN_STRIKE_SHARE) * SCORE.efficiencyScale);
  const streakBonus = streak * SCORE.streakBonus;
  return base + themeBonus + effBonus + streakBonus;
}

/** Compute strike budget and minimum strikes for a column of `totalLetters`. */
export function strikeBounds(totalLetters) {
  return {
    minStrikes: Math.ceil(totalLetters * MIN_STRIKE_SHARE),
    budget: Math.floor(totalLetters * MAX_STRIKE_SHARE),
  };
}
