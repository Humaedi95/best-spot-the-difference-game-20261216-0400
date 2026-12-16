// Twin Lanterns — small canvas drawing helpers shared by every scene painter.
"use strict";
const W = 560, H = 420;

function skyGradient(ctx, stops) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  for (const [at, color] of stops) g.addColorStop(at, color);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
}
function circle(ctx, x, y, r, color) {
  ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
}
function ellipse(ctx, x, y, rx, ry, color) {
  ctx.fillStyle = color; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); ctx.fill();
}
function rect(ctx, x, y, w, h, color) { ctx.fillStyle = color; ctx.fillRect(x, y, w, h); }
function roundRect(ctx, x, y, w, h, r, color) {
  ctx.fillStyle = color; ctx.beginPath();
  ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); ctx.fill();
}
function poly(ctx, points, color) {
  ctx.fillStyle = color; ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath(); ctx.fill();
}
function line(ctx, x1, y1, x2, y2, color, width) {
  ctx.strokeStyle = color; ctx.lineWidth = width || 2; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
}
function cloud(ctx, x, y, s, color) {
  ellipse(ctx, x, y, 34 * s, 15 * s, color);
  ellipse(ctx, x - 24 * s, y + 5 * s, 24 * s, 11 * s, color);
  ellipse(ctx, x + 26 * s, y + 5 * s, 26 * s, 12 * s, color);
  ellipse(ctx, x + 2 * s, y - 9 * s, 24 * s, 13 * s, color);
}
function bird(ctx, x, y, s, color) {
  ctx.strokeStyle = color; ctx.lineWidth = 2.4 * s; ctx.lineCap = "round";
  ctx.beginPath(); ctx.arc(x - 8 * s, y, 8 * s, Math.PI * 1.15, Math.PI * 1.95); ctx.stroke();
  ctx.beginPath(); ctx.arc(x + 8 * s, y, 8 * s, Math.PI * 1.05, Math.PI * 1.85); ctx.stroke();
}
function star(ctx, x, y, r, color) {
  ctx.fillStyle = color; ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 ? r * 0.45 : r, a = -Math.PI / 2 + i * Math.PI / 5;
    const px = x + Math.cos(a) * rad, py = y + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath(); ctx.fill();
}
function tree(ctx, x, y, s, leaf, trunk) {
  rect(ctx, x - 4 * s, y - 34 * s, 8 * s, 36 * s, trunk || "#6b4423");
  circle(ctx, x, y - 58 * s, 27 * s, leaf);
  circle(ctx, x - 22 * s, y - 42 * s, 19 * s, leaf);
  circle(ctx, x + 22 * s, y - 42 * s, 19 * s, leaf);
  circle(ctx, x - 8 * s, y - 66 * s, 7 * s, "#ffffff33");
}
function pineTree(ctx, x, y, s, color) {
  rect(ctx, x - 3 * s, y - 14 * s, 6 * s, 16 * s, "#5a3a1e");
  poly(ctx, [[x, y - 92 * s], [x - 24 * s, y - 44 * s], [x + 24 * s, y - 44 * s]], color);
  poly(ctx, [[x, y - 72 * s], [x - 28 * s, y - 20 * s], [x + 28 * s, y - 20 * s]], color);
  poly(ctx, [[x, y - 52 * s], [x - 31 * s, y - 2 * s], [x + 31 * s, y - 2 * s]], color);
}
function house(ctx, x, y, w, h, wall, roof, litWindows) {
  rect(ctx, x, y - h, w, h, wall);
  poly(ctx, [[x - 8, y - h], [x + w / 2, y - h - w * 0.42], [x + w + 8, y - h]], roof);
  rect(ctx, x + w / 2 - 9, y - 34, 18, 34, "#5a3a1e");
  circle(ctx, x + w / 2 + 5, y - 17, 2.2, "#ffd98a");
  const win = litWindows ? "#ffd98a" : "#bfe3f2";
  rect(ctx, x + 10, y - h + 16, 16, 16, win); rect(ctx, x + w - 26, y - h + 16, 16, 16, win);
  line(ctx, x + 18, y - h + 16, x + 18, y - h + 32, "#00000033", 2);
  line(ctx, x + w - 18, y - h + 16, x + w - 18, y - h + 32, "#00000033", 2);
}
function lantern(ctx, x, y, r, color) {
  line(ctx, x, y - r - 14, x, y - r, "#00000055", 2);
  const glow = ctx.createRadialGradient(x, y, 2, x, y, r * 2.6);
  glow.addColorStop(0, color + "aa"); glow.addColorStop(1, color + "00");
  ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(x, y, r * 2.6, 0, Math.PI * 2); ctx.fill();
  ellipse(ctx, x, y, r * 0.82, r, color);
  ctx.strokeStyle = "#00000030"; ctx.lineWidth = 1.4;
  for (const k of [-0.45, 0, 0.45]) {
    ctx.beginPath(); ctx.ellipse(x, y, Math.abs(r * 0.82 * (1 - Math.abs(k))) + 1, r, 0, 0, Math.PI * 2); ctx.stroke();
  }
  rect(ctx, x - r * 0.42, y - r - 4, r * 0.84, 5, "#8a5a12");
  rect(ctx, x - r * 0.42, y + r - 1, r * 0.84, 5, "#8a5a12");
  line(ctx, x, y + r + 4, x, y + r + 13, "#e0a83c", 3);
}
function boat(ctx, x, y, s, hull, sail) {
  poly(ctx, [[x - 44 * s, y], [x + 44 * s, y], [x + 30 * s, y + 18 * s], [x - 30 * s, y + 18 * s]], hull);
  rect(ctx, x - 44 * s, y - 5 * s, 88 * s, 6 * s, "#00000026");
  line(ctx, x, y, x, y - 66 * s, "#5a3a1e", 4 * s);
  poly(ctx, [[x + 4 * s, y - 64 * s], [x + 4 * s, y - 6 * s], [x + 38 * s, y - 6 * s]], sail);
  poly(ctx, [[x - 4 * s, y - 56 * s], [x - 4 * s, y - 6 * s], [x - 30 * s, y - 6 * s]], "#fff7e8");
}
function flower(ctx, x, y, petal) {
  for (let i = 0; i < 5; i++) {
    const a = i * Math.PI * 2 / 5 - Math.PI / 2;
    circle(ctx, x + Math.cos(a) * 6, y + Math.sin(a) * 6, 5, petal);
  }
  circle(ctx, x, y, 4, "#ffd23c");
}
function cat(ctx, x, y, s, fur) {
  ellipse(ctx, x, y, 20 * s, 13 * s, fur);                 // body
  circle(ctx, x + 18 * s, y - 11 * s, 11 * s, fur);        // head
  poly(ctx, [[x + 10 * s, y - 19 * s], [x + 13 * s, y - 30 * s], [x + 19 * s, y - 20 * s]], fur);
  poly(ctx, [[x + 21 * s, y - 21 * s], [x + 27 * s, y - 30 * s], [x + 29 * s, y - 18 * s]], fur);
  ctx.strokeStyle = fur; ctx.lineWidth = 6 * s; ctx.lineCap = "round";
  ctx.beginPath(); ctx.arc(x - 22 * s, y - 8 * s, 12 * s, Math.PI * 0.4, Math.PI * 1.5); ctx.stroke();
  circle(ctx, x + 21 * s, y - 12 * s, 1.8 * s, "#222"); circle(ctx, x + 27 * s, y - 12 * s, 1.8 * s, "#222");
  poly(ctx, [[x + 23 * s, y - 8 * s], [x + 26 * s, y - 8 * s], [x + 24.5 * s, y - 5.5 * s]], "#ff9db0");
  rect(ctx, x - 12 * s, y + 8 * s, 7 * s, 10 * s, fur); rect(ctx, x + 8 * s, y + 8 * s, 7 * s, 10 * s, fur);
}
function deterministicStars(ctx, count, color, maxY) {
  let seed = 1234567;
  const rand = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
  for (let i = 0; i < count; i++) circle(ctx, rand() * W, rand() * (maxY || 200), 1 + rand() * 1.8, color);
}
