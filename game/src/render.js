// Newspaper column renderer: masthead, typeset column, clickable letters, and red ink strikes.

import { FONTS, HEIGHT, PALETTE, WIDTH } from './config.js';

export function roundRectPath(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

/** Draw the desk background, top masthead, and the interactive newspaper column. */
export function drawNewspaper(ctx, game, hitboxes) {
  // Desk backdrop
  const grad = ctx.createLinearGradient(0, 0, 0, HEIGHT);
  grad.addColorStop(0, PALETTE.desk);
  grad.addColorStop(1, PALETTE.deskEdge);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);

  // Subtle desk grain lines
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.03)';
  ctx.lineWidth = 1;
  for (let y = 24; y < HEIGHT; y += 32) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(WIDTH, y);
    ctx.stroke();
  }

  const r = game.round;
  const art = r.article;

  // Masthead bar
  roundRectPath(ctx, 24, 16, WIDTH - 48, 60, 8);
  ctx.fillStyle = PALETTE.paper;
  ctx.fill();
  ctx.strokeStyle = PALETTE.paperBorder;
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.fillStyle = PALETTE.ink;
  ctx.font = `900 28px ${FONTS.serif}`;
  ctx.textBaseline = 'middle';
  const masthead = 'THE DAILY LEFTWORD';
  ctx.fillText(masthead, 44, 46);
  const mastheadW = ctx.measureText(masthead).width;

  // Edition badge
  const edText = `COLUMN ${game.roundIndex + 1} OF ${game.setArticles.length}  •  ${art.section}`;
  ctx.font = `700 13px ${FONTS.mono}`;
  ctx.fillStyle = PALETTE.inkMuted;
  ctx.fillText(edText, 44 + mastheadW + 28, 47);

  // Newspaper column sheet
  const shakeX = game.shakeTimer > 0 ? Math.sin(game.shakeTimer * 55) * 4 : 0;
  const colX = 24 + shakeX;
  const colY = 90;
  const colW = 766;
  const colH = 410;

  roundRectPath(ctx, colX, colY, colW, colH, 10);
  ctx.fillStyle = PALETTE.paper;
  ctx.fill();
  ctx.strokeStyle = PALETTE.paperBorder;
  ctx.lineWidth = 2;
  ctx.stroke();

  // Inner editorial double rule
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(colX + 22, colY + 18);
  ctx.lineTo(colX + colW - 22, colY + 18);
  ctx.stroke();

  // Headline & byline
  ctx.fillStyle = PALETTE.ink;
  ctx.font = `800 22px ${FONTS.serif}`;
  ctx.textBaseline = 'top';
  ctx.fillText(art.headline, colX + 24, colY + 28);

  ctx.fillStyle = PALETTE.inkMuted;
  ctx.font = `italic 14px ${FONTS.serif}`;
  ctx.fillText(art.byline, colX + 24, colY + 58);

  // Strike meter on the right of byline
  const struckCount = r.struck.size;
  const pct = Math.round((struckCount / r.totalLetters) * 100);
  const metMin = struckCount >= r.minStrikes;
  ctx.font = `700 13px ${FONTS.mono}`;
  ctx.fillStyle = metMin ? PALETTE.green : PALETTE.amber;
  ctx.textAlign = 'right';
  ctx.fillText(
    `STRUCK ${struckCount}/${r.budget} (${pct}% • MIN ${r.minStrikes})`,
    colX + colW - 24,
    colY + 59,
  );
  ctx.textAlign = 'left';

  ctx.strokeStyle = PALETTE.paperBorder;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(colX + 22, colY + 84);
  ctx.lineTo(colX + colW - 22, colY + 84);
  ctx.stroke();

  // Typeset interactive letter grid (word-wrapped cleanly)
  const startX = colX + 28;
  const maxX = colX + colW - 28;
  const lineH = 44;
  let cx = startX;
  let cy = colY + 102;

  ctx.font = `700 23px ${FONTS.serif}`;
  ctx.textBaseline = 'middle';

  // Group tokens into space-separated words so words don't split across lines
  const words = [];
  let cur = [];
  for (const tok of r.tokens) {
    if (tok.char === ' ') {
      if (cur.length) words.push(cur);
      words.push([tok]);
      cur = [];
    } else {
      cur.push(tok);
    }
  }
  if (cur.length) words.push(cur);

  const cellW = 20;
  const punctW = 11;
  const spaceW = 14;

  for (const group of words) {
    if (group.length === 1 && group[0].char === ' ') {
      cx += spaceW;
      continue;
    }
    let gw = 0;
    for (const tok of group) gw += tok.isLetter ? cellW : punctW;
    if (cx + gw > maxX && cx > startX) {
      cx = startX;
      cy += lineH;
    }

    for (const tok of group) {
      const w = tok.isLetter ? cellW : punctW;
      if (tok.isLetter) {
        const isStruck = r.struck.has(tok.letterIndex);
        const isCursor = game.cursor === tok.letterIndex;
        const isHover = game.hoverLetter === tok.letterIndex;

        const bx = cx;
        const by = cy - 16;
        const bh = 34;

        hitboxes.letters.push({
          letterIndex: tok.letterIndex,
          x: bx,
          y: by,
          w,
          h: bh,
        });

        if (isStruck) {
          ctx.fillStyle = PALETTE.redSoft;
          roundRectPath(ctx, bx + 1, by + 2, w - 2, bh - 4, 4);
          ctx.fill();
        } else if (isHover) {
          ctx.fillStyle = PALETTE.cursorSoft;
          roundRectPath(ctx, bx + 1, by + 2, w - 2, bh - 4, 4);
          ctx.fill();
        }

        if (isCursor) {
          ctx.strokeStyle = PALETTE.cursor;
          ctx.lineWidth = 2;
          roundRectPath(ctx, bx + 1, by + 1, w - 2, bh - 2, 4);
          ctx.stroke();
        }

        ctx.fillStyle = isStruck ? 'rgba(27, 25, 23, 0.32)' : PALETTE.ink;
        ctx.textAlign = 'center';
        ctx.fillText(tok.char, bx + w / 2, cy + 1);
        ctx.textAlign = 'left';

        if (isStruck) {
          ctx.strokeStyle = PALETTE.redLine;
          ctx.lineWidth = 2.6;
          ctx.beginPath();
          ctx.moveTo(bx + 3, by + bh - 7);
          ctx.lineTo(bx + w - 3, by + 7);
          ctx.moveTo(bx + 2, cy + 1);
          ctx.lineTo(bx + w - 2, cy + 1);
          ctx.stroke();
        }
      } else {
        ctx.fillStyle = PALETTE.inkMuted;
        ctx.textAlign = 'center';
        ctx.fillText(tok.char, cx + w / 2, cy + 1);
        ctx.textAlign = 'left';
      }
      cx += w;
    }
  }

  // Subtle column footer note
  ctx.fillStyle = PALETTE.inkFaint;
  ctx.font = `600 12px ${FONTS.mono}`;
  ctx.fillText('SPACES & PUNCTUATION DO NOT BREAK WORDS — LEFTOVER LETTERS JOIN IN ORDER', colX + 24, colY + colH - 20);
}
