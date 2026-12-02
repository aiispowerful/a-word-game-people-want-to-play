// Deterministic scene staging for ?shot=play|how|clear|end&seed=7.

import {
  advanceRound,
  carveTargetWords,
  SCREEN_PLAY,
  submitRemainder,
} from './game.js';

export function stageShot(name, game) {
  if (name === 'how') {
    game.screen = SCREEN_PLAY;
    game.showRules = true;
    // Partial carve showing both red strikes and green/red feedback while highlighting rules card
    carveTargetWords(game, game.round.article.targetWords, 12);
    game.score = 180;
    game.best = 320;
    return;
  }

  if (name === 'clear') {
    game.screen = SCREEN_PLAY;
    game.showRules = true;
    carveTargetWords(game, game.round.article.targetWords, 0);
    submitRemainder(game);
    game.best = Math.max(game.best, game.score);
    return;
  }

  if (name === 'end') {
    game.screen = SCREEN_PLAY;
    game.showRules = true;
    const total = game.setArticles.length;
    for (let i = 0; i < total; i += 1) {
      carveTargetWords(game, game.round.article.targetWords, 0);
      submitRemainder(game);
      if (i + 1 < total) advanceRound(game);
    }
    game.best = Math.max(game.best, game.score);
    return;
  }

  // Default: 'play' cover shot — mid-column carve with rules card, theme slip, and green+red feedback
  game.screen = SCREEN_PLAY;
  game.showRules = true;
  carveTargetWords(game, game.round.article.targetWords, 4);
  game.score = 215;
  game.streak = 1;
  game.best = 430;
}
