"use strict";

// The board's side of the phone buzzers. Phones connect straight to this page
// over WebRTC. The public PeerJS server only introduces them to each other.
const PEER_PREFIX = "dungeon-jeopardy-"; // Same prefix as buzz.js.

const Buzzers = (() => {
  const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // 32 letters, no lookalikes.
  const SILENT_MS = 12000; // Phones check in every 2 seconds.
  let peer = null;
  let code = null;
  let watch = null;
  let latest = null; // The last game state sent to phones.
  const links = new Map(); // connection -> { seen, player }

  const api = {
    onBuzz: () => {},
    onChange: () => {},
    newCode: () => Array.from(crypto.getRandomValues(new Uint8Array(6)), (n) => ALPHABET[n % 32]).join(""),
    available: () => typeof Peer !== "undefined",
    online: () => Boolean(peer?.open),
    players: () => [...links.values()].filter((link) => link.player).map((link) => link.player),
    start,
    stop,
    send,
  };

  function start(newCode) {
    if (code === newCode || !api.available()) return;
    code = newCode;
    connect();
    watch = setInterval(check, 3000);
  }

  function stop() {
    if (!code) return;
    clearInterval(watch);
    for (const conn of links.keys()) if (conn.open) conn.send({ type: "end" });
    links.clear();
    const old = peer;
    peer = code = latest = null;
    setTimeout(() => old.destroy(), 500); // Let the goodbye go out first.
  }

  function connect() {
    const mine = new Peer(PEER_PREFIX + code);
    peer = mine;
    mine.on("open", () => api.onChange());
    mine.on("disconnected", () => api.onChange());
    mine.on("error", (error) => console.warn("Buzzers:", error.type)); // check() retries.
    mine.on("connection", (conn) => {
      if (peer !== mine) return conn.close();
      links.set(conn, { seen: Date.now(), player: null });
      conn.on("data", (data) => receive(conn, data));
      conn.on("close", () => drop(conn));
      conn.on("error", () => drop(conn));
    });
  }

  function check() {
    if (peer.destroyed) connect();
    else if (peer.disconnected) peer.reconnect(); // Phones already joined stay connected.
    for (const [conn, link] of links) if (Date.now() - link.seen > SILENT_MS) drop(conn);
  }

  function drop(conn) {
    if (!links.delete(conn)) return;
    conn.close();
    api.onChange();
  }

  function receive(conn, data) {
    const link = links.get(conn);
    if (!link || !latest || typeof data !== "object" || data === null) return;
    link.seen = Date.now();
    if (data.type === "join") {
      const name = String(data.name ?? "").trim().slice(0, 20);
      const id = String(data.id ?? "").slice(0, 40);
      if (!name || !id || !Number.isInteger(data.team) || !latest.teams[data.team]) return;
      // A phone that reconnects replaces its old connection.
      for (const [other, { player }] of links) if (other !== conn && player?.id === id) drop(other);
      link.player = { id, name, team: data.team };
      api.onChange();
    } else if (data.type === "buzz" && link.player) {
      api.onBuzz(link.player, data.round);
    }
    conn.send(latest);
  }

  function send(snapshot) {
    latest = { type: "state", ...snapshot };
    for (const conn of links.keys()) if (conn.open) conn.send(latest);
  }

  return api;
})();
