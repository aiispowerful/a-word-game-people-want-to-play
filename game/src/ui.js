// Slim editorial banners for title, column clear, fail, and set complete.
// Designed so the newspaper column and LEFTWORD LINE remain visible underneath.

import { FONTS, PALETTE } from './config.js';
import { SCREEN_CLEAR, SCREEN_END, SCREEN_FAIL, SCREEN_TITLE } from './game.js';
import { roundRectPath } from './render.js';

export function drawOverlayBanner(ctx, game, hitboxes) {
  if (game.screen === SCREEN_TITLE) {
    drawBanner(
      ctx,
      hitboxes,
      'LEFTWORD — PRESS PROOF',
      'Strike red ink to carve real words + today’s theme.',
      'START EDITING (Enter)',
      PALETTE.button,
      'start',
    );
  } else if (game.screen === SCREEN_CLEAR) {
    drawBanner(
      ctx,
      hitboxes,
      `COLUMN CLEARED! +${game.round.lastRoundScore} PTS`,
      `Streak ${game.streak} • Theme "${game.round.article.theme.toUpperCase()}" locked in.`,
      'NEXT COLUMN (Enter)',
      PALETTE.green,
      'next',
    );
  } else if (game.screen === SCREEN_FAIL) {
    drawBanner(
      ctx,
      hitboxes,
      'OUT OF INK — NO LEGAL LINE',
      'Undo (Z) to restore letters or Reset (R) the column.',
      'RETRY COLUMN (R)',
      PALETTE.red,
      'reset',
    );
  } else if (game.screen === SCREEN_END) {
    drawBanner(
      ctx,
      hitboxes,
      `FINAL EDITION COMPLETE — ${game.score} PTS`,
      `Streak ${game.streak}/${game.setArticles.length} • Best ${Math.max(game.best, game.score)}`,
      'PLAY NEW SET (Enter)',
      PALETTE.green,
      'restart',
    );
  }
}

function drawBanner(ctx, hitboxes, title, subtitle, btnLabel, accentColor, actionId) {
  const x = 44;
  const y = 440;
  const w = 726;
  const h = 52;

  roundRectPath(ctx, x, y, w, h, 8);
  ctx.fillStyle = '#1f1b18';
  ctx.fill();
  ctx.strokeStyle = accentColor;
  ctx.lineWidth = 2.5;
  ctx.stroke();

  ctx.fillStyle = '#fdfaf2';
  ctx.font = `800 15px ${FONTS.mono}`;
  ctx.textBaseline = 'top';
  ctx.fillText(title, x + 16, y + 8);

  ctx.fillStyle = '#d6cfc2';
  ctx.font = `600 12px ${FONTS.sans}`;
  ctx.fillText(subtitle, x + 16, y + 29);

  const bw = 188;
  const bx = x + w - bw - 12;
  const by = y + 10;
  roundRectPath(ctx, bx, by, bw, 32, 6);
  ctx.fillStyle = accentColor;
  ctx.fill();

  ctx.fillStyle = '#ffffff';
  ctx.font = `800 12px ${FONTS.mono}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(btnLabel, bx + bw / 2, by + 16);
  ctx.textAlign = 'left';

  hitboxes.buttons.push({ id: actionId, x: bx, y: by, w: bw, h: 32 });
}
