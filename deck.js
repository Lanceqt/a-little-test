"use strict";

// Deals a random game from questions.js. The game code decides the whole deal,
// so any device with the same code gets the same categories, clues and final.
const COLUMNS = { dnd: 4, newyear: 1, fantasy: 1 }; // Categories per group on each board.
const LEVELS = [100, 200, 300, 400, 500];
const CODE_LETTERS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // 32 letters, no lookalikes.
const HISTORY_KEY = "dungeon-jeopardy-history";

function hashText(text) {
  let hash = 2166136261;
  for (const letter of text) hash = Math.imul(hash ^ letter.charCodeAt(0), 16777619);
  return hash >>> 0;
}

/* ---------- Game codes ---------- */

// The last letter is worked out from the first five, which catches typos.
const checkLetter = (five) => CODE_LETTERS[hashText(`check ${five}`) % 32];
const isGameCode = (code) => /^[A-HJ-NP-Z2-9]{6}$/.test(code) && code[5] === checkLetter(code.slice(0, 5));
function randomCode() {
  const five = Array.from(crypto.getRandomValues(new Uint8Array(5)), (n) => CODE_LETTERS[n % 32]).join("");
  return five + checkLetter(five);
}

/* ---------- Dealing ---------- */

// A small random number generator that always repeats for the same code.
function seededRandom(code) {
  let seed = hashText(code);
  return (max) => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return Math.floor((((t ^ (t >>> 14)) >>> 0) / 4294967296) * max);
  };
}

function dealGame(code) {
  const random = seededRandom(code);
  const pick = (list) => list[random(list.length)];
  const shuffle = (list) => {
    const copy = [...list];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = random(i + 1);
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };
  const chosen = Object.entries(COLUMNS).flatMap(([group, count]) =>
    shuffle(CATEGORIES.filter((category) => category.group === group)).slice(0, count));
  return {
    categories: shuffle(chosen).map(({ name, clues }) => ({ name, clues: LEVELS.map((level) => pick(clues[level])) })),
    final: pick(FINALS),
  };
}

/* ---------- Fresh games ---------- */

function loadHistory() {
  try {
    return JSON.parse(localStorage.getItem(HISTORY_KEY)) || {};
  } catch {
    return {};
  }
}

// Tries many codes and keeps the one with the least that this browser has seen.
function dealFreshGame() {
  const used = loadHistory(); // How often each category, clue and final came up.
  const times = (text) => used[text] || 0;
  let best = null;
  for (let i = 0; i < 400; i++) {
    const code = randomCode();
    const board = dealGame(code);
    let repeats = times(board.final.clue) * 1000;
    for (const { name, clues } of board.categories) {
      repeats += times(name) * 10;
      for (const { clue } of clues) repeats += times(clue) * 5;
    }
    if (!best || repeats < best.repeats) best = { code, board, repeats };
  }
  const { code, board } = best;
  const shown = [board.final.clue, ...board.categories.flatMap(({ name, clues }) => [name, ...clues.map((c) => c.clue)])];
  for (const text of shown) used[text] = times(text) + 1;
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(used));
  } catch {
    // Without a history, games are still random but may repeat sooner.
  }
  return { code, board };
}
