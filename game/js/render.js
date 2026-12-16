// Twin Lanterns — panel rendering: scene, found markers, hint pulse,
// wrong-click crosses and celebration particles, all on requestAnimationFrame.
"use strict";
const Renderer = (() => {
  const left = document.getElementById("canvas-left");
  const right = document.getElementById("canvas-right");
  const lctx = left.getContext("2d"), rctx = right.getContext("2d");
  let particles = [], crosses = [], rings = [];

  function burst(x, y) {
    const cols = ["#52e6a8", "#ffd23c", "#ff9db0", "#7ec8e3", "#ffffff"];
    for (let i = 0; i < 26; i++) {
      const a = Math.random() * Math.PI * 2, sp = 0.6 + Math.random() * 2.6;
      particles.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 1.2,
        life: 1, decay: 0.016 + Math.random() * 0.02, r: 2 + Math.random() * 3.4,
        color: cols[i % cols.length] });
    }
    rings.push({ x, y, r: 8, life: 1 });
  }
  function wrongMark(x, y) { crosses.push({ x, y, life: 1 }); }

  function drawMarker(ctx, d, now, index) {
    const pulse = 1 + Math.sin(now / 260 + index) * 0.045;
    const r = (d.r * 0.82 + 6) * pulse;
    ctx.save();
    ctx.strokeStyle = "#00000055"; ctx.lineWidth = 7;
    ctx.beginPath(); ctx.arc(d.x, d.y, r, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = "#52e6a8"; ctx.lineWidth = 4.5;
    ctx.beginPath(); ctx.arc(d.x, d.y, r, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1.8; ctx.setLineDash([7, 6]);
    ctx.beginPath(); ctx.arc(d.x, d.y, r - 5, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]);
    // little check badge at the top-right of the ring
    const bx = d.x + r * 0.72, by = d.y - r * 0.72;
    circle(ctx, bx, by, 11, "#52e6a8");
    ctx.strokeStyle = "#0b3d28"; ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.lineJoin = "round";
    ctx.beginPath(); ctx.moveTo(bx - 5, by); ctx.lineTo(bx - 1.5, by + 4); ctx.lineTo(bx + 5.5, by - 4.5); ctx.stroke();
    ctx.restore();
  }
  function drawHint(ctx, d, now) {
    const phase = (now % 1100) / 1100;
    for (let i = 0; i < 2; i++) {
      const p = (phase + i * 0.5) % 1;
      ctx.strokeStyle = "rgba(255,210,60," + (0.95 * (1 - p)).toFixed(3) + ")";
      ctx.lineWidth = 5 - p * 3;
      ctx.beginPath(); ctx.arc(d.x, d.y, 14 + p * 58, 0, Math.PI * 2); ctx.stroke();
    }
    star(ctx, d.x, d.y - 52 - Math.sin(now / 200) * 5, 13, "#ffd23c");
  }
  function drawCross(ctx, c) {
    ctx.save(); ctx.globalAlpha = Math.max(c.life, 0);
    ctx.strokeStyle = "#ff4757"; ctx.lineWidth = 6; ctx.lineCap = "round";
    const s = 15;
    ctx.beginPath();
    ctx.moveTo(c.x - s, c.y - s); ctx.lineTo(c.x + s, c.y + s);
    ctx.moveTo(c.x + s, c.y - s); ctx.lineTo(c.x - s, c.y + s);
    ctx.stroke(); ctx.restore();
  }
  function stepFx(ctx) {
    for (const ring of rings) {
      ctx.save(); ctx.globalAlpha = ring.life * 0.8;
      ctx.strokeStyle = "#52e6a8"; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(ring.x, ring.y, ring.r, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
      ring.r += 2.6; ring.life -= 0.035;
    }
    rings = rings.filter((r) => r.life > 0);
    for (const p of particles) {
      ctx.save(); ctx.globalAlpha = Math.max(p.life, 0);
      circle(ctx, p.x, p.y, p.r, p.color); ctx.restore();
      p.x += p.vx; p.y += p.vy; p.vy += 0.07; p.life -= p.decay;
    }
    particles = particles.filter((p) => p.life > 0);
    for (const c of crosses) { drawCross(ctx, c); c.life -= 0.028; }
    crosses = crosses.filter((c) => c.life > 0);
  }

  // state: { level, found:Set<id>, hintId, shakeUntil }
  function draw(state, now) {
    const level = LEVELS[state.level];
    const all = new Set(level.diffs.map((d) => d.id));
    const shaking = now < state.shakeUntil;
    const dx = shaking ? Math.sin(now / 18) * 5 : 0;
    for (const [ctx, changed] of [[lctx, new Set()], [rctx, all]]) {
      ctx.save();
      ctx.clearRect(0, 0, W, H);
      ctx.translate(dx, 0);
      level.paint(ctx, changed);
      level.diffs.forEach((d, i) => { if (state.found.has(d.id)) drawMarker(ctx, d, now, i); });
      if (state.hintId) {
        const d = level.diffs.find((v) => v.id === state.hintId);
        if (d && !state.found.has(d.id)) drawHint(ctx, d, now);
      }
      stepFx(ctx);
      ctx.restore();
    }
  }
  return { draw, burst, wrongMark, left, right };
})();
