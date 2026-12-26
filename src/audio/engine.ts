import { InstrumentPreset } from '../data/school';

export interface KeyDefinition {
  note: string;
  label: string;
  frequency: number;
  isBlack: boolean;
  computerKey: string;
}

const SEMITONES: Record<string, number> = {
  C: 0,
  'C#': 1,
  D: 2,
  'D#': 3,
  E: 4,
  F: 5,
  'F#': 6,
  G: 7,
  'G#': 8,
  A: 9,
  'A#': 10,
  B: 11,
};

export function noteToFrequency(note: string): number {
  const match = note.match(/^([A-G]#?)(\d)$/);
  if (!match) return 440;
  const [, pitch, octStr] = match;
  const octave = parseInt(octStr, 10);
  const midi = (octave + 1) * 12 + (SEMITONES[pitch] ?? 0);
  return 440 * Math.pow(2, (midi - 69) / 12);
}

export const KEYBOARD_NOTES: KeyDefinition[] = [
  { note: 'C3', label: 'C3', frequency: noteToFrequency('C3'), isBlack: false, computerKey: 'Z' },
  { note: 'C#3', label: 'C#3', frequency: noteToFrequency('C#3'), isBlack: true, computerKey: 'S' },
  { note: 'D3', label: 'D3', frequency: noteToFrequency('D3'), isBlack: false, computerKey: 'X' },
  { note: 'D#3', label: 'D#3', frequency: noteToFrequency('D#3'), isBlack: true, computerKey: 'D' },
  { note: 'E3', label: 'E3', frequency: noteToFrequency('E3'), isBlack: false, computerKey: 'C' },
  { note: 'F3', label: 'F3', frequency: noteToFrequency('F3'), isBlack: false, computerKey: 'V' },
  { note: 'F#3', label: 'F#3', frequency: noteToFrequency('F#3'), isBlack: true, computerKey: 'G' },
  { note: 'G3', label: 'G3', frequency: noteToFrequency('G3'), isBlack: false, computerKey: 'B' },
  { note: 'G#3', label: 'G#3', frequency: noteToFrequency('G#3'), isBlack: true, computerKey: 'H' },
  { note: 'A3', label: 'A3', frequency: noteToFrequency('A3'), isBlack: false, computerKey: 'N' },
  { note: 'A#3', label: 'A#3', frequency: noteToFrequency('A#3'), isBlack: true, computerKey: 'J' },
  { note: 'B3', label: 'B3', frequency: noteToFrequency('B3'), isBlack: false, computerKey: 'M' },
  { note: 'C4', label: 'C4', frequency: noteToFrequency('C4'), isBlack: false, computerKey: 'Q' },
  { note: 'C#4', label: 'C#4', frequency: noteToFrequency('C#4'), isBlack: true, computerKey: '2' },
  { note: 'D4', label: 'D4', frequency: noteToFrequency('D4'), isBlack: false, computerKey: 'W' },
  { note: 'D#4', label: 'D#4', frequency: noteToFrequency('D#4'), isBlack: true, computerKey: '3' },
  { note: 'E4', label: 'E4', frequency: noteToFrequency('E4'), isBlack: false, computerKey: 'E' },
  { note: 'F4', label: 'F4', frequency: noteToFrequency('F4'), isBlack: false, computerKey: 'R' },
  { note: 'F#4', label: 'F#4', frequency: noteToFrequency('F#4'), isBlack: true, computerKey: '5' },
  { note: 'G4', label: 'G4', frequency: noteToFrequency('G4'), isBlack: false, computerKey: 'T' },
  { note: 'G#4', label: 'G#4', frequency: noteToFrequency('G#4'), isBlack: true, computerKey: '6' },
  { note: 'A4', label: 'A4', frequency: noteToFrequency('A4'), isBlack: false, computerKey: 'Y' },
  { note: 'A#4', label: 'A#4', frequency: noteToFrequency('A#4'), isBlack: true, computerKey: '7' },
  { note: 'B4', label: 'B4', frequency: noteToFrequency('B4'), isBlack: false, computerKey: 'U' },
  { note: 'C5', label: 'C5', frequency: noteToFrequency('C5'), isBlack: false, computerKey: 'I' },
];

export type DrumVoice = 'kick' | 'snare' | 'hat' | 'crash';

class ConservatoryAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private analyser: AnalyserNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private volume = 0.65;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.volume;

      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 1024;
      this.analyser.smoothingTimeConstant = 0.82;

      this.masterGain.connect(this.analyser);
      this.analyser.connect(this.ctx.destination);
      this.noiseBuffer = this.createNoiseBuffer(this.ctx);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private createNoiseBuffer(ctx: AudioContext): AudioBuffer {
    const length = ctx.sampleRate * 1.2;
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buffer;
  }

  public setVolume(value: number) {
    this.volume = Math.max(0, Math.min(1, value));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.02);
    }
  }

  public getWaveformData(target: Uint8Array<ArrayBuffer>): boolean {
    if (!this.analyser) return false;
    this.analyser.getByteTimeDomainData(target);
    return true;
  }

  public playNote(note: string, preset: InstrumentPreset, sustainSeconds = 1.45, stagger = 0) {
    if (preset === 'drums') {
      const drumMap: DrumVoice[] = ['kick', 'snare', 'hat', 'crash'];
      const freq = noteToFrequency(note);
      const idx = Math.floor(freq) % drumMap.length;
      this.playDrum(drumMap[idx], stagger);
      return;
    }

    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const now = ctx.currentTime + stagger;
    const freq = noteToFrequency(note);

    const env = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    filter.connect(env);
    env.connect(this.masterGain);

    const oscs: OscillatorNode[] = [];

    if (preset === 'piano') {
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(Math.min(freq * 7.5, 6800), now);
      filter.frequency.exponentialRampToValueAtTime(Math.max(freq * 2, 480), now + sustainSeconds * 0.85);
      filter.Q.value = 0.8;

      const osc1 = ctx.createOscillator();
      osc1.type = 'triangle';
      osc1.frequency.setValueAtTime(freq, now);

      const osc2 = ctx.createOscillator();
      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(freq * 2, now);
      const g2 = ctx.createGain();
      g2.gain.value = 0.24;

      const osc3 = ctx.createOscillator();
      osc3.type = 'sawtooth';
      osc3.frequency.setValueAtTime(freq, now);
      osc3.detune.value = 2.5;
      const g3 = ctx.createGain();
      g3.gain.value = 0.08;

      osc1.connect(filter);
      osc2.connect(g2);
      g2.connect(filter);
      osc3.connect(g3);
      g3.connect(filter);
      oscs.push(osc1, osc2, osc3);

      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(0.36, now + 0.012);
      env.gain.exponentialRampToValueAtTime(0.14, now + 0.22);
      env.gain.exponentialRampToValueAtTime(0.0001, now + sustainSeconds + 0.25);
    } else if (preset === 'guitar') {
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(Math.min(freq * 6, 4800), now);
      filter.frequency.exponentialRampToValueAtTime(Math.max(freq * 1.4, 320), now + sustainSeconds * 0.9);
      filter.Q.value = 1.6;

      const osc1 = ctx.createOscillator();
      osc1.type = 'sawtooth';
      osc1.frequency.setValueAtTime(freq, now);

      const osc2 = ctx.createOscillator();
      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(freq, now);
      osc2.detune.value = -3;
      const g2 = ctx.createGain();
      g2.gain.value = 0.45;

      osc1.connect(filter);
      osc2.connect(g2);
      g2.connect(filter);
      oscs.push(osc1, osc2);

      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(0.28, now + 0.006);
      env.gain.exponentialRampToValueAtTime(0.09, now + 0.18);
      env.gain.exponentialRampToValueAtTime(0.0001, now + sustainSeconds + 0.15);
    } else {
      // Warm vocal/ambient pad
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(900, now);
      filter.frequency.linearRampToValueAtTime(Math.min(freq * 4, 2400), now + 0.45);
      filter.frequency.exponentialRampToValueAtTime(620, now + sustainSeconds + 0.7);
      filter.Q.value = 0.9;

      const osc1 = ctx.createOscillator();
      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(freq, now);

      const osc2 = ctx.createOscillator();
      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(freq, now);
      osc2.detune.value = 6;
      const g2 = ctx.createGain();
      g2.gain.value = 0.25;

      osc1.connect(filter);
      osc2.connect(g2);
      g2.connect(filter);
      oscs.push(osc1, osc2);

      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(0.22, now + 0.26);
      env.gain.exponentialRampToValueAtTime(0.16, now + sustainSeconds * 0.7);
      env.gain.exponentialRampToValueAtTime(0.0001, now + sustainSeconds + 0.9);
    }

    const stopAt = now + sustainSeconds + (preset === 'pad' ? 1.05 : 0.35);
    oscs.forEach((osc) => {
      osc.start(now);
      osc.stop(stopAt);
    });
  }

  public playChord(notes: string[], preset: InstrumentPreset, sustainSeconds = 1.65) {
    const strumDelay = preset === 'guitar' ? 0.048 : preset === 'piano' ? 0.018 : 0.025;
    notes.forEach((note, i) => {
      this.playNote(note, preset === 'drums' ? 'piano' : preset, sustainSeconds, i * strumDelay);
    });
  }

  public playDrum(voice: DrumVoice, delay = 0) {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const now = ctx.currentTime + delay;

    if (voice === 'kick') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(145, now);
      osc.frequency.exponentialRampToValueAtTime(42, now + 0.14);
      gain.gain.setValueAtTime(0.75, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.32);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.36);
      return;
    }

    if (voice === 'snare') {
      if (this.noiseBuffer) {
        const src = ctx.createBufferSource();
        src.buffer = this.noiseBuffer;
        const filter = ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(1850, now);
        filter.Q.value = 0.8;
        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.38, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);
        src.connect(filter);
        filter.connect(gain);
        gain.connect(this.masterGain);
        src.start(now);
        src.stop(now + 0.22);
      }
      const tone = ctx.createOscillator();
      const tGain = ctx.createGain();
      tone.type = 'triangle';
      tone.frequency.setValueAtTime(190, now);
      tone.frequency.exponentialRampToValueAtTime(95, now + 0.08);
      tGain.gain.setValueAtTime(0.28, now);
      tGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.11);
      tone.connect(tGain);
      tGain.connect(this.masterGain);
      tone.start(now);
      tone.stop(now + 0.12);
      return;
    }

    if (this.noiseBuffer) {
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const filter = ctx.createBiquadFilter();
      filter.type = 'highpass';
      filter.frequency.setValueAtTime(voice === 'hat' ? 7200 : 4200, now);
      const gain = ctx.createGain();
      const dur = voice === 'hat' ? 0.08 : 0.75;
      gain.gain.setValueAtTime(voice === 'hat' ? 0.2 : 0.22, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      src.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);
      src.start(now);
      src.stop(now + dur + 0.05);
    }
  }
}

export const audioEngine = new ConservatoryAudioEngine();
