"use strict";

// The board's side of the phone buzzers. It listens on every relay, so a phone
// can use whichever one it can reach.
const Buzzers = (() => {
  const SILENT_MS = 14000; // Phones check in every 4 seconds.
  let room = null;
  let cipher = null;
  let relays = [];
  let sweep = null;
  let latest = null; // The last game state for phones.
  let sentAt = 0;
  let order = 0;
  const players = new Map(); // phone id -> { id, name, team, seen }

  const api = {
    onBuzz: () => {},
    onChange: () => {},
    available: relayAvailable,
    online: () => relays.some((relay) => relay.ready),
    players: () => [...players.values()],
    start,
    stop,
    send,
  };

  async function start(name) {
    if (room === name || !relayAvailable()) return;
    room = name;
    const opened = await openRoom(name);
    if (room !== name) return; // Stopped while opening.
    cipher = opened;
    relays = RELAYS.map((url) => new Relay(url, cipher.toBoard, receive, () => {
      api.onChange();
      publish();
    }));
    sweep = setInterval(() => {
      for (const [id, player] of players) {
        if (Date.now() - player.seen > SILENT_MS) {
          players.delete(id);
          api.onChange();
        }
      }
    }, 3000);
  }

  function stop() {
    if (!room) return;
    clearInterval(sweep);
    const old = relays;
    latest = { type: "end" };
    publish();
    room = cipher = latest = null;
    relays = [];
    players.clear();
    setTimeout(() => old.forEach((relay) => relay.close()), 1000); // Let the goodbye go out first.
  }

  async function receive(bytes) {
    const from = cipher;
    const message = await from?.unseal(bytes);
    if (!message || from !== cipher || !latest) return;
    const name = String(message.name ?? "").trim().slice(0, 20);
    const id = String(message.id ?? "").slice(0, 40);
    let isNew = message.type === "hello";
    if (name && id && Number.isInteger(message.team) && latest.teams[message.team]) {
      const known = players.get(id);
      const player = { id, name, team: message.team, seen: Date.now() };
      players.set(id, player);
      if (known?.name !== name || known.team !== player.team) {
        isNew = true;
        api.onChange();
      }
      if (message.type === "buzz") api.onBuzz({ id, name, team: player.team }, message.round);
    }
    // Phones checking in also trigger the regular update. Timers can't be
    // trusted for that, because browsers slow them down in hidden windows.
    if (isNew || Date.now() - sentAt > 2500) publish();
  }

  function send(snapshot) {
    latest = { type: "state", ...snapshot };
    publish();
  }

  async function publish() {
    if (!cipher || !latest) return;
    const [to, out, channel] = [cipher, relays, cipher.toPhones];
    sentAt = Date.now();
    // Always rising, even after the board is refreshed, so phones can skip old news.
    order = Math.max(order + 1, sentAt);
    const bytes = await to.seal({ ...latest, order });
    for (const relay of out) relay.send(channel, bytes);
  }

  return api;
})();
