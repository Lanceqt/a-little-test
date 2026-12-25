"use strict";

// Carries messages between the board and the phones through free public MQTT
// relays, over the same kind of secure connection a website uses. That works
// on networks that stop devices from reaching each other directly.
// The room name in the QR code is the secret: it picks the channel and encrypts
// every message, so the relays only ever see scrambled data.
const RELAYS = ["wss://broker.hivemq.com:8884/mqtt", "wss://broker.emqx.io:8084/mqtt"];
const ROOM_LETTERS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // 32 letters, no lookalikes.
const ROOM_PATTERN = /^[A-HJ-NP-Z2-9]{20}$/;

const newRoom = () => Array.from(crypto.getRandomValues(new Uint8Array(20)), (n) => ROOM_LETTERS[n % 32]).join("");
const relayAvailable = () => Boolean(globalThis.crypto?.subtle && globalThis.WebSocket);

/* ---------- Encryption ---------- */

async function openRoom(room) {
  const digest = (text) => crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  const id = Array.from(new Uint8Array(await digest(`channel ${room}`)).slice(0, 16), (n) => n.toString(16).padStart(2, "0")).join("");
  const key = await crypto.subtle.importKey("raw", await digest(`key ${room}`), "AES-GCM", false, ["encrypt", "decrypt"]);
  return {
    toBoard: `dungeon/${id}/board`,
    toPhones: `dungeon/${id}/phones`,
    async seal(message) {
      const iv = crypto.getRandomValues(new Uint8Array(12));
      const data = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, new TextEncoder().encode(JSON.stringify(message)));
      return joinBytes(iv, new Uint8Array(data));
    },
    // Returns null for anything not sent by someone with the room name.
    async unseal(bytes) {
      try {
        const data = await crypto.subtle.decrypt({ name: "AES-GCM", iv: bytes.slice(0, 12) }, key, bytes.slice(12));
        const message = JSON.parse(new TextDecoder().decode(data));
        return typeof message === "object" ? message : null;
      } catch {
        return null;
      }
    },
  };
}

/* ---------- A small MQTT 3.1.1 client ---------- */

function joinBytes(...parts) {
  const all = new Uint8Array(parts.reduce((sum, part) => sum + part.length, 0));
  let at = 0;
  for (const part of parts) {
    all.set(part, at);
    at += part.length;
  }
  return all;
}
function mqttText(text) {
  const bytes = new TextEncoder().encode(text);
  return joinBytes([bytes.length >> 8, bytes.length & 255], bytes);
}
function mqttPacket(type, ...parts) {
  const content = joinBytes(...parts);
  const size = [];
  let left = content.length;
  do {
    size.push((left % 128) | (left > 127 ? 128 : 0));
    left = Math.floor(left / 128);
  } while (left);
  return joinBytes([type], size, content);
}

// Keeps one relay connected and subscribed to one channel, reconnecting as needed.
class Relay {
  constructor(url, channel, onMessage, onChange) {
    Object.assign(this, { url, channel, onMessage, onChange, ready: false, closed: false });
    this.keepAlive = setInterval(() => this.ready && this.socket.send(mqttPacket(0xc0)), 25000);
    this.connect();
  }

  connect() {
    clearTimeout(this.retry);
    if (this.closed) return;
    const socket = new WebSocket(this.url, "mqtt");
    socket.binaryType = "arraybuffer";
    this.socket = socket;
    let waiting = new Uint8Array(0);
    const giveUp = setTimeout(() => socket.close(), 8000);
    socket.onopen = () => {
      const client = `dungeon-${newRoom().slice(0, 12)}`;
      socket.send(mqttPacket(0x10, mqttText("MQTT"), [4, 2, 0, 90], mqttText(client)));
    };
    socket.onmessage = ({ data }) => {
      if (socket !== this.socket) return;
      waiting = joinBytes(waiting, new Uint8Array(data));
      for (;;) {
        // One message can hold several packets, or only part of one.
        let size = 0;
        let at = 1;
        let byte = 128;
        while (byte & 128) {
          if (at >= waiting.length) return;
          byte = waiting[at];
          size += (byte & 127) * 128 ** (at - 1);
          at++;
        }
        if (waiting.length < at + size) return;
        const type = waiting[0] >> 4;
        const content = waiting.slice(at, at + size);
        waiting = waiting.slice(at + size);
        if (type === 2) {
          if (content[1] !== 0) return socket.close();
          socket.send(mqttPacket(0x82, [0, 1], mqttText(this.channel), [0]));
        } else if (type === 9) {
          clearTimeout(giveUp);
          this.ready = true;
          this.onChange();
        } else if (type === 3) {
          this.onMessage(content.slice(2 + content[0] * 256 + content[1]));
        }
      }
    };
    socket.onclose = () => {
      clearTimeout(giveUp);
      if (socket !== this.socket) return;
      this.ready = false;
      this.onChange();
      if (!this.closed) this.retry = setTimeout(() => this.connect(), 2000);
    };
  }

  send(channel, bytes) {
    if (this.ready && this.socket.readyState === 1) this.socket.send(mqttPacket(0x30, mqttText(channel), bytes));
  }

  // Phones freeze connections while asleep, so start a new one on waking.
  restart() {
    const old = this.socket;
    this.ready = false;
    this.connect();
    old.close();
  }

  close() {
    this.closed = true;
    clearInterval(this.keepAlive);
    clearTimeout(this.retry);
    this.socket.close();
  }
}
