"use strict";

// Every sound is made here with Web Audio, so there are no files to load.
// The screen always shows the same thing, so the game works fine without sound.
const Sounds = (() => {
  const MUTE_KEY = "dungeon-jeopardy-muted";
  let audio = null;
  let master = null;
  let clock = null; // The running timer's own channel and notes, so it can be cut off.
  let noise = null; // One second of static, shared by every hiss.
  let muted = false;
  try {
    muted = localStorage.getItem(MUTE_KEY) === "1";
  } catch {
    // Sound just starts switched on.
  }

  function ready() {
    if (!audio) {
      audio = new AudioContext();
      master = audio.createGain();
      master.gain.value = muted ? 0 : 0.7;
      master.connect(audio.createDynamicsCompressor()).connect(audio.destination);
    }
    // Browsers pause sound until someone clicks or presses a key.
    if (audio.state !== "running") audio.resume().catch(() => {});
  }

  /* ---------- Building blocks. Times are in seconds from now. ---------- */

  function shape(source, at, length, volume, out) {
    const start = audio.currentTime + 0.02 + at;
    const gain = audio.createGain();
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(volume, start + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + length);
    source.connect(gain).connect(out);
    source.start(start);
    source.stop(start + length + 0.02);
    return start;
  }
  const pitch = (midi) => 440 * 2 ** ((midi - 69) / 12); // 60 is middle C.
  function note(midi, at, length, { type = "triangle", volume = 0.25, slideTo, out = master } = {}) {
    const tone = audio.createOscillator();
    tone.type = type;
    if (out === clock?.out) clock.tones.push(tone);
    const start = shape(tone, at, length, volume, out);
    tone.frequency.setValueAtTime(pitch(midi), start);
    if (slideTo) tone.frequency.exponentialRampToValueAtTime(pitch(slideTo), start + length);
  }
  function hiss(at, length, { frequency = 1500, volume = 0.3, out = master } = {}) {
    if (!noise) {
      noise = audio.createBuffer(1, audio.sampleRate, audio.sampleRate);
      const data = noise.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    }
    const source = audio.createBufferSource();
    source.buffer = noise;
    source.loop = true;
    const filter = audio.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = frequency;
    source.connect(filter);
    const gate = { connect: (node) => filter.connect(node), start: (t) => source.start(t, Math.random()), stop: (t) => source.stop(t) };
    shape(gate, at, length, volume, out);
  }
  const brass = (midi, at, length, volume = 0.13) => {
    note(midi, at, length, { type: "sawtooth", volume });
    note(midi - 12, at, length, { type: "square", volume: volume / 2 });
  };
  const chord = (notes, at, length, volume) => notes.forEach((midi) => brass(midi, at, length, volume));
  function drumroll(at, length) {
    for (let t = 0; t < length; t += 0.05) hiss(at + t, 0.07, { frequency: 320, volume: 0.15 + 0.45 * (t / length) });
  }

  /* ---------- Sounds ---------- */

  const effects = {
    // A handful of dice, then a fanfare.
    start() {
      [0, 0.09, 0.16, 0.27, 0.36, 0.5].forEach((at) => hiss(at, 0.05, { frequency: 2600, volume: 0.6 }));
      [60, 64, 67].forEach((midi, i) => brass(midi, 0.7 + i * 0.13, 0.18));
      chord([60, 67, 72], 1.1, 0.9, 0.09);
    },
    clue() {
      hiss(0, 0.3, { frequency: 700, volume: 0.25 });
      [57, 64, 69, 76].forEach((midi, i) => note(midi, 0.06 + i * 0.07, 0.35));
    },
    // The die tumbles on screen for 0.9 seconds.
    natural20() {
      drumroll(0, 0.9);
      [67, 72, 76].forEach((midi, i) => brass(midi, 0.95 + i * 0.12, 0.16));
      chord([72, 76, 79], 1.32, 1.1, 0.09);
      [96, 100, 103, 108].forEach((midi, i) => note(midi, 1.4 + i * 0.08, 0.4, { volume: 0.1 }));
    },
    open() {
      note(76, 0, 0.12);
      note(83, 0.11, 0.25);
    },
    // Each team buzzes at its own pitch.
    buzz(team = 0) {
      const midi = 55 + [0, 4, 7, 2, 9, 12][team % 6];
      note(midi, 0, 0.5, { type: "square", volume: 0.45 });
      note(midi + 0.3, 0, 0.5, { type: "sawtooth", volume: 0.45 });
    },
    timeUp() {
      [0, 0.28].forEach((at, i) => {
        note(41, at, i ? 0.8 : 0.22, { type: "sawtooth", volume: 0.3 });
        note(42, at, i ? 0.8 : 0.22, { type: "square", volume: 0.2 });
      });
    },
    reveal() {
      [72, 76, 79, 84].forEach((midi, i) => note(midi, i * 0.05, 0.6, { volume: 0.16 }));
    },
    // A cheer of brass and a spill of gold.
    right() {
      brass(67, 0, 0.12);
      brass(72, 0.12, 0.12);
      chord([72, 76, 79], 0.24, 0.6, 0.09);
      [0.3, 0.38, 0.44, 0.54, 0.62, 0.74].forEach((at, i) => note(98 + (i * 5) % 9, at, 0.18, { volume: 0.1 }));
    },
    wrong() {
      [58, 57, 56].forEach((midi, i) => brass(midi, i * 0.22, 0.2));
      note(55, 0.66, 0.8, { type: "sawtooth", volume: 0.18, slideTo: 50 });
    },
    boss() {
      [0, 0.5, 1].forEach((at) => {
        hiss(at, 0.3, { frequency: 110, volume: 0.9 });
        note(36, at, 0.45, { volume: 0.5, slideTo: 28 });
      });
      chord([45, 51, 57], 1.4, 1.6, 0.09);
    },
    winner() {
      drumroll(0, 1.2);
      [[67, 1.25], [67, 1.4], [67, 1.55], [72, 1.7], [76, 2], [79, 2.3], [76, 2.6], [79, 2.75]].forEach(([midi, at]) => brass(midi, at, 0.2));
      chord([72, 76, 79, 84], 3, 1.8, 0.08);
      for (let i = 0; i < 16; i++) note(91 + (i * 7) % 17, 3.1 + i * 0.09, 0.3, { volume: 0.08 });
    },
  };

  function play(name, ...details) {
    try {
      ready();
      effects[name](...details);
    } catch {
      // No sound in this browser.
    }
  }

  /* ---------- Timer ---------- */

  // The whole countdown is lined up at once, so it keeps perfect time.
  function startClock(seconds) {
    stopClock();
    try {
      ready();
      const out = audio.createGain();
      clock = { out, tones: [] };
      out.connect(master);
      const music = seconds >= 30; // The final boss gets a tune, a clue just ticks.
      const rush = music ? 10 : 5;
      const bass = [45, 41, 48, 43]; // A minor, F, C, G.
      const tune = [0, 7, 12, 15, 12, 7, 10, 7, 0, 7, 12, 16, 19, 16, 12, 7];
      for (let s = 0; s < seconds; s++) {
        const left = seconds - s;
        const hurry = left <= rush;
        const lift = hurry ? rush - left : 0; // Climbs a step every second near the end.
        note(s % 2 ? 79 : 84, s, 0.07, { type: "square", volume: hurry ? 0.16 : 0.09, out });
        if (hurry) {
          note(69 + lift, s, 0.2, { volume: 0.22, out });
          note(69 + lift, s + 0.5, 0.2, { volume: 0.22, out });
          if (left <= 3) [0.25, 0.75].forEach((t) => note(81 + lift, s + t, 0.1, { volume: 0.16, out }));
        } else if (music) {
          const bar = Math.floor(s / 4) % 4;
          const major = bar > 0;
          note(bass[bar], s, 0.8, { volume: 0.26, out });
          for (const half of [0, 1]) {
            let step = tune[(s * 2 + half) % 16];
            if (step % 12 === 3 && major) step++; // Major chords take a major third.
            if (step === 16 && !major) step--;
            note(bass[bar] + 12 + step, s + half / 2, 0.45, { volume: 0.13, out });
          }
        } else {
          note(s % 2 ? 40 : 45, s, 0.3, { volume: 0.3, out });
        }
      }
    } catch {
      // The bar on screen still counts down.
    }
  }
  function stopClock() {
    if (!clock) return;
    // Silence it, then end every note still lined up. Only disconnecting would
    // leave hundreds of them waiting in memory.
    clock.out.gain.value = 0;
    for (const tone of clock.tones) tone.stop();
    clock = null;
  }

  /* ---------- Sound switch ---------- */

  function toggle() {
    muted = !muted;
    if (master) master.gain.value = muted ? 0 : 0.7;
    try {
      localStorage.setItem(MUTE_KEY, muted ? "1" : "0");
    } catch {
      // The choice still lasts until the page is closed.
    }
  }

  return { play, startClock, stopClock, toggle, isMuted: () => muted };
})();
