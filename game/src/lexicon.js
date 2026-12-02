// Offline lexicon loader and constant-time word lookup over the bundled word list.

import wordsData from '../data/words.json' with { type: 'json' };

/**
 * Build a lexicon index from an array of lowercase ASCII words.
 * Tracks maxWordLen so the DP remainder parser only tests bounded substrings.
 */
export function createLexicon(words = wordsData) {
  const set = new Set();
  let maxLen = 2;
  for (const raw of words) {
    const w = String(raw).toLowerCase();
    if (w.length >= 2) {
      set.add(w);
      if (w.length > maxLen) maxLen = w.length;
    }
  }
  return { set, maxLen, size: set.size };
}

/** Return true when `word` exists in the bundled dictionary. */
export function isWord(lexicon, word) {
  if (!word || word.length < 2) return false;
  return lexicon.set.has(word.toLowerCase());
}
