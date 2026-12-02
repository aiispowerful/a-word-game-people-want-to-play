// Procedural WebAudio sound effects for ink strikes, restores, word accept, reject, and win.

export function createAudio() {
  let ctx = null;

  function ensure() {
    if (!ctx && typeof window !== 'undefined') {
      const Ctor = window.AudioContext || window.webkitAudioContext;
      if (Ctor) ctx = new Ctor();
    }
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function tone(freq, duration, type = 'triangle', gainVal = 0.08, delay = 0) {
    const ac = ensure();
    if (!ac) return;
    const now = ac.currentTime + delay;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainVal, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  return {
    playStrike() {
      tone(210, 0.06, 'triangle', 0.09);
    },
    playRestore() {
      tone(340, 0.07, 'sine', 0.07);
    },
    playAccept() {
      tone(440, 0.12, 'triangle', 0.09, 0);
      tone(554, 0.14, 'triangle', 0.09, 0.07);
      tone(659, 0.18, 'triangle', 0.1, 0.14);
    },
    playReject() {
      tone(175, 0.14, 'sawtooth', 0.06, 0);
      tone(145, 0.16, 'sawtooth', 0.06, 0.08);
    },
    playWin() {
      tone(523.25, 0.14, 'triangle', 0.09, 0);
      tone(659.25, 0.14, 'triangle', 0.09, 0.09);
      tone(783.99, 0.16, 'triangle', 0.1, 0.18);
      tone(1046.5, 0.26, 'triangle', 0.11, 0.28);
    },
  };
}
