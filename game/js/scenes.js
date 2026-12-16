// Twin Lanterns — four original canvas scenes. Each painter draws the same
// picture twice; the right panel passes the set of difference ids that are
// "changed", so every difference is defined once, in one place.
"use strict";

/* ---------- Level 1 · Pelabuhan Fajar (harbour at dawn) ---------- */
function paintHarbour(ctx, changed) {
  const has = (id) => changed.has(id);
  skyGradient(ctx, [[0, "#7ec8e3"], [0.45, "#bfe8f2"], [0.68, "#ffe3b3"], [1, "#ffd9a0"]]);
  // sun with rays
  const sunColor = has("sun-color") ? "#ff6b81" : "#ffb340";
  circle(ctx, 468, 74, 52, sunColor + "44"); circle(ctx, 468, 74, 36, sunColor);
  circle(ctx, 468, 74, 28, "#ffe9a8");
  cloud(ctx, 120, 62, 1.05, "#ffffff"); cloud(ctx, 300, 44, 0.8, "#ffffffdd");
  cloud(ctx, 395, 118, 0.65, "#ffffffbb");
  bird(ctx, 205, 92, 1, "#33506b"); bird(ctx, 248, 74, 0.8, "#33506b");
  if (has("extra-bird")) bird(ctx, 302, 104, 1.05, "#33506b");
  // distant headland + shore
  poly(ctx, [[0, 252], [120, 196], [260, 240], [380, 210], [560, 248], [560, 282], [0, 282]], "#7fb069");
  poly(ctx, [[0, 252], [120, 196], [200, 226], [0, 272]], "#679c55");
  rect(ctx, 0, 262, W, 18, "#e8cf9f");
  // lighthouse on the left rocks
  poly(ctx, [[8, 282], [44, 252], [92, 252], [112, 282]], "#8d99ae");
  const stripe = has("lighthouse-stripe") ? "#2a9d8f" : "#e63946";
  for (let i = 0; i < 4; i++) rect(ctx, 52, 168 + i * 22, 34, 22, i % 2 ? "#fff7e8" : stripe);
  poly(ctx, [[46, 168], [69, 140], [92, 168]], "#264653");
  rect(ctx, 60, 148, 18, 16, "#ffd23c"); circle(ctx, 69, 156, 5, "#fff3b0");
  rect(ctx, 63, 232, 12, 24, "#264653");
  // shore houses
  house(ctx, 150, 266, 74, 58, "#fff1d6", "#c96f4a", false);
  house(ctx, 310, 268, 84, 66, "#ffe8ec", has("roof-color") ? "#7b5ea7" : "#c93a3a", false);
  house(ctx, 448, 266, 70, 54, "#e3f2fd", "#2a7f9e", false);
  tree(ctx, 268, 268, 0.85, "#3e8914"); tree(ctx, 428, 270, 0.7, "#57a639");
  // sea
  const sea = ctx.createLinearGradient(0, 280, 0, H);
  sea.addColorStop(0, "#2a9d8f"); sea.addColorStop(1, "#14666e");
  ctx.fillStyle = sea; ctx.fillRect(0, 280, W, H - 280);
  ctx.strokeStyle = "#ffffff55"; ctx.lineWidth = 2.4; ctx.lineCap = "round";
  let seed = 987654;
  const rand = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
  for (let i = 0; i < 34; i++) {
    const x = 16 + rand() * 520, y = 292 + rand() * 112, len = 14 + rand() * 26;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + len, y); ctx.stroke();
  }
  ellipse(ctx, 468, 322, 42, 7, "#ffb34055"); ellipse(ctx, 468, 344, 30, 5, "#ffb34044");
  boat(ctx, 168, 332, 1.05, "#8a4b2a", has("sail-color") ? "#12b5a5" : "#fff7e8");
  boat(ctx, 372, 356, 0.72, "#264653", "#ffd23c");
  // buoy
  const buoy = has("buoy-color") ? "#37d67a" : "#e63946";
  poly(ctx, [[452, 318], [470, 318], [465, 342], [457, 342]], buoy);
  rect(ctx, 452, 326, 18, 6, "#fff7e8"); circle(ctx, 461, 312, 5, buoy);
  ellipse(ctx, 461, 346, 20, 4, "#ffffff44");
  // foreground dock
  rect(ctx, 0, 392, 210, 10, "#8a5a33");
  for (let x = 14; x < 205; x += 38) rect(ctx, x, 392, 8, 28, "#6b4423");
  rect(ctx, 30, 366, 34, 26, "#c96f4a"); rect(ctx, 30, 366, 34, 6, "#a8542f");
  circle(ctx, 92, 384, 11, "#e63946"); circle(ctx, 92, 384, 6, "#fff7e8");
}

/* ---------- Level 2 · Pasar Malam (night market) ---------- */
function marketStall(ctx, x, awningA, awningB, goods) {
  rect(ctx, x, 238, 118, 96, "#5a3a5e");
  rect(ctx, x + 8, 262, 102, 10, "#8a5a33");
  for (let i = 0; i < 6; i++) poly(ctx, [[x - 6 + i * 22, 238], [x + 16 + i * 22, 238], [x + 5 + i * 22, 204]], i % 2 ? awningB : awningA);
  rect(ctx, x + 4, 238, 6, 96, "#3d2742"); rect(ctx, x + 108, 238, 6, 96, "#3d2742");
  goods(ctx, x);
}
function paintNightMarket(ctx, changed) {
  const has = (id) => changed.has(id);
  skyGradient(ctx, [[0, "#171233"], [0.6, "#2b1b4d"], [1, "#3d2458"]]);
  deterministicStars(ctx, 90, "#ffe9a8", 190);
  // moon: crescent on the left, full on the right
  circle(ctx, 76, 68, 30, "#ffe9a8");
  if (!has("full-moon")) circle(ctx, 94, 58, 26, "#1d1540");
  circle(ctx, 66, 58, 5, "#e8cf9f66"); circle(ctx, 84, 80, 4, "#e8cf9f55");
  // rooftops behind the stalls
  poly(ctx, [[0, 210], [70, 160], [150, 210]], "#241640");
  poly(ctx, [[390, 212], [470, 152], [560, 212]], "#241640");
  rect(ctx, 0, 205, W, 30, "#241640");
  rect(ctx, 452, 176, 18, 20, has("dark-window") ? "#3d3455" : "#ffd98a");
  rect(ctx, 492, 186, 16, 18, "#ffd98a"); rect(ctx, 42, 184, 16, 18, "#ffd98a");
  // strings of lanterns
  const stringCols = ["#ffb340", "#ff6b6b", "#52e6a8", "#ffd23c", "#ff9db0"];
  for (const [yBase, sag] of [[96, 34], [140, 26]]) {
    ctx.strokeStyle = "#00000088"; ctx.lineWidth = 2; ctx.beginPath();
    ctx.moveTo(-6, yBase - 22); ctx.quadraticCurveTo(W / 2, yBase + sag, W + 6, yBase - 22); ctx.stroke();
    for (let i = 0; i < 9; i++) {
      const t = (i + 0.5) / 9, x = t * W;
      const y = (1 - t) * (1 - t) * (yBase - 22) + 2 * (1 - t) * t * (yBase + sag) + t * t * (yBase - 22);
      let col = stringCols[(i + (yBase > 120 ? 2 : 0)) % stringCols.length];
      if (yBase === 96 && i === 4 && has("lantern-color")) col = "#37c8e8";
      lantern(ctx, x, y + 20, 13, col);
    }
  }
  // hanging sign
  rect(ctx, 438, 96, 96, 40, "#8a2f3c"); rect(ctx, 438, 96, 96, 40, "#0000");
  ctx.strokeStyle = "#ffd98a"; ctx.lineWidth = 3; ctx.strokeRect(442, 100, 88, 32);
  ctx.fillStyle = "#ffe9a8"; ctx.font = "900 21px Arial"; ctx.textAlign = "center";
  ctx.fillText(has("sign-star") ? "PASAR ★" : "PASAR", 486, 124);
  // three stalls
  marketStall(ctx, 26, "#2a9d8f", "#fff7e8", (c, x) => {
    for (let i = 0; i < 5; i++) { circle(c, x + 22 + i * 19, 252, 8, "#ff9f1c"); circle(c, x + 22 + i * 19, 286, 8, "#e63946"); }
    for (let i = 0; i < 4; i++) circle(c, x + 30 + i * 20, 312, 8, "#ffd23c");
  });
  marketStall(ctx, 221, has("awning-color") ? "#4361ee" : "#e63946", "#fff7e8", (c, x) => {
    for (let i = 0; i < 4; i++) lantern(c, x + 24 + i * 24, 258, 10, ["#ffb340", "#ff6b6b", "#52e6a8", "#ffd23c"][i]);
    for (let i = 0; i < 5; i++) rect(c, x + 16 + i * 20, 292, 14, 26, ["#7b5ea7", "#2a9d8f", "#e07b1f", "#4361ee", "#c93a3a"][i]);
  });
  marketStall(ctx, 416, "#7b5ea7", "#fff7e8", (c, x) => {
    for (let i = 0; i < 5; i++) { circle(c, x + 22 + i * 19, 252, 8, "#b565d8"); circle(c, x + 22 + i * 19, 286, 8, "#52e6a8"); }
    for (let i = 0; i < 4; i++) circle(c, x + 30 + i * 20, 312, 8, "#ff9db0");
  });
  // ground, crates, cat, balloon
  rect(ctx, 0, 334, W, H - 334, "#2e1d47");
  ellipse(ctx, 280, 392, 300, 26, "#3a2760");
  rect(ctx, 398, 352, 62, 38, "#8a5a33"); rect(ctx, 398, 352, 62, 8, "#6b4423");
  const fruit = has("fruit-color") ? "#37d67a" : "#e63946";
  for (let i = 0; i < 4; i++) { circle(ctx, 412 + i * 14, 350, 8, fruit); line(ctx, 412 + i * 14, 343, 414 + i * 14, 337, "#3e8914", 2); }
  rect(ctx, 70, 360, 52, 32, "#a8542f"); rect(ctx, 70, 360, 52, 7, "#8a4020");
  cat(ctx, 168, 372, 1, has("cat-color") ? "#9aa5b1" : "#f49c42");
  if (!has("balloon-gone")) {
    line(ctx, 508, 356, 500, 300, "#ffe9a8", 2);
    ellipse(ctx, 499, 278, 19, 24, "#ff6b6b"); ellipse(ctx, 492, 268, 6, 9, "#ffffff66");
    poly(ctx, [[495, 302], [503, 302], [499, 308]], "#c93a3a");
  }
}

/* ---------- Level 3 · Kebun Teh Gunung (mountain tea garden) ---------- */
function paintTeaGarden(ctx, changed) {
  const has = (id) => changed.has(id);
  skyGradient(ctx, [[0, "#8ed0f0"], [0.5, "#cdeffb"], [1, "#fff3d6"]]);
  circle(ctx, 66, 60, 44, "#ffd23c44"); circle(ctx, 66, 60, 27, "#ffd23c");
  cloud(ctx, 180, 56, 0.9, "#ffffff"); cloud(ctx, 452, 48, 0.75, "#ffffffee");
  if (has("extra-cloud")) cloud(ctx, 352, 96, 0.55, "#ffffff");
  bird(ctx, 300, 66, 0.85, "#33506b");
  // big mountain with snow cap
  poly(ctx, [[120, 252], [282, 58], [448, 252]], "#6d8ea0");
  poly(ctx, [[282, 58], [448, 252], [330, 252]], "#5b7d8f");
  if (has("snow-shrink")) poly(ctx, [[262, 84], [282, 58], [304, 86], [292, 94], [280, 86], [270, 95]], "#ffffff");
  else poly(ctx, [[238, 112], [282, 58], [328, 114], [306, 126], [288, 112], [268, 128], [252, 116]], "#ffffff");
  poly(ctx, [[0, 252], [110, 168], [230, 252]], "#7fb069");
  poly(ctx, [[356, 252], [472, 176], [560, 252]], "#74a55f");
  // tea terraces
  const terraceCols = ["#57a639", "#4c9431", "#57a639", "#43852b", "#57a639", "#3a7825"];
  for (let i = 0; i < 6; i++) {
    const y = 252 + i * 28;
    ctx.fillStyle = terraceCols[i]; ctx.beginPath();
    ctx.moveTo(0, y + 16); ctx.quadraticCurveTo(W / 2, y - 14, W, y + 16);
    ctx.lineTo(W, y + 34); ctx.quadraticCurveTo(W / 2, y + 6, 0, y + 34); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = "#2f631d66"; ctx.lineWidth = 2;
    for (let x = 26; x < W; x += 44) { ctx.beginPath(); ctx.arc(x, y + 14, 11, Math.PI, 0); ctx.stroke(); }
  }
  // path winding down
  ctx.strokeStyle = "#e8cf9f"; ctx.lineWidth = 17; ctx.lineCap = "round"; ctx.beginPath();
  ctx.moveTo(282, 258); ctx.quadraticCurveTo(240, 322, 306, 420); ctx.stroke();
  ctx.strokeStyle = "#d9ba7d"; ctx.lineWidth = 3; ctx.setLineDash([8, 9]); ctx.beginPath();
  ctx.moveTo(282, 258); ctx.quadraticCurveTo(240, 322, 306, 420); ctx.stroke(); ctx.setLineDash([]);
  // hut with chimney smoke
  house(ctx, 398, 300, 82, 58, "#fff1d6", "#8a4b2a", false);
  rect(ctx, 452, 216, 13, 26, "#8d99ae");
  if (!has("smoke-gone")) {
    circle(ctx, 460, 204, 8, "#ffffffcc"); circle(ctx, 470, 190, 11, "#ffffffaa"); circle(ctx, 484, 174, 14, "#ffffff88");
  }
  pineTree(ctx, 66, 300, 1.05, "#2d6a4f"); pineTree(ctx, 116, 322, 0.8, "#35795a");
  if (!has("pine-gone")) pineTree(ctx, 512, 330, 0.95, "#2d6a4f");
  tree(ctx, 176, 296, 0.8, "#f2a7c3");
  // fence along the lower terrace
  ctx.fillStyle = "#8a5a33";
  for (let i = 0; i < 7; i++) {
    if (has("fence-gap") && i === 3) continue;
    rect(ctx, 60 + i * 34, 344, 6, 30, "#8a5a33");
  }
  rect(ctx, 56, 352, 218, 5, "#a8743f"); rect(ctx, 56, 364, 218, 5, "#a8743f");
  // flower patch + butterfly + signpost
  const petal = has("flower-color") ? "#ffd23c" : "#ff6b9d";
  for (const [x, y] of [[96, 398], [130, 406], [164, 396], [198, 407], [228, 398]]) {
    line(ctx, x, y + 8, x, y + 16, "#2f631d", 2.4); flower(ctx, x, y, petal);
  }
  const wing = has("butterfly-color") ? "#4361ee" : "#ff9f1c";
  ellipse(ctx, 209, 315, 15, 10, wing); ellipse(ctx, 241, 315, 15, 10, wing);
  ellipse(ctx, 213, 332, 11, 8, wing); ellipse(ctx, 237, 332, 11, 8, wing);
  circle(ctx, 207, 313, 3.4, "#ffffffaa"); circle(ctx, 243, 313, 3.4, "#ffffffaa");
  rect(ctx, 222, 308, 5, 30, "#333"); circle(ctx, 224, 306, 4.5, "#333");
  rect(ctx, 486, 356, 7, 46, "#6b4423");
  if (has("sign-flip")) poly(ctx, [[466, 352], [516, 352], [516, 368], [466, 368], [454, 360]], "#c96f4a");
  else poly(ctx, [[464, 352], [514, 352], [526, 360], [514, 368], [464, 368]], "#c96f4a");
  ctx.fillStyle = "#fff7e8"; ctx.font = "900 12px Arial"; ctx.textAlign = "center";
  ctx.fillText("TEH", 490, 364);
}

/* ---------- Level 4 · Peron Hujan (rainy station platform) ---------- */
function paintRainyStation(ctx, changed) {
  const has = (id) => changed.has(id);
  skyGradient(ctx, [[0, "#2c3550"], [0.55, "#47557a"], [1, "#6b7ba3"]]);
  // station building + roof
  rect(ctx, 0, 120, W, 190, "#8a6f5c");
  for (let y = 140; y < 305; y += 26) line(ctx, 0, y, W, y, "#00000018", 3);
  poly(ctx, [[-10, 126], [280, 62], [570, 126]], "#4a3550");
  rect(ctx, 0, 120, W, 12, "#3a2a42");
  // big clock
  circle(ctx, 280, 158, 40, "#fff7e8"); circle(ctx, 280, 158, 40, "#0000");
  ctx.strokeStyle = "#3a2a42"; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(280, 158, 40, 0, Math.PI * 2); ctx.stroke();
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6;
    line(ctx, 280 + Math.sin(a) * 32, 158 - Math.cos(a) * 32, 280 + Math.sin(a) * 36, 158 - Math.cos(a) * 36, "#3a2a42", 3);
  }
  const hourA = (has("clock-time") ? 9.15 : 4.15) * Math.PI / 6;
  const minA = (has("clock-time") ? 3 : 10) * Math.PI / 30 * 5;
  line(ctx, 280, 158, 280 + Math.sin(hourA) * 20, 158 - Math.cos(hourA) * 20, "#222", 6);
  line(ctx, 280, 158, 280 + Math.sin(minA) * 30, 158 - Math.cos(minA) * 30, "#c93a3a", 4);
  circle(ctx, 280, 158, 4.5, "#222");
  // poster + sign
  rect(ctx, 44, 150, 62, 84, "#f2e6c9"); rect(ctx, 50, 156, 50, 44, "#7ec8e3");
  if (!has("poster-star-gone")) star(ctx, 75, 178, 15, "#ffd23c");
  rect(ctx, 56, 208, 38, 6, "#8a6f5c"); rect(ctx, 62, 219, 26, 5, "#8a6f5c");
  roundRect(ctx, 424, 140, 104, 38, 8, "#264653");
  ctx.fillStyle = "#ffe9a8"; ctx.font = "900 21px Arial"; ctx.textAlign = "center";
  ctx.fillText(has("platform-number") ? "PERON 3" : "PERON 2", 476, 166);
  // arched windows
  for (const x of [140, 356]) {
    roundRect(ctx, x, 150, 56, 92, 26, "#ffd98a");
    line(ctx, x + 28, 152, x + 28, 242, "#8a6f5c", 5); line(ctx, x + 2, 196, x + 54, 196, "#8a6f5c", 5);
  }
  // train along the platform
  roundRect(ctx, 16, 252, 392, 74, 16, "#2a7f9e");
  rect(ctx, 16, has("stripe-move") ? 300 : 288, 392, 10, "#ffd23c");
  for (let i = 0; i < 6; i++) {
    const lit = !(has("dark-train-window") && i === 2);
    roundRect(ctx, 36 + i * 62, 264, 44, 34, 7, lit ? "#ffe9a8" : "#33506b");
  }
  circle(ctx, 70, 332, 15, "#222"); circle(ctx, 150, 332, 15, "#222");
  circle(ctx, 300, 332, 15, "#222"); circle(ctx, 372, 332, 15, "#222");
  circle(ctx, 70, 332, 6, "#8d99ae"); circle(ctx, 150, 332, 6, "#8d99ae");
  circle(ctx, 300, 332, 6, "#8d99ae"); circle(ctx, 372, 332, 6, "#8d99ae");
  // platform + puddles
  rect(ctx, 0, 338, W, H - 338, "#5b5470");
  rect(ctx, 0, 338, W, 7, "#ffd23c");
  ellipse(ctx, 150, 392, 66, 11, "#8fb8d8aa"); ellipse(ctx, 150, 390, 40, 6, "#cfe8f8aa");
  if (has("extra-puddle")) { ellipse(ctx, 330, 404, 52, 9, "#8fb8d8aa"); ellipse(ctx, 330, 402, 30, 5, "#cfe8f8aa"); }
  ellipse(ctx, 500, 384, 44, 8, "#8fb8d899");
  // lamp post (right one can go dark)
  for (const x of [452, 528]) {
    rect(ctx, x - 3, 216, 6, 128, "#2c2c3a");
    const off = has("lamp-off") && x === 528;
    if (!off) { circle(ctx, x, 206, 30, "#ffd98a33"); circle(ctx, x, 206, 13, "#ffe9a8"); }
    else circle(ctx, x, 206, 13, "#6b7ba3");
    poly(ctx, [[x - 17, 198], [x, 182], [x + 17, 198]], "#2c2c3a");
  }
  // traveller with umbrella + suitcase + bench cat
  const umb = has("umbrella-color") ? "#7b5ea7" : "#ffd23c";
  ctx.fillStyle = umb; ctx.beginPath(); ctx.arc(452, 300, 42, Math.PI, 0); ctx.closePath(); ctx.fill();
  for (let i = 0; i <= 4; i++) circle(ctx, 410 + i * 21, 300, 10.5, umb);
  line(ctx, 452, 258, 452, 330, "#333", 4);
  circle(ctx, 452, 314, 11, "#f2c29b");
  poly(ctx, [[438, 326], [466, 326], [472, 368], [432, 368]], "#c93a3a");
  rect(ctx, 438, 368, 10, 26, "#33506b"); rect(ctx, 456, 368, 10, 26, "#33506b");
  const suit = has("suitcase-color") ? "#4361ee" : "#e63946";
  roundRect(ctx, 486, 356, 40, 36, 7, suit); rect(ctx, 486, 370, 40, 6, "#00000033");
  line(ctx, 498, 356, 498, 346, "#333", 4); line(ctx, 514, 356, 514, 346, "#333", 4); line(ctx, 498, 346, 514, 346, "#333", 4);
  rect(ctx, 238, 356, 96, 9, "#8a5a33"); rect(ctx, 246, 365, 8, 24, "#6b4423"); rect(ctx, 318, 365, 8, 24, "#6b4423");
  rect(ctx, 238, 332, 96, 8, "#a8743f");
  if (!has("bench-cat-gone")) cat(ctx, 282, 344, 0.72, "#4a4a5a");
  // rain (identical in both panels)
  ctx.strokeStyle = "#cfe8f866"; ctx.lineWidth = 2; ctx.lineCap = "round";
  let seed = 24680;
  const rand = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
  for (let i = 0; i < 70; i++) {
    const x = rand() * (W + 40) - 20, y = rand() * H;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 6, y + 17); ctx.stroke();
  }
}

/* ---------- level catalogue ---------- */
const LEVELS = [
  {
    name: "Pelabuhan Fajar", tag: "mudah · 6 beda", time: 120, paint: paintHarbour,
    diffs: [
      { id: "sun-color", x: 468, y: 74, r: 44, label: "Matahari berubah warna!" },
      { id: "extra-bird", x: 302, y: 104, r: 34, label: "Ada burung tambahan!" },
      { id: "lighthouse-stripe", x: 69, y: 212, r: 42, label: "Garis mercusuar berubah!" },
      { id: "roof-color", x: 352, y: 222, r: 44, label: "Atap rumah berubah warna!" },
      { id: "sail-color", x: 186, y: 282, r: 42, label: "Layar perahu berubah warna!" },
      { id: "buoy-color", x: 461, y: 328, r: 34, label: "Pelampung berubah warna!" },
    ],
  },
  {
    name: "Pasar Malam", tag: "sedang · 8 beda", time: 150, paint: paintNightMarket,
    diffs: [
      { id: "full-moon", x: 76, y: 68, r: 40, label: "Bulannya jadi purnama!" },
      { id: "lantern-color", x: 280, y: 130, r: 34, label: "Satu lampion berubah warna!" },
      { id: "sign-star", x: 486, y: 116, r: 42, label: "Ada bintang di papan nama!" },
      { id: "dark-window", x: 461, y: 186, r: 30, label: "Jendela itu padam!" },
      { id: "awning-color", x: 280, y: 220, r: 46, label: "Tenda tengah berubah warna!" },
      { id: "fruit-color", x: 429, y: 350, r: 38, label: "Buah di keranjang berubah!" },
      { id: "cat-color", x: 172, y: 368, r: 38, label: "Kucingnya berubah warna!" },
      { id: "balloon-gone", x: 499, y: 278, r: 38, label: "Balonnya hilang!" },
    ],
  },
  {
    name: "Kebun Teh Gunung", tag: "sulit · 8 beda", time: 180, paint: paintTeaGarden,
    diffs: [
      { id: "snow-shrink", x: 282, y: 94, r: 44, label: "Salju di puncak menyusut!" },
      { id: "extra-cloud", x: 352, y: 96, r: 42, label: "Ada awan tambahan!" },
      { id: "smoke-gone", x: 472, y: 190, r: 40, label: "Asap cerobong hilang!" },
      { id: "pine-gone", x: 512, y: 292, r: 44, label: "Satu pohon pinus hilang!" },
      { id: "butterfly-color", x: 225, y: 322, r: 34, label: "Kupu-kupu berubah warna!" },
      { id: "fence-gap", x: 165, y: 359, r: 32, label: "Satu tiang pagar hilang!" },
      { id: "flower-color", x: 164, y: 402, r: 42, label: "Bunga-bunga berubah warna!" },
      { id: "sign-flip", x: 490, y: 360, r: 38, label: "Papan penunjuk berbalik arah!" },
    ],
  },
  {
    name: "Peron Hujan", tag: "ahli · 10 beda", time: 210, paint: paintRainyStation,
    diffs: [
      { id: "clock-time", x: 280, y: 158, r: 46, label: "Jam menunjukkan waktu lain!" },
      { id: "poster-star-gone", x: 75, y: 178, r: 40, label: "Bintang di poster hilang!" },
      { id: "platform-number", x: 476, y: 159, r: 46, label: "Nomor peron berubah!" },
      { id: "dark-train-window", x: 182, y: 281, r: 38, label: "Satu jendela kereta padam!" },
      { id: "stripe-move", x: 300, y: 294, r: 34, label: "Garis kuning kereta bergeser!" },
      { id: "lamp-off", x: 528, y: 206, r: 36, label: "Lampu peron padam!" },
      { id: "umbrella-color", x: 452, y: 284, r: 46, label: "Payung berubah warna!" },
      { id: "suitcase-color", x: 506, y: 374, r: 38, label: "Koper berubah warna!" },
      { id: "bench-cat-gone", x: 282, y: 344, r: 38, label: "Kucing di bangku hilang!" },
      { id: "extra-puddle", x: 330, y: 404, r: 42, label: "Ada genangan tambahan!" },
    ],
  },
];
