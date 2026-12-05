"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useSyncExternalStore } from "react";

/* UI sounds, synthesised with the Web Audio API.
   No audio files to download: each sound is a couple of short oscillator
   "blips" with a fast envelope. Sounds are on by default, can be muted with
   the speaker toggle (saved in localStorage), and start muted for visitors
   who ask for reduced motion. The AudioContext is created lazily on the
   first click, which also satisfies browser autoplay rules. */

const SoundContext = createContext({ enabled: false, play: () => {}, toggle: () => {} });

// Each sound: list of notes [startOffsetSec, freqFrom, freqTo, durationSec, type, gain]
const SOUNDS = {
  click:     [[0, 1400, 900, 0.035, "triangle", 0.18]],
  pop:       [[0, 420, 920, 0.09, "sine", 0.25]],
  toggleOn:  [[0, 520, 520, 0.06, "sine", 0.2], [0.07, 780, 780, 0.09, "sine", 0.2]],
  toggleOff: [[0, 780, 780, 0.06, "sine", 0.2], [0.07, 520, 520, 0.09, "sine", 0.2]],
  copy:      [[0, 880, 880, 0.05, "sine", 0.18], [0.06, 1320, 1320, 0.12, "sine", 0.16]],
  like:      [[0, 600, 1200, 0.08, "sine", 0.22], [0.08, 1200, 1600, 0.1, "triangle", 0.12]],
};

const MASTER_VOLUME = 0.6;

/* Tiny external store for the on/off preference (localStorage-backed). */
let soundOn = null;
const listeners = new Set();

function readSoundOn() {
  if (soundOn === null) {
    soundOn = true;
    try {
      const saved = localStorage.getItem("sound");
      if (saved === "off") soundOn = false;
      else if (saved !== "on" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) soundOn = false;
    } catch { /* storage blocked (private mode) */ }
  }
  return soundOn;
}

function writeSoundOn(next) {
  soundOn = next;
  try { localStorage.setItem("sound", next ? "on" : "off"); } catch { /* storage blocked (private mode) */ }
  listeners.forEach((l) => l());
}

const subscribe = (l) => { listeners.add(l); return () => listeners.delete(l); };

export function SoundProvider({ children }) {
  const enabled = useSyncExternalStore(subscribe, readSoundOn, () => false);
  const ctxRef = useRef(null);

  const getCtx = () => {
    if (typeof window === "undefined") return null;
    if (!ctxRef.current) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctxRef.current = new AC();
    }
    if (ctxRef.current.state === "suspended") ctxRef.current.resume();
    return ctxRef.current;
  };

  const synth = useCallback((name) => {
    const notes = SOUNDS[name];
    const ctx = notes && getCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    for (const [offset, from, to, dur, type, gain] of notes) {
      const osc = ctx.createOscillator();
      const amp = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(from, now + offset);
      osc.frequency.exponentialRampToValueAtTime(to, now + offset + dur);
      amp.gain.setValueAtTime(0.0001, now + offset);
      amp.gain.exponentialRampToValueAtTime(gain * MASTER_VOLUME, now + offset + 0.005);
      amp.gain.exponentialRampToValueAtTime(0.0001, now + offset + dur);
      osc.connect(amp).connect(ctx.destination);
      osc.start(now + offset);
      osc.stop(now + offset + dur + 0.02);
    }
  }, []);

  const play = useCallback((name = "click") => {
    if (readSoundOn()) synth(name);
  }, [synth]);

  /* One delegated listener gives sounds to every 3D button and any element
     that opts in with data-sound="click|pop|…" — no per-component wiring. */
  useEffect(() => {
    const onClick = (e) => {
      const el = e.target.closest?.("[data-sound], .btn3d");
      if (!el) return;
      const name = el.dataset.sound || "click";
      if (name !== "none") play(name);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [play]);

  const toggle = useCallback(() => {
    const next = !readSoundOn();
    writeSoundOn(next);
    // Always give audible feedback when turning sound on.
    if (next) synth("toggleOn");
  }, [synth]);

  return (
    <SoundContext.Provider value={{ enabled, play, toggle }}>
      {children}
    </SoundContext.Provider>
  );
}

export const useSound = () => useContext(SoundContext);
