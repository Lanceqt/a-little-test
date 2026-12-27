"use strict";

// Follows the board through its saved game when both pages are open in the same
// browser. On any other device, type the game code to get that game's answers.
const SAVE_KEY = "dungeon-jeopardy"; // Same key as game.js.
const CODE_KEY = "dungeon-host-code";

const $ = (id) => document.getElementById(id);
let typedCode = read(CODE_KEY); // Wins over a game saved in this browser.
let asking = false; // True while changing the code.
let picked = null; // The clue tapped on the mini board.

function el(tag, className, ...children) {
  const node = document.createElement(tag);
  node.className = className;
  node.append(...children);
  return node;
}
function button(text, onclick) {
  const node = el("button", "", text);
  node.type = "button";
  node.onclick = onclick;
  return node;
}
function pickButton(text, key) {
  return button(text, () => {
    picked = key;
    render();
  });
}
function read(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}
function setTypedCode(code) {
  typedCode = code;
  try {
    if (code) localStorage.setItem(CODE_KEY, code);
    else localStorage.removeItem(CODE_KEY);
  } catch {
    // The code still works until the page is refreshed.
  }
}

// Returns { code, board, live }. "live" is the saved game, when there is one to follow.
function currentGame() {
  if (typedCode && isGameCode(typedCode)) return { code: typedCode, board: dealGame(typedCode), live: null };
  try {
    const live = JSON.parse(read(SAVE_KEY));
    if (live?.board) return { code: live.session, board: live.board, live };
  } catch {
    // Fall through and ask for a code.
  }
  return null;
}

function render() {
  const game = asking ? null : currentGame();
  $("code-form").hidden = Boolean(game);
  $("live").hidden = $("answer-list").hidden = $("code-bar").hidden = !game;
  if (!game) return;
  $("code").textContent = game.code;
  renderLive(game);
  renderList(game);
}

function renderLive({ board, live }) {
  const box = $("live");
  const key = live?.open || picked;
  const back = live?.open ? [] : [pickButton("Pick another clue", null)];
  box.classList.toggle("sticky", Boolean(key));
  if (!key) {
    const cells = board.categories.map(({ name }) => el("b", "", name));
    LEVELS.forEach((level, r) => {
      board.categories.forEach(({ name }, c) => {
        const cell = pickButton(String(level), `${c}-${r}`);
        cell.setAttribute("aria-label", `${name}, ${level}`);
        cells.push(cell);
      });
    });
    box.replaceChildren(el("p", "", "Tap a clue to see its answer."), el("div", "picker", ...cells), pickButton("Final boss", "final"));
    return;
  }
  if (key === "final") {
    box.replaceChildren(el("p", "", `Final boss: ${board.final.clue}`), el("p", "answer", board.final.answer), ...back);
    return;
  }
  const [c, r] = key.split("-").map(Number);
  const { name, clues } = board.categories[c];
  box.replaceChildren(
    el("b", "", `${name}, ${LEVELS[r]} gp`),
    el("p", "", clues[r].clue),
    el("p", "answer", clues[r].answer),
    ...(live?.open ? [el("p", "pass", passText(live, key))] : back),
  );
}

function passText(live, key) {
  if (key === live.crit) return "Natural 20: only the team that picked it can answer.";
  const marks = live.results[key]?.marks || {};
  const winner = live.teams.find((_, i) => marks[i] > 0);
  if (winner) return `${winner} got it.`;
  if (live.buzzed) return `${live.buzzed} buzzed first.`;
  if (live.results[key]?.revealed) return "The answer is showing on the board.";
  const canAnswer = live.teams.filter((_, i) => !marks[i]);
  return canAnswer.length ? `Can still answer: ${canAnswer.join(", ")}` : "Everyone has missed it. Reveal the answer.";
}

function renderList({ board, live }) {
  const sections = board.categories.map(({ name, clues }, c) => el("section", "room",
    el("h2", "", name),
    ...clues.map(({ clue, answer }, r) => {
      const key = `${c}-${r}`;
      const result = live?.results[key];
      const row = el("div", "host-row", el("b", "", String(LEVELS[r])), el("div", "", el("p", "", clue), el("p", "host-answer", answer)));
      row.classList.toggle("done", Boolean(result && (result.revealed || Object.keys(result.marks).length)));
      row.classList.toggle("open", live?.open === key);
      return row;
    })));
  sections.push(el("section", "room",
    el("h2", "", `Final boss: ${board.final.category}`),
    el("div", "host-row", el("div", "", el("p", "", board.final.clue), el("p", "host-answer", board.final.answer)))));
  $("answer-list").replaceChildren(...sections);
}

$("code-form").onsubmit = (event) => {
  event.preventDefault();
  const code = $("code-input").value.toUpperCase().replace(/[^A-Z0-9]/g, "");
  if (!isGameCode(code)) {
    $("code-error").textContent = "That code isn't right. Click “Copy game code” on the board and try again.";
    return;
  }
  $("code-error").textContent = "";
  setTypedCode(code);
  asking = false;
  picked = null;
  render();
};
$("change-code").onclick = () => {
  asking = true;
  $("code-input").value = "";
  render();
  $("code-input").focus();
};
addEventListener("storage", (event) => {
  if (event.key !== SAVE_KEY) return;
  // The board is being played in this browser, so follow it.
  setTypedCode(null);
  asking = false;
  if (currentGame()?.live.open) picked = null;
  render();
});
render();
