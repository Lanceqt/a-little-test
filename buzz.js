"use strict";

// The phone's side of the buzzers. The room name is in the link, after the #.
const SILENT_MS = 9000;

const $ = (id) => document.getElementById(id);
const room = location.hash.slice(1).toUpperCase();
const SAVE_KEY = `dungeon-buzzer-${room}`;

let me = load(); // { id, name, team }
let game = null; // Latest state from the board.
let editing = !me.name;
let ended = false;
let sentRound = null;
let cipher = null;
let check = null; // Tells real board messages from forged ones.
let relay = null;
let relayNumber = 0;
let lastHeard = 0; // When the board was last heard, or this relay was opened.
let lastOrder = 0;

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

async function send(type, extra = {}) {
  relay?.send(cipher.toBoard, await cipher.seal({ type, ...me, ...extra }));
}

function openRelay() {
  relay?.close();
  lastHeard = Date.now();
  const mine = new Relay(RELAYS[relayNumber % RELAYS.length], cipher.toPhones, (bytes) => relay === mine && receive(bytes), () => {
    if (relay !== mine) return;
    if (mine.ready) send("hello");
    if (!game) render();
  });
  relay = mine;
}

async function receive(bytes) {
  const message = await check(await cipher.unseal(bytes));
  if (!message || ended || !(message.order > lastOrder)) return;
  lastOrder = message.order;
  lastHeard = Date.now();
  if (message.type === "end") {
    ended = true;
    relay.close();
  } else {
    game = message;
  }
  render();
}

function checkIn() {
  if (ended) return;
  if (Date.now() - lastHeard > SILENT_MS || (!game && relay.failed)) {
    // Nothing from the board, or this relay is blocked: try the other relay.
    game = null;
    relayNumber++;
    openRelay();
    render();
  } else {
    send("here");
  }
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
  else if (!connected) {
    $("note").textContent = relay?.ready
      ? "Looking for the board. Is the game still open on the host's screen?"
      : relayNumber > 1 ? "Can't connect. Check this phone's internet. Still trying…" : "Connecting to the game…";
  }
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
  send("buzz", { round: game.round });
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
  send("here");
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
  if (!relay || ended) return;
  if (Date.now() - lastHeard > 5000) {
    lastHeard = Date.now();
    relay.restart(); // The connection went stale while the phone was asleep.
  }
});
addEventListener("hashchange", () => location.reload());

if (!ROOM_PATTERN.test(room)) {
  $("note").textContent = "This link is incomplete or out of date. Scan the QR code on the board again.";
} else if (!relayAvailable()) {
  $("note").textContent = "This browser can't run the buzzer. Open the link in Safari or Chrome.";
} else {
  openRoom(room).then((opened) => {
    cipher = opened;
    check = openChecker(room);
    openRelay();
    setInterval(checkIn, 4000);
    // Send a buzz again until the board reacts, in case one gets lost.
    setInterval(() => {
      if (game?.mode === "open" && sentRound === game.round) send("buzz", { round: game.round });
    }, 700);
  });
}
