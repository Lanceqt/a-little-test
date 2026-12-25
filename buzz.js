"use strict";

// The phone's side of the buzzers. The game code is in the link, after the #.
const PEER_PREFIX = "dungeon-jeopardy-"; // Same prefix as buzzers.js.
const SILENT_MS = 8000;

const $ = (id) => document.getElementById(id);
const code = location.hash.slice(1).toUpperCase();
const SAVE_KEY = `dungeon-buzzer-${code}`;

let me = load(); // { id, name, team }
let game = null; // Latest state from the board.
let editing = !me.name;
let ended = false;
let sentRound = null;
let peer = null;
let conn = null;
let lastHeard = 0;

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(SAVE_KEY));
    if (saved?.id) return saved;
  } catch {
    // Start fresh below.
  }
  return { id: Array.from(crypto.getRandomValues(new Uint8Array(12)), (n) => n.toString(16).padStart(2, "0")).join("") };
}
function save() {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(me));
  } catch {
    // The buzzer still works, but a refresh will ask for the name again.
  }
}

/* ---------- Connection ---------- */

function send(message) {
  if (conn?.open) conn.send(message);
}
function join() {
  if (me.name) send({ type: "join", ...me });
  else send({ type: "hello" });
}

// Runs every 2 seconds, and when the phone wakes up. Repairs whatever broke.
function check() {
  if (ended) return;
  if (!peer || peer.destroyed) {
    peer = new Peer();
    peer.on("open", check);
    peer.on("error", (error) => {
      if (error.type === "peer-unavailable") $("note").textContent = "Can't find the game yet. Is the board open? Trying again…";
    });
  } else if (peer.disconnected) {
    peer.reconnect();
  }
  if (conn && Date.now() - lastHeard < SILENT_MS) {
    send({ type: "ping" });
    return;
  }
  if (game) {
    game = null;
    render();
  }
  if (peer.open) connect();
}

function connect() {
  conn?.close();
  const mine = peer.connect(PEER_PREFIX + code, { reliable: true, serialization: "json" });
  conn = mine;
  lastHeard = Date.now(); // Allow this attempt the full wait before retrying.
  mine?.on("open", () => {
    if (conn === mine) join();
  });
  mine?.on("data", (data) => {
    if (conn !== mine) return;
    lastHeard = Date.now();
    if (data.type === "end") {
      ended = true;
      peer.destroy();
    } else {
      game = data;
    }
    render();
  });
  mine?.on("close", () => {
    if (conn === mine) conn = null;
  });
}

/* ---------- Screen ---------- */

function status() {
  const team = me.team;
  const missed = game.missed.includes(team);
  switch (game.mode) {
    case "open":
      if (missed) return ["Your team already missed this one", ""];
      return sentRound === game.round ? ["Buzzing…", "sent"] : ["BUZZ", "live"];
    case "buzzed":
      if (game.winner.id === me.id) return ["You're first! Answer now", "won"];
      if (game.winner.team === team) return [`${game.winner.name} buzzed for your team`, "won"];
      return [`${game.teams[game.winner.team]} buzzed first`, ""];
    case "closed": return [missed ? "Your team already missed this one" : "Get ready…", ""];
    case "solo": return [game.solo === team ? "Natural 20! Your team plays this alone" : `Natural 20 for ${game.teams[game.solo]}`, ""];
    case "done": return ["The answer is on the board", ""];
    case "final": return ["Final boss: write your wager and answer on paper", ""];
    default: return [game.picks === team ? "Your team picks the next room" : `${game.teams[game.picks]} to pick`, ""];
  }
}

function render() {
  const connected = Boolean(game) && !ended;
  $("note").hidden = connected;
  if (ended) $("note").textContent = "This game is over. Ask the host for a new link.";
  else if (!connected) $("note").textContent = "Connecting to the game…";
  $("join").hidden = !connected || !editing;
  $("play").hidden = !connected || editing;
  if (!connected) return;

  if (editing) {
    // Build the list once, so updates from the board don't undo a choice.
    if ($("teams").childElementCount) return;
    $("name").value = me.name || "";
    $("teams").replaceChildren(...game.teams.map((name, i) => {
      const input = Object.assign(document.createElement("input"), { type: "radio", name: "team", value: i, required: true, checked: me.team === i });
      const label = document.createElement("label");
      label.append(input, name);
      return label;
    }));
    return;
  }
  const [text, look] = status();
  $("me").textContent = `${me.name}, ${game.teams[me.team]}: ${game.scores[me.team].toLocaleString()} gp`;
  const button = $("buzz");
  if (look === "won" && button.className !== "won") navigator.vibrate?.(200);
  button.textContent = text;
  button.className = look;
  button.disabled = look !== "live";
}

function press() {
  if (game?.mode !== "open" || $("buzz").disabled || sentRound === game.round) return;
  sentRound = game.round;
  send({ type: "buzz", round: game.round });
  navigator.vibrate?.(40);
  render();
}

$("join").onsubmit = (event) => {
  event.preventDefault();
  const name = $("name").value.trim();
  if (!name) return;
  me = { id: me.id, name, team: Number(new FormData(event.target).get("team")) };
  editing = false;
  save();
  join();
  render();
  navigator.wakeLock?.request("screen").catch(() => {});
};
$("change").onclick = () => {
  editing = true;
  $("teams").replaceChildren();
  render();
};
$("buzz").addEventListener("pointerdown", press); // Faster than waiting for a click.
$("buzz").addEventListener("click", press); // Keyboards and screen readers.
document.addEventListener("visibilitychange", () => {
  if (document.hidden) return;
  if (!editing) navigator.wakeLock?.request("screen").catch(() => {});
  check();
});
addEventListener("hashchange", () => location.reload());

if (typeof Peer === "undefined") {
  $("note").textContent = "The connection was blocked. Turn off any ad or script blocker for this page, then refresh.";
} else if (/^[A-Z2-9]{6}$/.test(code)) {
  check();
  setInterval(check, 2000);
} else {
  $("note").textContent = "This link is missing its game code. Scan the QR code on the board, or ask the host for the link.";
}
