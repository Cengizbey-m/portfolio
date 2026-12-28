"use client";

import * as React from "react";

const KEY = "cengiz.muted.v1";
const CHANGE = "sound";

let audio: AudioContext | undefined;

/** Off until somebody switches it on. Nobody asked for a beep in an open-plan office. */
function isOn() {
  try {
    return localStorage.getItem(KEY) === "0";
  } catch {
    return false;
  }
}

export function setSound(on: boolean) {
  try {
    localStorage.setItem(KEY, on ? "0" : "1");
  } catch {
    return;
  }
  dispatchEvent(new Event(CHANGE));
  if (on) sfx.unlock();
}

function subscribe(tell: () => void) {
  addEventListener(CHANGE, tell);
  return () => removeEventListener(CHANGE, tell);
}

export const useSound = () => React.useSyncExternalStore(subscribe, isOn, () => false);

/** Plays notes one after the other: [frequency in Hz, length in seconds]. */
function play(shape: OscillatorType, ...notes: [number, number][]) {
  if (!isOn()) return;
  audio ??= new AudioContext();
  void audio.resume();
  let at = audio.currentTime;
  for (const [frequency, length] of notes) {
    const tone = audio.createOscillator();
    const volume = audio.createGain();
    tone.type = shape;
    tone.frequency.value = frequency;
    volume.gain.setValueAtTime(0, at);
    volume.gain.linearRampToValueAtTime(0.045, at + 0.01);
    volume.gain.exponentialRampToValueAtTime(0.0001, at + length);
    tone.connect(volume).connect(audio.destination);
    tone.start(at);
    tone.stop(at + length + 0.02);
    at += length;
  }
}

export const sfx = {
  move: () => play("sine", [660, 0.05]),
  good: () => play("square", [1200, 0.05]),
  over: () => play("sawtooth", [392, 0.12], [311, 0.16], [233, 0.22]),
  unlock: () => play("triangle", [523, 0.09], [659, 0.09], [784, 0.16]),
  tone: (frequency: number) => play("sine", [frequency, 0.22]),
};
