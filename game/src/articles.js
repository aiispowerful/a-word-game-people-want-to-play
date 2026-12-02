// Offline newspaper passage loader and seeded column picker.

import articlesData from '../data/articles.json' with { type: 'json' };

/** Return the bundled original newspaper columns. */
export function loadArticles() {
  return articlesData.map((art) => ({ ...art }));
}

/** Pick a deterministic sequence of `count` distinct articles using `rng`. */
export function pickArticleSet(articles, rng, count = 3) {
  const pool = articles.slice();
  for (let i = pool.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = pool[i];
    pool[i] = pool[j];
    pool[j] = tmp;
  }
  return pool.slice(0, Math.min(count, pool.length));
}

/**
 * Tokenize a passage into displayable characters, tracking which indices are A-Z letters.
 * Spaces and punctuation are preserved for typesetting but ignored in the LEFTWORD LINE.
 */
export function tokenizePassage(text) {
  const tokens = [];
  let letterIndex = 0;
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    const isLetter = /^[a-zA-Z]$/.test(ch);
    tokens.push({
      index: i,
      char: ch,
      lower: isLetter ? ch.toLowerCase() : '',
      isLetter,
      letterIndex: isLetter ? letterIndex : -1,
    });
    if (isLetter) letterIndex += 1;
  }
  return { tokens, totalLetters: letterIndex };
}
