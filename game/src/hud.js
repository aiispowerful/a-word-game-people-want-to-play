// HUD renderer: score, theme slip, LEFTWORD LINE remainder feedback, action buttons, and rules card.

import { FONTS, PALETTE, WIDTH } from './config.js';
import { canSubmit } from './game.js';
import { roundRectPath } from './render.js';

/** Draw score and streak in the top-right of the masthead. */
export function drawScore(ctx, game) {
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'right';
  ctx.font = `800 18px ${FONTS.mono}`;
  ctx.fillStyle = PALETTE.ink;
  ctx.fillText(`SCORE ${game.score}`, WIDTH - 44, 38);

  ctx.font = `700 12px ${FONTS.mono}`;
  ctx.fillStyle = game.streak > 0 ? PALETTE.green : PALETTE.inkMuted;
  ctx.fillText(`STREAK ${game.streak}  •  BEST ${Math.max(game.best, game.score)}`, WIDTH - 44, 59);
  ctx.textAlign = 'left';
}

/** Draw the pinned Theme Slip on the top-right sidebar. */
export function drawThemeSlip(ctx, game) {
  const x = 808;
  const y = 90;
  const w = 448;
  const h = 112;
  const r = game.round;
  const found = r.parsed && r.parsed.hasTheme;

  roundRectPath(ctx, x, y, w, h, 10);
  ctx.fillStyle = PALETTE.slip;
  ctx.fill();
  ctx.strokeStyle = found ? PALETTE.green : PALETTE.slipBorder;
  ctx.lineWidth = found ? 2.5 : 2;
  ctx.stroke();

  // Header
  ctx.fillStyle = PALETTE.inkMuted;
  ctx.font = `700 12px ${FONTS.mono}`;
  ctx.textBaseline = 'top';
  ctx.fillText("TODAY'S THEME SLIP (MUST APPEAR IN LINE)", x + 18, y + 14);

  // Theme word
  ctx.fillStyle = found ? PALETTE.green : PALETTE.ink;
  ctx.font = `900 28px ${FONTS.serif}`;
  ctx.fillText(r.article.theme.toUpperCase(), x + 18, y + 36);

  // Status pill
  const pillText = found ? '✓ THEME FOUND' : 'MISSING';
  const pillW = found ? 136 : 92;
  roundRectPath(ctx, x + w - pillW - 18, y + 38, pillW, 30, 15);
  ctx.fillStyle = found ? PALETTE.greenSoft : PALETTE.amberSoft;
  ctx.fill();
  ctx.fillStyle = found ? PALETTE.green : PALETTE.amber;
  ctx.font = `800 13px ${FONTS.mono}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(pillText, x + w - pillW / 2 - 18, y + 53);
  ctx.textAlign = 'left';

  // Progress bar for minimum 40% strikes
  const barX = x + 18;
  const barY = y + 82;
  const barW = w - 36;
  const barH = 12;
  roundRectPath(ctx, barX, barY, barW, barH, 6);
  ctx.fillStyle = PALETTE.paperDark;
  ctx.fill();

  const ratio = Math.min(1, r.struck.size / r.budget);
  const minRatio = r.minStrikes / r.budget;
  if (ratio > 0) {
    roundRectPath(ctx, barX, barY, Math.max(8, barW * ratio), barH, 6);
    ctx.fillStyle = r.struck.size >= r.minStrikes ? PALETTE.green : PALETTE.amber;
    ctx.fill();
  }
  // Min strike tick
  const tickX = barX + barW * minRatio;
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(tickX, barY - 3);
  ctx.lineTo(tickX, barY + barH + 3);
  ctx.stroke();
}

/** Draw the LEFTWORD LINE panel at bottom-left with real-time green/red word feedback & action buttons. */
export function drawRemainder(ctx, game, hitboxes) {
  const x = 24;
  const y = 514;
  const w = 766;
  const h = 190;

  roundRectPath(ctx, x, y, w, h, 10);
  ctx.fillStyle = PALETTE.slip;
  ctx.fill();
  ctx.strokeStyle = PALETTE.paperBorder;
  ctx.lineWidth = 2;
  ctx.stroke();

  // Header
  ctx.fillStyle = PALETTE.ink;
  ctx.font = `800 13px ${FONTS.mono}`;
  ctx.textBaseline = 'top';
  ctx.fillText('LEFTWORD LINE — LEFTOVER LETTERS GROUPED INTO WORDS', x + 18, y + 14);

  // Feedback message (if any)
  if (game.feedbackTimer > 0 && game.feedbackText) {
    ctx.textAlign = 'right';
    ctx.fillStyle =
      game.feedbackKind === 'good'
        ? PALETTE.green
        : game.feedbackKind === 'bad'
          ? PALETTE.red
          : PALETTE.inkMuted;
    ctx.font = `700 13px ${FONTS.mono}`;
    ctx.fillText(game.feedbackText, x + w - 18, y + 14);
    ctx.textAlign = 'left';
  }

  // Render DP-parsed segments as tactile word chips
  const parsed = game.round.parsed;
  let sx = x + 18;
  let sy = y + 42;
  const maxSx = x + w - 18;

  if (!parsed || parsed.segments.length === 0) {
    ctx.fillStyle = PALETTE.inkFaint;
    ctx.font = `italic 16px ${FONTS.serif}`;
    ctx.fillText('No leftover letters — restore some letters to form words.', sx, sy + 12);
  } else {
    for (const seg of parsed.segments) {
      const label = seg.text.toUpperCase();
      ctx.font = `800 18px ${FONTS.mono}`;
      const textW = ctx.measureText(label).width;
      const chipW = Math.max(textW + 26, seg.valid ? 52 : 76);
      const chipH = 38;

      if (sx + chipW > maxSx) {
        sx = x + 18;
        sy += 48;
      }
      if (sy + chipH > y + h - 50) break;

      roundRectPath(ctx, sx, sy, chipW, chipH, 6);
      if (seg.isTheme) {
        ctx.fillStyle = 'rgba(27, 122, 67, 0.2)';
        ctx.fill();
        ctx.strokeStyle = PALETTE.green;
        ctx.lineWidth = 2.5;
        ctx.stroke();
      } else if (seg.valid) {
        ctx.fillStyle = PALETTE.greenSoft;
        ctx.fill();
        ctx.strokeStyle = PALETTE.green;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      } else {
        ctx.fillStyle = PALETTE.redSoft;
        ctx.fill();
        ctx.strokeStyle = PALETTE.red;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }

      ctx.fillStyle = seg.valid ? PALETTE.green : PALETTE.red;
      ctx.textBaseline = 'middle';
      ctx.fillText(label, sx + 10, sy + 15);

      ctx.font = `700 10px ${FONTS.mono}`;
      const tag = seg.isTheme ? '★ THEME' : seg.valid ? '✓ WORD' : 'not a word';
      ctx.fillText(tag, sx + 10, sy + 30);

      sx += chipW + 8;
    }
  }

  // Action buttons along bottom of LEFTWORD LINE
  const btnY = y + h - 42;
  const ready = canSubmit(game);
  const buttons = [
    { id: 'submit', label: 'SUBMIT (Enter)', w: 158, primary: true, active: ready },
    { id: 'undo', label: 'UNDO (Z)', w: 106, primary: false, active: game.round.history.length > 0 },
    { id: 'reset', label: 'RESET (R)', w: 112, primary: false, active: true },
    { id: 'rules', label: game.showRules ? 'HIDE RULES (H)' : 'RULES (H)', w: 146, primary: false, active: true },
  ];

  let bx = x + 18;
  for (const b of buttons) {
    roundRectPath(ctx, bx, btnY, b.w, 30, 6);
    if (b.primary) {
      ctx.fillStyle = b.active ? PALETTE.green : PALETTE.inkMuted;
    } else {
      ctx.fillStyle = PALETTE.button;
    }
    ctx.fill();

    ctx.fillStyle = PALETTE.buttonText;
    ctx.font = `700 12px ${FONTS.mono}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(b.label, bx + b.w / 2, btnY + 15);
    ctx.textAlign = 'left';

    hitboxes.buttons.push({ id: b.id, x: bx, y: btnY, w: b.w, h: 30 });
    bx += b.w + 10;
  }
}

/** Draw the How-To-Play rules card (with twist, controls, and worked example) on the right sidebar. */
export function drawRulesCard(ctx, game) {
  if (!game.showRules) return;
  const x = 808;
  const y = 214;
  const w = 448;
  const h = 490;

  roundRectPath(ctx, x, y, w, h, 10);
  ctx.fillStyle = PALETTE.cardBg;
  ctx.fill();
  ctx.strokeStyle = PALETTE.cardBorder;
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = PALETTE.ink;
  ctx.font = `900 18px ${FONTS.serif}`;
  ctx.textBaseline = 'top';
  ctx.fillText('HOW TO PLAY — THE TWIST', x + 18, y + 16);

  // Pitch
  ctx.fillStyle = PALETTE.red;
  ctx.font = `italic 700 14px ${FONTS.serif}`;
  const pitchLines = [
    '“Strike the type. The letters that remain, in order,',
    'must be real words — and include today’s theme.”',
  ];
  ctx.fillText(pitchLines[0], x + 18, y + 46);
  ctx.fillText(pitchLines[1], x + 18, y + 66);

  // Rules
  ctx.fillStyle = PALETTE.ink;
  ctx.font = `600 14px ${FONTS.sans}`;
  const rules = [
    '1. Click any letter (or press Space) to strike it in red ink.',
    '2. Spaces & punctuation vanish: leftover letters join.',
    '3. Every leftover group must turn GREEN (real word).',
    '4. Strike at least 40% of letters & include the THEME.',
  ];
  let ry = y + 98;
  for (const line of rules) {
    ctx.fillText(line, x + 18, ry);
    ry += 28;
  }

  // Worked example box
  const exY = y + 220;
  roundRectPath(ctx, x + 18, exY, w - 36, 106, 8);
  ctx.fillStyle = PALETTE.paper;
  ctx.fill();
  ctx.strokeStyle = PALETTE.paperBorder;
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.fillStyle = PALETTE.inkMuted;
  ctx.font = `800 12px ${FONTS.mono}`;
  ctx.fillText('WORKED EXAMPLE', x + 30, exY + 12);

  ctx.fillStyle = PALETTE.ink;
  ctx.font = `700 16px ${FONTS.serif}`;
  ctx.fillText('“P L A N E T S”  →  strike L, E, S', x + 30, exY + 34);

  // Mini green chip for PANT
  roundRectPath(ctx, x + 30, exY + 62, 118, 30, 6);
  ctx.fillStyle = PALETTE.greenSoft;
  ctx.fill();
  ctx.strokeStyle = PALETTE.green;
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = PALETTE.green;
  ctx.font = `800 15px ${FONTS.mono}`;
  ctx.fillText('PANT ✓', x + 42, exY + 69);

  ctx.fillStyle = PALETTE.inkMuted;
  ctx.font = `600 13px ${FONTS.sans}`;
  ctx.fillText('Leftover letters form a real word!', x + 158, exY + 69);

  // Controls
  const ctrlY = y + 344;
  ctx.fillStyle = PALETTE.ink;
  ctx.font = `800 13px ${FONTS.mono}`;
  ctx.fillText('CONTROLS', x + 18, ctrlY);

  ctx.fillStyle = PALETTE.inkMuted;
  ctx.font = `600 13px ${FONTS.mono}`;
  const controls = [
    'Click / Space : Strike or restore letter',
    'Arrows / Tab  : Move cursor',
    'Z : Undo   •   R : Reset   •   H : Rules',
    'Enter : Submit LEFTWORD LINE',
  ];
  let cy = ctrlY + 24;
  for (const c of controls) {
    ctx.fillText(c, x + 18, cy);
    cy += 24;
  }
}
