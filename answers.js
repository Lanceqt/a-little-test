"use strict";

// Follows the board through its saved game, so it only updates live when both
// pages are open in the same browser. Anywhere else, tap a clue on the mini board.
const SAVE_KEY = "dungeon-jeopardy"; // Same key as game.js.

let picked = null; // The clue tapped on the mini board.

function el(tag, className, ...children) {
  const node = document.createElement(tag);
  node.className = className;
  node.append(...children);
  return node;
}
function load() {
  try {
    return JSON.parse(localStorage.getItem(SAVE_KEY));
  } catch {
    return null;
  }
}

function pickButton(text, key, className = "") {
  const node = el("button", className, text);
  node.type = "button";
  node.onclick = () => {
    picked = key;
    render();
  };
  return node;
}

function render() {
  const game = load();
  renderLive(game);
  renderList(game);
}

function renderLive(game) {
  const live = document.getElementById("live");
  const key = game?.open || picked;
  const back = game?.open ? [] : [pickButton("Pick another clue", null)];
  live.classList.toggle("sticky", Boolean(key));
  if (!key) {
    const cells = CATEGORIES.map((category) => el("b", "", category.name));
    for (let r = 0; r < 5; r++) {
      CATEGORIES.forEach((category, c) => {
        const cell = pickButton(String((r + 1) * 100), `${c}-${r}`);
        cell.setAttribute("aria-label", `${category.name}, ${(r + 1) * 100}`);
        cells.push(cell);
      });
    }
    live.replaceChildren(el("p", "", "Tap a clue to see its answer."), el("div", "picker", ...cells), pickButton("Final boss", "final"));
    return;
  }
  if (key === "final") {
    live.replaceChildren(el("p", "", `Final boss: ${FINAL.clue}`), el("p", "answer", FINAL.answer), ...back);
    return;
  }
  const [c, r] = key.split("-").map(Number);
  const { clue, answer } = CATEGORIES[c].clues[r];
  live.replaceChildren(
    el("b", "", `${CATEGORIES[c].name}, ${(r + 1) * 100} gp`),
    el("p", "", clue),
    el("p", "answer", answer),
    ...(game?.open ? [el("p", "pass", passText(game, key))] : back),
  );
}

function passText(game, key) {
  if (key === game.crit) return "Natural 20: only the team that picked it can answer.";
  const marks = game.results[key]?.marks || {};
  const winner = game.teams.find((_, i) => marks[i] > 0);
  if (winner) return `${winner} got it.`;
  if (game.buzzed) return `${game.buzzed} buzzed first.`;
  if (game.results[key]?.revealed) return "The answer is showing on the board.";
  const canAnswer = game.teams.filter((_, i) => !marks[i]);
  return canAnswer.length ? `Can still answer: ${canAnswer.join(", ")}` : "Everyone has missed it. Reveal the answer.";
}

function renderList(game) {
  const sections = CATEGORIES.map((category, c) => el("section", "room",
    el("h2", "", category.name),
    ...category.clues.map(({ clue, answer }, r) => {
      const key = `${c}-${r}`;
      const result = game?.results[key];
      const row = el("div", "host-row", el("b", "", String((r + 1) * 100)), el("div", "", el("p", "", clue), el("p", "host-answer", answer)));
      row.classList.toggle("done", Boolean(result && (result.revealed || Object.keys(result.marks).length)));
      row.classList.toggle("open", game?.open === key);
      return row;
    })));
  sections.push(el("section", "room",
    el("h2", "", `Final boss: ${FINAL.category}`),
    el("div", "host-row", el("div", "", el("p", "", FINAL.clue), el("p", "host-answer", FINAL.answer)))));
  document.getElementById("answer-list").replaceChildren(...sections);
}

addEventListener("storage", () => {
  if (load()?.open) picked = null; // The live board takes over.
  render();
});
render();
