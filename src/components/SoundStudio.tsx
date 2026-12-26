import { useCallback, useEffect, useRef, useState } from 'react';
import { Play, Square, Volume2 } from 'lucide-react';
import { CHORD_PRESETS, InstrumentPreset } from '../data/school';
import { audioEngine, DrumVoice, KEYBOARD_NOTES, noteToFrequency } from '../audio/engine';

interface SoundStudioProps {
  initialPreset?: InstrumentPreset;
  embedded?: boolean;
  onEnquire?: (preset: InstrumentPreset) => void;
}

const PRESET_OPTIONS: { id: InstrumentPreset; label: string; caption: string }[] = [
  { id: 'piano', label: 'Piano', caption: 'Warm harmonic triangle & overtone decay' },
  { id: 'guitar', label: 'Guitar', caption: 'Plucked string resonance & strum delay' },
  { id: 'pad', label: 'Vocal Pad', caption: 'Slow-bloom sustained choral timbre' },
  { id: 'drums', label: 'Drums', caption: 'Synthesized kick, snare, hat & crash' },
];

const DRUM_PADS: { id: DrumVoice; label: string; keyHint: string; role: string }[] = [
  { id: 'kick', label: 'Kick Drum', keyHint: '1', role: 'Low pulse anchor' },
  { id: 'snare', label: 'Snare Drum', keyHint: '2', role: 'Crisp backbeat snap' },
  { id: 'hat', label: 'Hi-Hat', keyHint: '3', role: 'Tight eighth subdivision' },
  { id: 'crash', label: 'Brass Crash', keyHint: '4', role: 'Warm shimmer accent' },
];

export function SoundStudio({
  initialPreset = 'piano',
  embedded = false,
  onEnquire,
}: SoundStudioProps) {
  const [preset, setPreset] = useState<InstrumentPreset>(initialPreset);
  const [volume, setVolume] = useState(0.65);
  const [sustain, setSustain] = useState(1.45);
  const [activeNotes, setActiveNotes] = useState<string[]>([]);
  const [activeDrum, setActiveDrum] = useState<DrumVoice | null>(null);
  const [groovePlaying, setGroovePlaying] = useState(false);
  const [lastDisplay, setLastDisplay] = useState<{ label: string; freq: string }>({
    label: 'C4',
    freq: `${noteToFrequency('C4').toFixed(1)} Hz`,
  });

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const grooveTimerRef = useRef<number | null>(null);
  const grooveStepRef = useRef(0);

  useEffect(() => {
    setPreset(initialPreset);
  }, [initialPreset]);

  useEffect(() => {
    audioEngine.setVolume(volume);
  }, [volume]);

  const stopGroove = useCallback(() => {
    if (grooveTimerRef.current !== null) {
      window.clearInterval(grooveTimerRef.current);
      grooveTimerRef.current = null;
    }
    setGroovePlaying(false);
  }, []);

  useEffect(() => {
    return () => stopGroove();
  }, [stopGroove]);

  const flashNote = useCallback((note: string, duration = 420) => {
    setActiveNotes((prev) => (prev.includes(note) ? prev : [...prev, note]));
    window.setTimeout(() => {
      setActiveNotes((prev) => prev.filter((n) => n !== note));
    }, duration);
  }, []);

  const triggerNote = useCallback(
    (note: string) => {
      audioEngine.playNote(note, preset, sustain);
      flashNote(note, Math.min(900, Math.round(sustain * 380)));
      setLastDisplay({
        label: note,
        freq: `${noteToFrequency(note).toFixed(1)} Hz`,
      });
    },
    [flashNote, preset, sustain],
  );

  const triggerChord = useCallback(
    (label: string, notes: string[]) => {
      const targetPreset = preset === 'drums' ? 'piano' : preset;
      audioEngine.playChord(notes, targetPreset, Math.max(sustain, 1.5));
      notes.forEach((n) => flashNote(n, 720));
      setLastDisplay({
        label,
        freq: `${noteToFrequency(notes[0]).toFixed(1)} Hz root`,
      });
    },
    [flashNote, preset, sustain],
  );

  const triggerDrum = useCallback((voice: DrumVoice) => {
    audioEngine.playDrum(voice);
    setActiveDrum(voice);
    setLastDisplay({
      label: voice.toUpperCase(),
      freq: voice === 'kick' ? '58 Hz' : voice === 'snare' ? '1850 Hz' : voice === 'hat' ? '7200 Hz' : '4200 Hz',
    });
    window.setTimeout(() => setActiveDrum((curr) => (curr === voice ? null : curr)), 160);
  }, []);

  const toggleGroove = () => {
    if (groovePlaying) {
      stopGroove();
      return;
    }
    setGroovePlaying(true);
    grooveStepRef.current = 0;

    const runStep = () => {
      const step = grooveStepRef.current % 8;
      if (step === 0 || step === 4 || step === 5) {
        audioEngine.playDrum('kick');
        setActiveDrum('kick');
      } else if (step === 2 || step === 6) {
        audioEngine.playDrum('snare');
        setActiveDrum('snare');
      }
      audioEngine.playDrum('hat');
      setLastDisplay({
        label: `Beat ${Math.floor(step / 2) + 1}.${(step % 2) + 1}`,
        freq: '104 BPM',
      });
      window.setTimeout(() => setActiveDrum(null), 110);
      grooveStepRef.current += 1;
    };

    runStep();
    grooveTimerRef.current = window.setInterval(runStep, 288);
  };

  // Physical computer keyboard interaction
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.repeat || e.metaKey || e.ctrlKey || e.altKey) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      const upper = e.key.toUpperCase();
      if (preset === 'drums') {
        const pad = DRUM_PADS.find((d) => d.keyHint === upper);
        if (pad) {
          e.preventDefault();
          triggerDrum(pad.id);
        }
        return;
      }

      const keyDef = KEYBOARD_NOTES.find((k) => k.computerKey === upper);
      if (keyDef) {
        e.preventDefault();
        triggerNote(keyDef.note);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [preset, triggerDrum, triggerNote]);

  // Smooth real-time oscilloscope waveform loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const buffer = new Uint8Array(new ArrayBuffer(512));
    let rafId = 0;

    const render = () => {
      const width = canvas.width;
      const height = canvas.height;
      ctx.clearRect(0, 0, width, height);

      // Center hairline reference
      ctx.strokeStyle = 'rgba(242, 236, 225, 0.08)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, height / 2);
      ctx.lineTo(width, height / 2);
      ctx.stroke();

      const hasAudio = audioEngine.getWaveformData(buffer);
      ctx.strokeStyle = '#C8A25A';
      ctx.lineWidth = 2;
      ctx.beginPath();

      const sliceWidth = width / buffer.length;
      for (let i = 0; i < buffer.length; i++) {
        const normalized = hasAudio ? (buffer[i] - 128) / 128 : 0;
        const x = i * sliceWidth;
        const y = height / 2 + normalized * (height * 0.4);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const whiteKeys = KEYBOARD_NOTES.filter((k) => !k.isBlack);
  const blackKeys = KEYBOARD_NOTES.filter((k) => k.isBlack);

  // Position black keys cleanly relative to white keys
  const whiteIndexBefore = (blackNote: string): number => {
    const idx = KEYBOARD_NOTES.findIndex((k) => k.note === blackNote);
    return KEYBOARD_NOTES.slice(0, idx).filter((k) => !k.isBlack).length;
  };

  return (
    <section
      aria-label="Interactive Web Audio Sound Studio"
      className={`border border-[rgba(242,236,225,0.12)] bg-[#181816] ${
        embedded ? 'p-6 sm:p-8' : 'p-6 sm:p-10'
      }`}
    >
      {/* Top Toolbar */}
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8B8375]">
            Browser Synthesizer · Zero External Audio Files
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl text-[#F2ECE1]">
            Conservatory Sound Studio
          </h2>
          <p className="mt-2 text-sm text-[#B0A899] max-w-xl">
            {PRESET_OPTIONS.find((p) => p.id === preset)?.caption}. Click keys, tap chords, or press your computer keyboard to audition pitch and harmony live.
          </p>
        </div>

        {/* Preset Switcher (interactive segmented buttons) */}
        <div
          role="tablist"
          aria-label="Instrument voicing"
          className="inline-flex flex-wrap items-center gap-1 rounded-sm border border-[rgba(242,236,225,0.12)] bg-[#111110] p-1 self-start lg:self-auto"
        >
          {PRESET_OPTIONS.map((opt) => {
            const active = preset === opt.id;
            return (
              <button
                key={opt.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => {
                  if (opt.id !== 'drums') stopGroove();
                  setPreset(opt.id);
                }}
                className={`min-h-[38px] rounded-[2px] px-4 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-200 ${
                  active
                    ? 'bg-[#C8A25A] text-[#111110]'
                    : 'text-[#B0A899] hover:text-[#F2ECE1]'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Oscilloscope & Readouts */}
      <div className="mt-8 grid grid-cols-1 gap-4 border-y border-[rgba(242,236,225,0.1)] py-5 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <canvas
            ref={canvasRef}
            width={680}
            height={92}
            className="h-[72px] w-full rounded-[2px] bg-[#111110] border border-[rgba(242,236,225,0.08)]"
          />
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:col-span-5 lg:pl-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.1em] text-[#8B8375]">Signal</p>
            <p className="mt-1 font-mono-tabular text-sm text-[#F2ECE1]">{lastDisplay.label}</p>
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-[0.1em] text-[#8B8375]">Pitch</p>
            <p className="mt-1 font-mono-tabular text-sm text-[#C8A25A]">{lastDisplay.freq}</p>
          </div>
          <label className="block">
            <span className="flex items-center gap-1 text-[11px] uppercase tracking-[0.1em] text-[#8B8375]">
              <Volume2 className="h-3 w-3" aria-hidden="true" />
              Level
            </span>
            <input
              type="range"
              min="0.1"
              max="1"
              step="0.05"
              value={volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              className="mt-2 h-1.5 w-full accent-[#C8A25A] cursor-pointer"
            />
          </label>
          <label className="block">
            <span className="block text-[11px] uppercase tracking-[0.1em] text-[#8B8375]">
              Sustain
            </span>
            <input
              type="range"
              min="0.5"
              max="2.6"
              step="0.1"
              value={sustain}
              onChange={(e) => setSustain(parseFloat(e.target.value))}
              className="mt-2 h-1.5 w-full accent-[#C8A25A] cursor-pointer"
            />
          </label>
        </div>
      </div>

      {/* Playable Surface */}
      {preset === 'drums' ? (
        <div className="mt-8 space-y-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {DRUM_PADS.map((pad) => {
              const active = activeDrum === pad.id;
              return (
                <button
                  key={pad.id}
                  type="button"
                  onClick={() => triggerDrum(pad.id)}
                  className={`flex min-h-[124px] flex-col justify-between rounded-[2px] border p-5 text-left transition-all duration-150 ${
                    active
                      ? 'border-[#C8A25A] bg-[#C8A25A]/15 scale-[0.99]'
                      : 'border-[rgba(242,236,225,0.14)] bg-[#111110] hover:border-[#C8A25A]/70'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs text-[#8B8375]">
                    <span>Percussion</span>
                    <span className="font-mono-tabular">Key {pad.keyHint}</span>
                  </div>
                  <div>
                    <p className="font-display text-2xl text-[#F2ECE1]">{pad.label}</p>
                    <p className="mt-0.5 text-xs text-[#B0A899]">{pad.role}</p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[rgba(242,236,225,0.08)] pt-5">
            <button
              type="button"
              onClick={toggleGroove}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-sm bg-[#C8A25A] px-5 py-2 text-xs font-semibold text-[#111110] hover:bg-[#D9B771] transition-colors"
            >
              {groovePlaying ? (
                <>
                  <Square className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  Stop Groove Preview
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  Play 104 BPM Backbeat
                </>
              )}
            </button>
            <p className="text-xs text-[#8B8375]">
              Press keys 1–4 or tap any drum pad to trigger individual voices.
            </p>
          </div>
        </div>
      ) : (
        <div className="mt-8 space-y-6">
          {/* 2-Octave Keyboard (scrollable cleanly on narrow phones) */}
          <div className="overflow-x-auto pb-2">
            <div className="relative flex h-44 min-w-[660px] select-none rounded-[2px] border border-[rgba(242,236,225,0.16)] bg-[#0E0E0D] p-1">
              {whiteKeys.map((k) => {
                const active = activeNotes.includes(k.note);
                return (
                  <button
                    key={k.note}
                    type="button"
                    aria-label={`Play note ${k.note}`}
                    onPointerDown={(e) => {
                      e.preventDefault();
                      triggerNote(k.note);
                    }}
                    className={`relative flex flex-1 flex-col items-center justify-end border-r border-[#111110] pb-3 transition-colors duration-100 last:border-r-0 ${
                      active
                        ? 'bg-[#C8A25A] text-[#111110]'
                        : 'bg-[#EDE6D8] text-[#35312B] hover:bg-[#F7F2E8]'
                    }`}
                  >
                    <span className="font-mono-tabular text-[10px] font-medium">{k.note}</span>
                    <span className="mt-0.5 text-[10px] opacity-65">{k.computerKey}</span>
                  </button>
                );
              })}

              {blackKeys.map((k) => {
                const leftPct = (whiteIndexBefore(k.note) / whiteKeys.length) * 100;
                const active = activeNotes.includes(k.note);
                return (
                  <button
                    key={k.note}
                    type="button"
                    aria-label={`Play note ${k.note}`}
                    onPointerDown={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      triggerNote(k.note);
                    }}
                    style={{
                      left: `calc(${leftPct}% - 1.9%)`,
                      width: '3.8%',
                    }}
                    className={`absolute top-1 z-10 flex h-[60%] flex-col items-center justify-end rounded-b-[2px] border border-[#2C2A26] pb-2 text-[9px] transition-colors duration-100 ${
                      active
                        ? 'bg-[#C8A25A] text-[#111110] border-[#C8A25A]'
                        : 'bg-[#191816] text-[#B0A899] hover:bg-[#2A2824]'
                    }`}
                  >
                    <span className="font-mono-tabular">{k.computerKey}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Curated Chord Auditions */}
          <div>
            <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#8B8375]">
              Audition Voicings & Intervals
            </p>
            <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {CHORD_PRESETS.map((chord) => (
                <button
                  key={chord.id}
                  type="button"
                  onClick={() => triggerChord(chord.label, chord.notes)}
                  className="group rounded-[2px] border border-[rgba(242,236,225,0.12)] bg-[#111110] p-3.5 text-left hover:border-[#C8A25A] transition-colors duration-200"
                >
                  <p className="font-display text-xl text-[#F2ECE1] group-hover:text-[#C8A25A] transition-colors">
                    {chord.label}
                  </p>
                  <p className="mt-0.5 font-mono-tabular text-[11px] text-[#8B8375]">
                    {chord.formula}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {onEnquire && (
        <div className="mt-8 flex flex-col gap-3 border-t border-[rgba(242,236,225,0.08)] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-[#8B8375]">
            Ready to learn on acoustic and studio instruments in Itanagar?
          </p>
          <button
            type="button"
            onClick={() => onEnquire(preset)}
            className="text-xs font-semibold text-[#C8A25A] hover:text-[#D9B771] underline underline-offset-4 transition-colors self-start sm:self-auto"
          >
            Enquire about {PRESET_OPTIONS.find((p) => p.id === preset)?.label} lessons
          </button>
        </div>
      )}
    </section>
  );
}
