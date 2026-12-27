"use strict";

const SAVE_KEY = "dungeon-jeopardy";
const NEXT_KEY = "dungeon-jeopardy-next";
const ANSWER_SECONDS = 15;
const FINAL_SECONDS = 60;
const MIN_WAGER_CAP = 500; // Teams with less than this can still bet up to it.
const MAX_TEAMS = 6;
const DEFAULT_TEAMS = ["The Rogues", "The Wizards", "The Barbarians", "The Bards", "The Clerics", "The Druids"];

const $ = (id) => document.getElementById(id);
const dialog = $("dialog");
const body = $("dialog-body");

// Scores are never stored. They are worked out from the marks on each clue,
// so changing a mark always corrects the score.
let state = load();
let timer = null; // { sweep, waits } while a countdown runs.
let codeWait = null; // Set while a copy button shows its result.
let nextGame = null; // The code for the game about to start.
let keys = {}; // Keyboard shortcuts for the open dialog.
let buzz = { round: 0, open: false, winner: null };
let redrawClue = null; // Set while a clue is on screen.
let redrawInvite = null; // Set while the invite screen is open.

/* ---------- Helpers ---------- */

function el(tag, props = {}, ...children) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
}
function button(text, onclick, className = "") {
  return el("button", { type: "button", textContent: text, onclick, className });
}
function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(SAVE_KEY));
    return saved?.board ? saved : null; // Games saved before random boards can't be resumed.
  } catch {
    return null;
  }
}
function save() {
  try {
    if (state) localStorage.setItem(SAVE_KEY, JSON.stringify(state));
    else localStorage.removeItem(SAVE_KEY);
  } catch {
    // The game still works without saving.
  }
}
const randomInt = (n) => Math.floor(Math.random() * n);
const gp = (n) => `${n < 0 ? "−" : ""}${Math.abs(n).toLocaleString()} gp`;
const valueOf = (key) => LEVELS[key.split("-")[1]];

function clueAt(key) {
  const [c, r] = key.split("-").map(Number);
  const { name, clues } = state.board.categories[c];
  return { category: name, ...clues[r] };
}
function isPlayed(key) {
  const result = state.results[key];
  return Boolean(result && (result.revealed || Object.keys(result.marks).length));
}
function boardScore(team, exceptKey) {
  let total = 0;
  for (const [key, result] of Object.entries(state.results)) {
    if (key !== exceptKey) total += (result.marks[team] || 0) * (result.wager ?? valueOf(key));
  }
  return total;
}
function score(team) {
  return boardScore(team) + (state.final.marks[team] || 0) * (state.final.wagers[team] || 0);
}
const wagerCap = (points) => Math.max(points, MIN_WAGER_CAP);
function cleanWager(value, cap) {
  return Math.min(cap, Math.max(0, Math.floor(Number(value) || 0)));
}

/* ---------- Setup ---------- */

function addTeamInput() {
  const list = $("team-inputs");
  const used = [...list.querySelectorAll("input")].map((input) => input.value);
  const input = el("input", {
    value: DEFAULT_TEAMS.find((name) => !used.includes(name)) || "",
    maxLength: 24,
    required: true,
  });
  input.setAttribute("aria-label", "Team name");
  const row = el("div", { className: "team-row" }, input, button("Remove", () => {
    row.remove();
    updateTeamButtons();
  }));
  list.append(row);
  updateTeamButtons();
}
function updateTeamButtons() {
  const rows = $("team-inputs").children;
  $("add-team").disabled = rows.length >= MAX_TEAMS;
  for (const row of rows) row.querySelector("button").disabled = rows.length <= 2;
}

function startGame(names) {
  // Each team rolls a d20. Ties are rerolled so one team always goes first.
  const rolls = [];
  while (rolls.length < names.length) {
    const roll = 1 + randomInt(20);
    if (!rolls.includes(roll)) rolls.push(roll);
  }
  const code = nextCode();
  const board = dealGame(code);
  clearNextCode();
  state = {
    session: code,
    board, // Kept with the game, so editing questions.js never changes one in progress.
    teams: names,
    rolls,
    picks: rolls.indexOf(Math.max(...rolls)),
    crit: `${randomInt(board.categories.length)}-${2 + randomInt(3)}`, // Hidden in the 300 to 500 rows.
    results: {},
    final: { step: "category", wagers: {}, marks: {} },
  };
  save();
  render();
  Sounds.play("start");
}

/* ---------- Board ---------- */

function render() {
  $("setup").hidden = Boolean(state);
  $("game").hidden = $("game-actions").hidden = $("game-code").hidden = !state;
  resetCodeButtons();
  if (!state) {
    $("team-inputs").replaceChildren();
    for (let i = 0; i < 3; i++) addTeamInput();
    return;
  }
  renderBoard();
  renderScores();
}

function renderBoard() {
  const { categories } = state.board;
  const tiles = categories.map((c) => el("div", { className: "category", textContent: c.name }));
  let left = 0;
  for (let r = 0; r < LEVELS.length; r++) {
    for (let c = 0; c < categories.length; c++) {
      const key = `${c}-${r}`;
      const played = isPlayed(key);
      const tile = button(String(valueOf(key)), () => openClue(key), "tile");
      tile.dataset.key = key;
      if (r === 0) tile.classList.add("first");
      if (played) {
        const winner = Object.entries(state.results[key].marks).find(([, mark]) => mark > 0);
        tile.classList.add("played");
        tile.classList.toggle("missed", !winner);
        tile.dataset.value = valueOf(key); // Still shows faintly under the scratches.
        tile.replaceChildren(el("span", { textContent: winner ? state.teams[winner[0]] : "No one" }));
      } else {
        left++;
      }
      tile.setAttribute("aria-label", `${categories[c].name}, ${valueOf(key)} gp${played ? ", played" : ""}`);
      tiles.push(tile);
    }
  }
  $("board").replaceChildren(...tiles);
  $("final-btn").classList.toggle("ready", left === 0);

  const started = Object.keys(state.results).some(isPlayed);
  $("status").textContent = left === 0
    ? "Every room is cleared. Time for the final boss."
    : started
      ? `${left} ${left === 1 ? "room" : "rooms"} left.`
      : `Initiative: ${state.teams.map((name, i) => `${name} ${state.rolls[i]}`).join(", ")}. First pick: ${state.teams[state.picks]}.`;
}

function renderScores() {
  $("scores").replaceChildren(...state.teams.map((name, i) => {
    const card = button("", () => {
      state.picks = i;
      save();
      syncPhones();
      renderScores();
    }, "score");
    card.title = "Click to give this team the next pick";
    card.classList.toggle("picks", state.picks === i);
    card.append(
      el("span", { className: "name", textContent: name }),
      el("span", { className: "gp", textContent: gp(score(i)) }),
      el("span", { className: "turn", textContent: state.picks === i ? "Picks next" : "" }),
    );
    return card;
  }));
}

// The next game is dealt as soon as its code is needed, so the host can copy the
// code before the game starts. It is saved, so a refresh can't change the game.
function nextCode() {
  if (nextGame) return nextGame;
  try {
    nextGame = localStorage.getItem(NEXT_KEY);
  } catch {
    // Without saving, the code still works until the page is refreshed.
  }
  if (!isGameCode(nextGame || "")) {
    nextGame = dealFreshGame().code;
    try {
      localStorage.setItem(NEXT_KEY, nextGame);
    } catch {
      // Same as above.
    }
  }
  return nextGame;
}
function clearNextCode() {
  nextGame = null;
  try {
    localStorage.removeItem(NEXT_KEY);
  } catch {
    // Nothing was saved.
  }
}

// The code unlocks every answer and players can see this screen, so it is copied
// without being shown. It only appears if the browser blocks copying.
function resetCodeButtons() {
  clearTimeout(codeWait);
  codeWait = null;
  for (const b of document.querySelectorAll(".copy-code")) b.textContent = "Copy game code";
}
async function copyCode(event) {
  const b = event.currentTarget;
  const code = state ? state.session : nextCode();
  let text = "Game code copied";
  let seconds = 3;
  try {
    await navigator.clipboard.writeText(code);
  } catch {
    text = `Game code: ${code}`;
    seconds = 15;
  }
  resetCodeButtons();
  b.textContent = text;
  codeWait = setTimeout(resetCodeButtons, seconds * 1000);
}

/* ---------- Dialog ---------- */

// Tells the host page (answers.html) which clue is on screen.
function setOpen(key) {
  if (state.open !== key) setBuzz(false);
  state.open = key;
  save();
  syncPhones();
}

/* ---------- Phone buzzers ---------- */

function setBuzz(open, winner = null) {
  // Each opening is a new round, so a late buzz from an earlier one is ignored.
  // Rounds follow the clock, so they never repeat after the board is refreshed.
  buzz = { round: open ? Math.max(buzz.round + 1, Date.now()) : buzz.round, open, winner };
  state.buzzed = winner ? `${winner.name} (${state.teams[winner.team]})` : null;
  save();
}
function missedTeams(key) {
  const marks = state.results[key]?.marks || {};
  return state.teams.map((_, i) => i).filter((i) => marks[i] < 0);
}
function phoneMode() {
  const key = state.open;
  if (!key) return "idle";
  if (key === "final") return "final";
  if (state.results[key]?.revealed) return "done";
  if (key === state.crit) return "solo";
  if (buzz.winner) return "buzzed";
  return buzz.open ? "open" : "closed";
}
function syncPhones() {
  if (!state?.room) return;
  // Everything here reaches the players' phones, so it must never hold an answer.
  Buzzers.send({
    teams: state.teams,
    scores: state.teams.map((_, i) => score(i)),
    picks: state.picks,
    mode: phoneMode(),
    round: buzz.round,
    winner: buzz.winner,
    missed: missedTeams(state.open),
    solo: phoneMode() === "solo" ? state.picks : null,
  });
}
function openBuzzers() {
  if (!state.room || !["closed", "buzzed"].includes(phoneMode())) return;
  stopTimer();
  setBuzz(true);
  Sounds.play("open");
  syncPhones();
  redrawClue?.();
}

Buzzers.onBuzz = (player, round) => {
  if (phoneMode() !== "open" || round !== buzz.round || missedTeams(state.open).includes(player.team)) return;
  setBuzz(false, player);
  syncPhones();
  Sounds.play("buzz", player.team);
  redrawClue?.();
  startTimer(ANSWER_SECONDS);
};
Buzzers.onChange = () => {
  renderInviteButton();
  redrawInvite?.();
};

function renderInviteButton() {
  const count = Buzzers.players().length;
  $("invite-btn").textContent = count ? `Phone buzzers: ${count}` : "Phone buzzers";
}

// The QR code maker is only needed here, so it isn't loaded with the page.
let qrScript = null;
function loadQr() {
  qrScript ??= new Promise((resolve, reject) => {
    document.head.append(el("script", { src: "vendor/qrcode-generator-1.4.4.js", onload: resolve, onerror: reject }));
  });
  return qrScript;
}

async function openInvite() {
  const problem = (title, fix) => show({}, topBar("Phone buzzers"), el("div", { className: "clue-main" },
    el("p", { className: "clue-text", textContent: title }),
    el("p", { className: "sub", textContent: fix })));
  if (location.protocol === "file:") {
    problem("Phones can't open a file on this computer", "Open the game from its web address instead, then come back here.");
    return;
  }
  if (!Buzzers.available()) {
    problem("This browser can't run the phone buzzers", "Open the game from its https address in Chrome, Edge, Firefox or Safari.");
    return;
  }
  const game = state;
  try {
    // The room is separate from the game code, so the link never leads to the answers.
    const [made] = await Promise.all([game.room ? null : newRoom(), loadQr()]);
    if (state !== game || dialog.open) return; // The host moved on while this loaded.
    if (!game.room) Object.assign(game, made);
  } catch {
    qrScript = null;
    if (state === game && !dialog.open) problem("The phone buzzers didn't load", "Check this computer's internet, then try again.");
    return;
  }
  save();
  Buzzers.start(state.room, state.roomKey);
  syncPhones();

  const link = new URL(`buzz.html#${state.room}`, location.href).href;
  const qr = qrcode(0, "M");
  qr.addData(link);
  qr.make();
  const image = el("div", { className: "qr" });
  image.innerHTML = qr.createSvgTag({ scalable: true, margin: 4 });
  const copy = button("Copy link", async () => {
    try {
      await navigator.clipboard.writeText(link);
      copy.textContent = "Copied";
    } catch {
      copy.textContent = "Select the link to copy it";
    }
  });
  const status = el("p", { className: "sub" });
  const list = el("div", { className: "joined" });
  redrawInvite = () => {
    const players = Buzzers.players();
    status.textContent = !Buzzers.online()
      ? "Connecting… If this takes a while, check this computer's internet."
      : players.length ? `${players.length} joined` : "Ready. Waiting for players to join.";
    list.replaceChildren(...state.teams.map((team, i) => el("p", {},
      el("b", { textContent: `${team}: ` }),
      players.filter((p) => p.team === i).map((p) => p.name).join(", ") || "no one yet")));
  };
  redrawInvite();
  show({}, topBar("Phone buzzers"), el("div", { className: "invite" }, image, el("div", {},
    el("h2", { textContent: "Scan to join" }),
    el("a", { href: link, target: "_blank", textContent: link }), copy, status, list)));
}

function show(shortcuts, ...children) {
  keys = shortcuts;
  body.className = "room";
  body.replaceChildren(...children);
  if (!dialog.open) {
    dialog.showModal();
    dialog.focus(); // Otherwise the sound button gets a focus ring on every clue.
  }
}
function topBar(title) {
  return el("div", { className: "clue-top" }, el("span", { textContent: title }),
    el("div", { className: "actions" }, soundButton(), button("Back to board", () => dialog.close())));
}

const soundLabel = () => `Sound: ${Sounds.isMuted() ? "off" : "on"}`;
const soundButton = () => button(soundLabel(), toggleSound, "sound");
function toggleSound() {
  Sounds.toggle();
  for (const b of document.querySelectorAll(".sound")) b.textContent = soundLabel();
}

function startTimer(seconds) {
  stopTimer();
  const bar = body.querySelector(".timer");
  bar.classList.remove("done", "low");
  Sounds.startClock(seconds);
  for (const old of bar.firstChild.getAnimations()) old.cancel();
  timer = {
    // The browser animates the bar by itself, which stays smooth on a busy computer.
    sweep: bar.firstChild.animate({ transform: ["scaleX(1)", "scaleX(0)"] }, { duration: seconds * 1000, fill: "forwards" }),
    waits: [
      setTimeout(() => bar.classList.add("low"), (seconds - (seconds >= 30 ? 10 : 5)) * 1000),
      setTimeout(() => {
        stopTimer();
        bar.classList.add("done");
        Sounds.play("timeUp");
      }, seconds * 1000),
    ],
  };
}
function stopTimer() {
  timer?.waits.forEach(clearTimeout);
  timer?.sweep.pause();
  timer = null;
  Sounds.stopClock();
}
function timerBar() {
  return el("div", { className: "timer" }, el("i"));
}
function playMark(value) {
  if (value) Sounds.play(value > 0 ? "right" : "wrong");
}
function markCard(name, current, onMark, extra) {
  const make = (text, value, className) => {
    const b = button(text, () => onMark(current === value ? 0 : value), className);
    b.setAttribute("aria-pressed", current === value);
    b.setAttribute("aria-label", `${name}: ${text}`);
    return b;
  };
  const card = el("div", { className: "mark" }, el("b", { textContent: name }));
  if (extra) card.append(extra);
  card.append(el("div", {}, make("Right", 1, "right"), make("Wrong", -1, "wrong")));
  return card;
}

/* ---------- Clues ---------- */

function clueText(text) {
  return el("p", { className: `clue-text ${text.length > 80 ? "long" : ""}`, textContent: text });
}

function openClue(key) {
  setOpen(key);
  if (key === state.crit && !isPlayed(key)) {
    Sounds.play("natural20");
    openCrit(key);
  } else {
    if (!isPlayed(key)) Sounds.play("clue");
    openQuestion(key, state.results[key] || { marks: {} });
  }
}

function openCrit(key) {
  const picker = state.picks;
  const cap = wagerCap(boardScore(picker));
  const input = el("input", { type: "number", min: 0, max: cap, step: 1, value: valueOf(key), required: true });
  const form = el("form", { className: "clue-main", onsubmit(event) {
    event.preventDefault();
    Sounds.play("clue");
    openQuestion(key, { marks: {}, wager: cleanWager(input.value, cap), team: picker });
  } });
  const die = el("img", { className: "d20", src: "assets/d20.svg", alt: "A d20 showing 20" });
  form.append(
    die,
    el("p", { className: "clue-text title", textContent: "Natural 20!" }),
    el("p", { className: "sub", textContent: `Only ${state.teams[picker]} can answer. Wager up to ${gp(cap)}.` }),
    el("label", { className: "sub" }, "Wager ", input),
    el("button", { className: "primary big", textContent: "Show the clue" }),
  );
  show({}, topBar(clueAt(key).category), form);
  input.select();
}

function openQuestion(key, result) {
  const { category, clue, answer } = clueAt(key);
  const isCrit = result.wager !== undefined;
  const players = isCrit ? [result.team] : state.teams.map((_, i) => i);

  const commit = () => {
    state.results[key] = result;
    save();
    renderBoard();
    renderScores();
    syncPhones();
  };
  const reveal = () => {
    if (result.revealed) return;
    stopTimer();
    result.revealed = true;
    Sounds.play("reveal");
    setBuzz(false);
    commit();
    draw();
  };
  const mark = (team, value) => {
    if (!players.includes(team)) return;
    playMark(value);
    if (value) result.marks[team] = value;
    else delete result.marks[team];
    if (value > 0) {
      // Only one team can win a clue, and the winner picks next.
      for (const other of players) if (other !== team && result.marks[other] > 0) delete result.marks[other];
      result.revealed = true;
      state.picks = team;
      setBuzz(false);
    }
    stopTimer();
    if (value < 0 && !result.revealed && !isCrit) {
      // A miss passes the clue on: buzzers open for every team still in.
      state.results[key] = result;
      setBuzz(missedTeams(key).length < players.length);
    }
    commit();
    draw();
  };

  function draw() {
    const main = el("div", { className: "clue-main" }, clueText(clue));
    main.append(result.revealed
      ? el("p", { className: "answer", textContent: answer })
      : el("div", { className: "actions" }, button("Start timer", () => startTimer(ANSWER_SECONDS), "big"), button("Reveal answer", reveal, "primary big")));

    const phones = state.room && !result.revealed && !isCrit;
    if (phones) {
      const missed = missedTeams(key).length;
      main.prepend(el("p", { className: `buzz-line ${buzz.winner ? "hit" : ""}`, textContent:
        buzz.winner ? `${state.buzzed} buzzed first!`
          : buzz.open ? "Buzzers are open"
            : missed === players.length ? "Every team has missed" : "Buzzers are closed" }));
      if (!buzz.open && missed < players.length) {
        main.querySelector(".actions").prepend(button(buzz.winner ? "Reopen buzzers" : "Open buzzers", openBuzzers, "big"));
      }
    }

    const shortcuts = { r: reveal, b: openBuzzers };
    if (!result.revealed) shortcuts.t = () => startTimer(ANSWER_SECONDS);
    players.forEach((team) => {
      const toggle = (value) => () => mark(team, result.marks[team] === value ? 0 : value);
      shortcuts[team + 1] = toggle(1);
      shortcuts[`shift+${team + 1}`] = toggle(-1);
    });

    show(
      shortcuts,
      topBar(`${category}, ${isCrit ? `wager ${gp(result.wager)}` : gp(valueOf(key))}`),
      main,
      ...(result.revealed ? [] : [timerBar()]),
      el("div", { className: "marks" }, ...players.map((team) =>
        markCard(state.teams[team], result.marks[team], (value) => mark(team, value)))),
      el("p", { className: "keys", textContent: `${phones ? "B buzzers, " : ""}T timer, R reveal, M sound, 1 to 6 right, Shift + 1 to 6 wrong, Esc back` }),
    );
  }
  redrawClue = draw;
  draw();
}

/* ---------- Final boss ---------- */

function openFinal() {
  setOpen("final");
  const final = state.final;
  const boss = state.board.final;
  const go = (step, sound) => () => {
    stopTimer();
    if (sound) Sounds.play(sound);
    final.step = step;
    save();
    openFinal();
  };
  const main = el("div", { className: "clue-main" });
  const top = topBar(`Final boss: ${boss.category}`);

  if (final.step === "category") {
    main.append(
      el("p", { className: "clue-text title", textContent: boss.category }),
      el("p", { className: "sub", textContent: `Write your wager on paper. You can bet everything you have, or up to ${gp(MIN_WAGER_CAP)} if you have less than that.` }),
      button("Show the clue", go("clue", "clue"), "primary big"),
    );
    show({}, top, main);
  } else if (final.step === "clue") {
    main.append(
      clueText(boss.clue),
      el("p", { className: "sub", textContent: "Write your answer on paper." }),
      el("div", { className: "actions" }, button("Start timer", () => startTimer(FINAL_SECONDS), "big"), button("Reveal answer", go("answer", "reveal"), "primary big")),
    );
    show({ t: () => startTimer(FINAL_SECONDS), r: go("answer", "reveal") }, top, main, timerBar());
  } else if (final.step === "answer") {
    main.append(
      clueText(boss.clue),
      el("p", { className: "answer", textContent: boss.answer }),
      button("Crown the winner", go("winner", "winner"), "primary big"),
    );
    const cards = state.teams.map((name, i) => {
      const cap = wagerCap(boardScore(i));
      const input = el("input", {
        type: "number", min: 0, max: cap, value: final.wagers[i] ?? "",
        oninput() {
          final.wagers[i] = cleanWager(input.value, cap);
          save();
          renderScores();
        },
        onchange() { input.value = final.wagers[i] ?? ""; },
      });
      return markCard(`${name}, ${gp(boardScore(i))}`, final.marks[i], (value) => {
        final.marks[i] = value;
        playMark(value);
        save();
        renderScores();
        openFinal();
      }, el("label", {}, "Wager", input));
    });
    show({}, top, main, el("div", { className: "marks" }, ...cards));
  } else {
    const ranked = state.teams.map((name, i) => ({ name, total: score(i) })).sort((a, b) => b.total - a.total);
    const winners = ranked.filter((t) => t.total === ranked[0].total).map((t) => t.name);
    main.append(
      el("p", { className: "clue-text title", textContent: winners.length > 1 ? `${winners.join(" and ")} share the hoard!` : `The hoard goes to ${winners[0]}!` }),
      el("ol", { className: "standings" }, ...ranked.map((t) => el("li", {}, el("span", { textContent: t.name }), el("b", { textContent: gp(t.total) })))),
      button("Fix the final scores", go("answer")),
    );
    show({}, top, main);
  }
}

/* ---------- Countdown ---------- */

function tick() {
  const now = new Date();
  const year = now.getFullYear();
  if (now.getMonth() === 0 && now.getDate() === 1) {
    $("countdown").textContent = `Happy New Year ${year}!`;
    return;
  }
  const seconds = Math.ceil((new Date(year + 1, 0, 1) - now) / 1000);
  const d = Math.floor(seconds / 86400);
  const h = Math.floor(seconds / 3600) % 24;
  const m = Math.floor(seconds / 60) % 60;
  const pad = (n) => String(n).padStart(2, "0");
  $("countdown").textContent = `${year + 1} in ${d ? `${d}d ` : ""}${pad(h)}:${pad(m)}:${pad(seconds % 60)}`;
}

/* ---------- Events ---------- */

$("add-team").onclick = addTeamInput;
$("setup-form").onsubmit = (event) => {
  event.preventDefault();
  startGame([...$("team-inputs").querySelectorAll("input")].map((input, i) => input.value.trim() || DEFAULT_TEAMS[i]));
};
$("invite-btn").onclick = openInvite;
$("final-btn").onclick = () => {
  if (state.final.step === "category") Sounds.play("boss");
  openFinal();
};
$("sound-btn").onclick = toggleSound;
for (const b of document.querySelectorAll(".copy-code")) b.onclick = copyCode;
$("new-btn").onclick = () => {
  if (!confirm("Start a new game? This clears all scores.")) return;
  Buzzers.stop();
  renderInviteButton();
  state = null;
  save();
  render();
};
dialog.addEventListener("close", () => {
  stopTimer();
  keys = {};
  redrawClue = redrawInvite = null;
  setOpen(null);
  renderBoard();
  renderScores();
});
document.addEventListener("keydown", (event) => {
  if (event.repeat || event.metaKey || event.ctrlKey || event.altKey || event.target.matches("input")) return;
  if (event.key.toLowerCase() === "m") toggleSound();
  if (!dialog.open) return;
  const digit = /^(?:Digit|Numpad)([1-6])$/.exec(event.code);
  const action = keys[digit ? `${event.shiftKey ? "shift+" : ""}${digit[1]}` : event.key.toLowerCase()];
  if (action) {
    event.preventDefault();
    action();
  }
});

$("sound-btn").textContent = soundLabel();
if (state?.room && !state.roomKey) delete state.room; // From before signed messages. Players scan a new code.
if (state?.room) Buzzers.start(state.room, state.roomKey);
if (state) setOpen(null);
render();
tick();
setInterval(tick, 1000);
