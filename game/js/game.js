// Twin Lanterns — game state, input, timer, scoring and level flow.
"use strict";
const $ = (id) => document.getElementById(id);
const state = {
  level: 0, found: new Set(), hintId: null, shakeUntil: 0,
  score: 0, combo: 1, mistakes: 0, hintsUsed: 0,
  timeLeft: 0, timeTotal: 0, playing: false, finished: false,
  completed: new Set(), lastTickSecond: -1, lastFindAt: 0,
};
const COMBO_WINDOW_MS = 12000; // find the next one quickly to keep the combo
const PRAISE = ["Ketemu!", "Tajam sekali!", "Betul!", "Hebat!", "Mata elang!", "Pas sekali!"];

function formatTime(sec) {
  sec = Math.max(0, Math.ceil(sec));
  return String(Math.floor(sec / 60)).padStart(2, "0") + ":" + String(sec % 60).padStart(2, "0");
}
function setMessage(text, kind) {
  const el = $("message");
  el.textContent = text;
  el.className = kind || "";
}
function buildLevelTabs() {
  const nav = $("level-tabs");
  nav.innerHTML = "";
  LEVELS.forEach((lv, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "level-tab" + (i === state.level ? " active" : "") + (state.completed.has(i) ? " done" : "");
    b.innerHTML = (state.completed.has(i) ? "✓ " : "") + (i + 1) + ". " + lv.name + "<small>" + lv.tag + "</small>";
    b.addEventListener("click", () => { SoundFX.unlock(); SoundFX.click(); startLevel(i, true); });
    nav.appendChild(b);
  });
}
function refreshHud(popCounter) {
  const lv = LEVELS[state.level];
  const remain = lv.diffs.length - state.found.size;
  const num = $("remain-number");
  num.textContent = remain;
  if (popCounter) { num.classList.remove("pop"); void num.offsetWidth; num.classList.add("pop"); }
  $("found-dots").innerHTML = lv.diffs.map((d) =>
    '<span class="dot' + (state.found.has(d.id) ? " found" : "") + '"></span>').join("");
  $("hud-level").textContent = (state.level + 1) + " · " + lv.name;
  $("hud-time").textContent = formatTime(state.timeLeft);
  $("hud-time").className = state.timeLeft <= 15 && state.playing ? "danger" : "";
  $("time-fill").style.width = (state.timeTotal ? (state.timeLeft / state.timeTotal) * 100 : 100) + "%";
  $("hud-score").textContent = state.score.toLocaleString("id-ID");
  $("hud-combo").textContent = "×" + state.combo;
}
function startLevel(index, resetScore) {
  state.level = Math.max(0, Math.min(index, LEVELS.length - 1));
  const lv = LEVELS[state.level];
  state.found = new Set(); state.hintId = null; state.mistakes = 0; state.hintsUsed = 0;
  state.combo = 1; state.timeLeft = lv.time; state.timeTotal = lv.time;
  state.playing = true; state.finished = false; state.lastTickSecond = -1;
  if (resetScore) state.score = 0;
  $("overlay").hidden = true;
  buildLevelTabs(); refreshHud(false);
  setMessage("Level " + (state.level + 1) + " · " + lv.name + " — temukan " + lv.diffs.length +
    " perbedaan sebelum waktu habis!", "");
}
function starsFor() {
  const lv = LEVELS[state.level];
  const timeRatio = state.timeLeft / lv.time;
  if (state.mistakes === 0 && state.hintsUsed === 0 && timeRatio > 0.35) return 3;
  if (state.mistakes <= 3 && timeRatio > 0.12) return 2;
  return 1;
}
function finishLevel(won) {
  state.playing = false; state.finished = true; state.hintId = null;
  const lv = LEVELS[state.level];
  if (won) {
    const bonus = Math.ceil(state.timeLeft) * 10;
    state.score += bonus;
    state.completed.add(state.level);
    SoundFX.win();
    const stars = starsFor();
    $("overlay-stars").textContent = "★".repeat(stars) + "☆".repeat(3 - stars);
    $("overlay-title").textContent = state.level === LEVELS.length - 1 ? "Semua level tuntas! 🏆" : "Level selesai! 🎉";
    $("overlay-text").textContent =
      lv.name + " bersih: " + lv.diffs.length + " perbedaan ketemu.\n" +
      "Bonus waktu +" + bonus + " · Salah klik " + state.mistakes + "× · Petunjuk " + state.hintsUsed + "×\n" +
      "Skor total " + state.score.toLocaleString("id-ID");
    $("btn-next").textContent = state.level === LEVELS.length - 1 ? "Main dari awal ↺" : "Level berikutnya →";
    setMessage("Semua perbedaan ketemu. Kerja bagus!", "good");
  } else {
    SoundFX.lose();
    $("overlay-stars").textContent = "☆☆☆";
    $("overlay-title").textContent = "Waktu habis! ⏰";
    $("overlay-text").textContent =
      "Masih ada " + (lv.diffs.length - state.found.size) + " perbedaan yang bersembunyi di " + lv.name + ".\n" +
      "Coba lagi — perhatikan warna, benda yang hilang, dan benda tambahan.";
    $("btn-next").textContent = "Coba level ini lagi";
    setMessage("Waktu habis — ayo coba lagi!", "bad");
  }
  buildLevelTabs(); refreshHud(false);
  setTimeout(() => { $("overlay").hidden = false; }, won ? 650 : 250);
}
function onFound(diff) {
  state.found.add(diff.id);
  if (state.hintId === diff.id) state.hintId = null;
  const gained = 100 * state.combo;
  state.score += gained;
  Renderer.burst(diff.x, diff.y);
  SoundFX.found(state.combo);
  const remain = LEVELS[state.level].diffs.length - state.found.size;
  setMessage(PRAISE[Math.floor(Math.random() * PRAISE.length)] + " " + diff.label +
    "  +" + gained + (remain ? "  ·  sisa " + remain + " lagi" : ""), "good");
  state.combo = Math.min(state.combo + 1, 8);
  state.lastFindAt = performance.now();
  refreshHud(true);
  if (remain === 0) finishLevel(true);
}
function onWrong(x, y) {
  state.mistakes++;
  state.combo = 1;
  state.score = Math.max(0, state.score - 50);
  state.timeLeft = Math.max(0, state.timeLeft - 5);
  state.shakeUntil = performance.now() + 320;
  Renderer.wrongMark(x, y);
  SoundFX.wrong();
  setMessage("Bukan di situ! −5 detik, −50 skor. Terus cari…", "bad");
  refreshHud(false);
  if (state.timeLeft <= 0) finishLevel(false);
}
function handlePanelClick(event) {
  SoundFX.unlock();
  if (!state.playing || state.finished) return;
  const rect = event.currentTarget.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width * W;
  const y = (event.clientY - rect.top) / rect.height * H;
  const lv = LEVELS[state.level];
  // clicking a marker you already found is never punished
  for (const d of lv.diffs) {
    if (state.found.has(d.id) && Math.hypot(x - d.x, y - d.y) <= d.r + 10) {
      SoundFX.click();
      setMessage("Itu sudah ketemu ✓ — cari yang lain, sisa " +
        (lv.diffs.length - state.found.size) + " lagi.", "");
      return;
    }
  }
  // nearest unfound difference within its generous click radius wins
  let best = null, bestDist = Infinity;
  for (const d of lv.diffs) {
    if (state.found.has(d.id)) continue;
    const dist = Math.hypot(x - d.x, y - d.y);
    if (dist <= d.r + 14 && dist < bestDist) { best = d; bestDist = dist; }
  }
  if (best) onFound(best); else onWrong(x, y);
}
function useHint() {
  SoundFX.unlock();
  if (!state.playing || state.finished) return;
  const left = LEVELS[state.level].diffs.filter((d) => !state.found.has(d.id));
  if (!left.length) return;
  const pick = left[Math.floor(Math.random() * left.length)];
  state.hintId = pick.id;
  state.hintsUsed++;
  state.score = Math.max(0, state.score - 75);
  SoundFX.hint();
  setMessage("Petunjuk: ada perbedaan di lingkaran emas yang berdenyut. (−75 skor)", "");
  refreshHud(false);
  setTimeout(() => { if (state.hintId === pick.id) state.hintId = null; }, 4200);
}

// main loop: countdown + render
let lastFrame = performance.now();
function frame(now) {
  const dt = Math.min((now - lastFrame) / 1000, 0.1);
  lastFrame = now;
  if (state.playing && !state.finished) {
    state.timeLeft -= dt;
    if (state.combo > 1 && state.lastFindAt && now - state.lastFindAt > COMBO_WINDOW_MS) {
      state.combo = 1; state.lastFindAt = 0; refreshHud(false);
    }
    const sec = Math.ceil(state.timeLeft);
    if (sec !== state.lastTickSecond) {
      state.lastTickSecond = sec;
      if (sec <= 10 && sec > 0) SoundFX.tick();
      refreshHud(false);
    }
    if (state.timeLeft <= 0) { state.timeLeft = 0; refreshHud(false); finishLevel(false); }
  }
  Renderer.draw(state, now);
  requestAnimationFrame(frame);
}

Renderer.left.addEventListener("click", handlePanelClick);
Renderer.right.addEventListener("click", handlePanelClick);
$("btn-hint").addEventListener("click", useHint);
$("btn-restart").addEventListener("click", () => { SoundFX.unlock(); SoundFX.click(); startLevel(state.level, true); });
$("btn-sound").addEventListener("click", (e) => {
  SoundFX.unlock();
  e.currentTarget.textContent = SoundFX.toggle() ? "🔊 Suara" : "🔇 Mati";
});
$("btn-again").addEventListener("click", () => { SoundFX.click(); startLevel(state.level, true); });
$("btn-next").addEventListener("click", () => {
  SoundFX.click();
  const wasWon = state.completed.has(state.level);
  if (!wasWon) startLevel(state.level, true);
  else startLevel(state.level === LEVELS.length - 1 ? 0 : state.level + 1, state.level === LEVELS.length - 1);
});
document.addEventListener("keydown", (e) => {
  if (e.repeat) return;
  const k = e.key.toLowerCase();
  if (k === "h") useHint();
  else if (k === "r") { SoundFX.unlock(); startLevel(state.level, true); }
  else if (k >= "1" && k <= String(LEVELS.length)) { SoundFX.unlock(); startLevel(Number(k) - 1, true); }
  else if ((k === "enter" || k === " ") && !$("overlay").hidden) $("btn-next").click();
});

// Screenshot / demo hook: ?level=2&found=3&hint=1&score=850&time=97
// pre-marks the first N differences so a still frame shows a game in progress.
(function applyDemoParams() {
  const q = new URLSearchParams(location.search);
  const level = Math.min(Math.max(parseInt(q.get("level") || "1", 10) - 1, 0), LEVELS.length - 1);
  startLevel(level, true);
  const foundCount = Math.min(parseInt(q.get("found") || "0", 10) || 0, LEVELS[level].diffs.length);
  for (let i = 0; i < foundCount; i++) state.found.add(LEVELS[level].diffs[i].id);
  if (q.get("score")) state.score = parseInt(q.get("score"), 10) || 0;
  if (q.get("time")) state.timeLeft = Math.min(parseInt(q.get("time"), 10) || state.timeLeft, state.timeTotal);
  if (q.get("combo")) state.combo = parseInt(q.get("combo"), 10) || 1;
  if (foundCount > 0) {
    const remain = LEVELS[level].diffs.length - foundCount;
    setMessage("Ketemu! " + LEVELS[level].diffs[foundCount - 1].label + "  ·  sisa " + remain + " lagi", "good");
  }
  if (q.get("hint") === "1") {
    const next = LEVELS[level].diffs[foundCount];
    if (next) state.hintId = next.id;
  }
  if (q.get("freeze") === "1") state.playing = false; // still frame for screenshots
  refreshHud(false);
})();
requestAnimationFrame(frame);
