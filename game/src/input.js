// Keyboard and mouse input handler mapped to the 1280x720 logical playfield.

import { HEIGHT, WIDTH } from './config.js';
import {
  advanceRound,
  handleLetterToggle,
  handleUndo,
  moveCursor,
  resetColumn,
  SCREEN_CLEAR,
  SCREEN_END,
  SCREEN_FAIL,
  SCREEN_PLAY,
  SCREEN_TITLE,
  submitRemainder,
  toggleRules,
} from './game.js';

export function attachInput(canvas, game, hitboxes, audio, announce) {
  function toLogical(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((clientX - rect.left) / rect.width) * WIDTH,
      y: ((clientY - rect.top) / rect.height) * HEIGHT,
    };
  }

  function findHit(list, x, y) {
    for (let i = list.length - 1; i >= 0; i -= 1) {
      const b = list[i];
      if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) return b;
    }
    return null;
  }

  function triggerButton(id) {
    if (id === 'start' && game.screen === SCREEN_TITLE) {
      game.screen = SCREEN_PLAY;
      announce('Editing column. Strike letters in red ink.');
    } else if (id === 'submit') {
      const res = submitRemainder(game);
      if (res.ok) {
        if (game.screen === SCREEN_END) audio.playWin();
        else audio.playAccept();
        announce(`Cleared! Plus ${res.points} points.`);
      } else {
        audio.playReject();
        announce(game.feedbackText);
      }
    } else if (id === 'undo') {
      if (handleUndo(game)) audio.playRestore();
    } else if (id === 'reset') {
      resetColumn(game);
      audio.playRestore();
      announce('Column reset.');
    } else if (id === 'rules') {
      toggleRules(game);
    } else if (id === 'next' || id === 'restart') {
      advanceRound(game);
      audio.playRestore();
      announce(`Column ${game.roundIndex + 1}. Theme: ${game.round.article.theme}.`);
    }
  }

  canvas.addEventListener('mousemove', (e) => {
    const pt = toLogical(e.clientX, e.clientY);
    const letter = findHit(hitboxes.letters, pt.x, pt.y);
    const btn = findHit(hitboxes.buttons, pt.x, pt.y);
    game.hoverLetter = letter ? letter.letterIndex : -1;
    canvas.style.cursor = letter || btn ? 'pointer' : 'default';
  });

  canvas.addEventListener('mousedown', (e) => {
    if (e.button !== 0) return;
    const pt = toLogical(e.clientX, e.clientY);
    const btn = findHit(hitboxes.buttons, pt.x, pt.y);
    if (btn) {
      triggerButton(btn.id);
      return;
    }
    if (game.screen === SCREEN_TITLE) {
      game.screen = SCREEN_PLAY;
    }
    const letter = findHit(hitboxes.letters, pt.x, pt.y);
    if (letter) {
      const res = handleLetterToggle(game, letter.letterIndex);
      if (res === 'strike') audio.playStrike();
      else if (res === 'restore') audio.playRestore();
      else if (res === 'blocked') audio.playReject();
    }
  });

  window.addEventListener('keydown', (e) => {
    const key = e.key;
    if (key === 'ArrowRight' || key === 'Tab') {
      e.preventDefault();
      moveCursor(game, 1);
    } else if (key === 'ArrowLeft') {
      e.preventDefault();
      moveCursor(game, -1);
    } else if (key === 'ArrowDown') {
      e.preventDefault();
      moveCursor(game, 18);
    } else if (key === 'ArrowUp') {
      e.preventDefault();
      moveCursor(game, -18);
    } else if (key === ' ') {
      e.preventDefault();
      if (game.screen === SCREEN_TITLE) {
        game.screen = SCREEN_PLAY;
        return;
      }
      const res = handleLetterToggle(game, game.cursor);
      if (res === 'strike') audio.playStrike();
      else if (res === 'restore') audio.playRestore();
      else if (res === 'blocked') audio.playReject();
    } else if (key === 'z' || key === 'Z') {
      if (handleUndo(game)) audio.playRestore();
    } else if (key === 'r' || key === 'R') {
      triggerButton('reset');
    } else if (key === 'h' || key === 'H') {
      triggerButton('rules');
    } else if (key === 'Enter') {
      e.preventDefault();
      if (game.screen === SCREEN_TITLE) triggerButton('start');
      else if (game.screen === SCREEN_PLAY) triggerButton('submit');
      else if (game.screen === SCREEN_CLEAR) triggerButton('next');
      else if (game.screen === SCREEN_END) triggerButton('restart');
      else if (game.screen === SCREEN_FAIL) triggerButton('reset');
    }
  });
}
