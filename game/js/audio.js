// Twin Lanterns — tiny WebAudio sound effects, no audio files needed.
"use strict";
const SoundFX = (() => {
  let ctx = null, enabled = true;
  function ensure() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) ctx = new AC();
    }
    if (ctx && ctx.state === "suspended") ctx.resume();
    return ctx;
  }
  function tone(freq, start, dur, type, gain) {
    const ac = ensure(); if (!ac || !enabled) return;
    const osc = ac.createOscillator(), g = ac.createGain();
    osc.type = type || "sine"; osc.frequency.value = freq;
    const t = ac.currentTime + start;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(gain || 0.16, t + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g).connect(ac.destination);
    osc.start(t); osc.stop(t + dur + 0.05);
  }
  return {
    get enabled() { return enabled; },
    toggle() { enabled = !enabled; if (enabled) this.click(); return enabled; },
    unlock() { ensure(); },
    found(combo) { // cheerful two-note chime, rises with the combo
      const base = 660 * Math.pow(1.059, Math.min(combo - 1, 7));
      tone(base, 0, 0.22, "sine", 0.18); tone(base * 1.5, 0.09, 0.3, "sine", 0.18);
      tone(base * 2, 0.18, 0.34, "triangle", 0.1);
    },
    wrong() { tone(160, 0, 0.22, "sawtooth", 0.07); tone(118, 0.05, 0.26, "sawtooth", 0.07); },
    hint() { tone(1046, 0, 0.16, "triangle", 0.12); tone(1318, 0.11, 0.22, "triangle", 0.12); },
    click() { tone(880, 0, 0.07, "triangle", 0.08); },
    tick() { tone(1200, 0, 0.05, "square", 0.035); },
    win() { [523, 659, 784, 1046, 1318].forEach((f, i) => tone(f, i * 0.13, 0.42, "triangle", 0.16)); },
    lose() { [392, 330, 262].forEach((f, i) => tone(f, i * 0.18, 0.4, "triangle", 0.13)); },
  };
})();
