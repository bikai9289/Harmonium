'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

import { NoteKey } from './constants';

type Voice = {
  gain: GainNode;
  sources: AudioScheduledSourceNode[];
};

type PlaybackMode = 'samples' | 'oscillator';
type ReedMode = 'single' | 'double';

const SAMPLE_BASE_URL = '/audio/harmonium';
const REFERENCE_SAMPLE_URL = '/harmonium-kannan-orig.wav';
const REFERENCE_REVERB_URL = '/reverb.wav';
const REFERENCE_ROOT_MIDI = 62;
const REFERENCE_LOOP_START = 0.5;
const PREWARM_SAMPLE_IDS = ['c4', 'd4', 'e4', 'f4', 'g4', 'a4', 'b4'] as const;

const SAMPLE_ROOT_BY_PITCH_CLASS: Record<number, { id: string; midi: number }> =
  {
    0: { id: 'c4', midi: 60 },
    1: { id: 'csharp4', midi: 61 },
    2: { id: 'd4', midi: 62 },
    3: { id: 'dsharp4', midi: 63 },
    4: { id: 'e4', midi: 64 },
    5: { id: 'f4', midi: 65 },
    6: { id: 'fsharp4', midi: 66 },
    7: { id: 'g4', midi: 67 },
    8: { id: 'gsharp4', midi: 68 },
    9: { id: 'a4', midi: 69 },
    10: { id: 'asharp4', midi: 70 },
    11: { id: 'b4', midi: 71 },
  };

const rawAudioBytesCache = new Map<string, Promise<ArrayBuffer | null>>();

function fetchRawAudioBytes(url: string): Promise<ArrayBuffer | null> {
  const existing = rawAudioBytesCache.get(url);
  if (existing) {
    return existing;
  }

  const promise = fetch(url, { cache: 'force-cache' })
    .then(async (response) => {
      if (!response.ok) {
        return null;
      }
      return response.arrayBuffer();
    })
    .catch(() => null);

  rawAudioBytesCache.set(url, promise);
  return promise;
}

async function fetchAudioBuffer(context: AudioContext, url: string) {
  const bytes = await fetchRawAudioBytes(url);
  if (!bytes) {
    return null;
  }

  return context.decodeAudioData(bytes.slice(0));
}

function createReferenceSource({
  buffer,
  context,
  destination,
  midi,
}: {
  buffer: AudioBuffer;
  context: AudioContext;
  destination: AudioNode;
  midi: number;
}) {
  const source = context.createBufferSource();
  source.buffer = buffer;
  source.loop = true;
  source.loopStart = REFERENCE_LOOP_START;
  source.detune.value = (midi - REFERENCE_ROOT_MIDI) * 100;
  source.connect(destination);
  source.start(0);

  return source;
}

function createSampleSource({
  buffer,
  context,
  destination,
  desiredMidi,
  sampleMidi,
}: {
  buffer: AudioBuffer;
  context: AudioContext;
  destination: AudioNode;
  desiredMidi: number;
  sampleMidi: number;
}) {
  const source = context.createBufferSource();
  source.buffer = buffer;
  source.loop = true;
  source.loopStart = Math.min(0.5, Math.max(0, buffer.duration - 0.15));
  source.loopEnd = Math.min(
    buffer.duration,
    Math.max(source.loopStart + 0.1, buffer.duration - 0.08)
  );
  source.detune.value = (desiredMidi - sampleMidi) * 100;
  source.connect(destination);
  source.start(0);

  return source;
}

function createFallbackSource({
  context,
  destination,
  frequency,
  type,
}: {
  context: AudioContext;
  destination: AudioNode;
  frequency: number;
  type: OscillatorType;
}) {
  const oscillator = context.createOscillator();
  oscillator.type = type;
  oscillator.frequency.value = frequency;
  oscillator.connect(destination);
  oscillator.start(0);

  return oscillator;
}

export function useHarmoniumPlayer({
  octave,
  transpose,
  volume,
  reverbEnabled,
  reedMode,
}: {
  octave: number;
  transpose: number;
  volume: number;
  reverbEnabled: boolean;
  reedMode: ReedMode;
}) {
  const [activeNoteIds, setActiveNoteIds] = useState<string[]>([]);
  const [playbackMode, setPlaybackMode] = useState<PlaybackMode>('samples');

  const audioContextRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const reverbNodeRef = useRef<ConvolverNode | null>(null);
  const reverbConnectedRef = useRef(false);
  const voicesRef = useRef<Map<string, Voice>>(new Map());
  const requestedVoiceIdsRef = useRef<Set<string>>(new Set());
  const stopAllGenerationRef = useRef(0);
  const sustainEnabledRef = useRef(false);
  const sustainedVoiceIdsRef = useRef<Set<string>>(new Set());
  const sampleBufferPromiseRef = useRef<Promise<AudioBuffer | null> | null>(
    null
  );
  const decodedNoteBuffersRef = useRef(new Map<string, AudioBuffer>());
  const noteBufferPromisesRef = useRef(
    new Map<string, Promise<AudioBuffer | null>>()
  );
  const reverbBufferPromiseRef = useRef<Promise<AudioBuffer | null> | null>(
    null
  );
  const settingsRef = useRef({
    octave,
    transpose,
    volume,
    reverbEnabled,
    reedMode,
  });

  // Pre-warm common middle-octave natural samples in idle time so the first tap plays immediately.
  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    const warmSamples = () => {
      for (const sampleId of PREWARM_SAMPLE_IDS) {
        void fetchRawAudioBytes(`${SAMPLE_BASE_URL}/${sampleId}.mp3`);
      }
    };

    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof win.requestIdleCallback === 'function') {
      const idleId = win.requestIdleCallback(warmSamples, { timeout: 1500 });
      return () => {
        win.cancelIdleCallback?.(idleId);
      };
    }

    const timer = window.setTimeout(warmSamples, 800);
    return () => window.clearTimeout(timer);
  }, []);

  const syncReverbRoute = useCallback((enabled: boolean) => {
    const gainNode = gainNodeRef.current;
    const reverbNode = reverbNodeRef.current;

    if (!gainNode || !reverbNode?.buffer) {
      return;
    }

    if (enabled && !reverbConnectedRef.current) {
      gainNode.connect(reverbNode);
      reverbConnectedRef.current = true;
      return;
    }

    if (!enabled && reverbConnectedRef.current) {
      try {
        gainNode.disconnect(reverbNode);
      } catch (error) {
        console.error('Failed to disconnect harmonium reverb', error);
      }
      reverbConnectedRef.current = false;
    }
  }, []);

  const loadReferenceReverb = useCallback(
    async (context: AudioContext) => {
      if (!reverbBufferPromiseRef.current) {
        reverbBufferPromiseRef.current = fetchAudioBuffer(
          context,
          REFERENCE_REVERB_URL
        ).catch((error) => {
          console.error('Failed to load harmonium reverb response', error);
          return null;
        });
      }

      const buffer = await reverbBufferPromiseRef.current;
      const reverbNode = reverbNodeRef.current;
      if (!buffer || !reverbNode) {
        return null;
      }

      reverbNode.buffer = buffer;
      syncReverbRoute(settingsRef.current.reverbEnabled);
      return buffer;
    },
    [syncReverbRoute]
  );

  useEffect(() => {
    settingsRef.current = {
      octave,
      transpose,
      volume,
      reverbEnabled,
      reedMode,
    };

    const context = audioContextRef.current;
    const gainNode = gainNodeRef.current;
    if (!context || !gainNode) {
      return;
    }

    gainNode.gain.setTargetAtTime(volume, context.currentTime, 0.03);
    if (reverbEnabled && !reverbNodeRef.current?.buffer) {
      void loadReferenceReverb(context);
    } else {
      syncReverbRoute(reverbEnabled);
    }
  }, [
    octave,
    transpose,
    volume,
    reverbEnabled,
    reedMode,
    loadReferenceReverb,
    syncReverbRoute,
  ]);

  const ensureAudio = useCallback(async () => {
    if (!audioContextRef.current) {
      const AudioContextClass =
        window.AudioContext ||
        (window as Window & { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;

      if (!AudioContextClass) {
        return null;
      }

      const context = new AudioContextClass();
      const gainNode = context.createGain();
      const reverbNode = context.createConvolver();

      gainNode.gain.value = settingsRef.current.volume;
      gainNode.connect(context.destination);
      reverbNode.connect(context.destination);

      audioContextRef.current = context;
      gainNodeRef.current = gainNode;
      reverbNodeRef.current = reverbNode;
    }

    if (audioContextRef.current.state === 'suspended') {
      await audioContextRef.current.resume();
    }

    return audioContextRef.current;
  }, []);

  const loadReferenceSample = useCallback(async (context: AudioContext) => {
    if (!sampleBufferPromiseRef.current) {
      sampleBufferPromiseRef.current = fetchAudioBuffer(
        context,
        REFERENCE_SAMPLE_URL
      ).catch((error) => {
        console.error('Failed to load harmonium reference sample', error);
        return null;
      });
    }

    return sampleBufferPromiseRef.current;
  }, []);

  const loadNoteSample = useCallback(
    async (context: AudioContext, sampleId: string) => {
      const decoded = decodedNoteBuffersRef.current.get(sampleId);
      if (decoded) {
        return decoded;
      }

      const existing = noteBufferPromisesRef.current.get(sampleId);
      if (existing) {
        return existing;
      }

      const promise = fetchAudioBuffer(
        context,
        `${SAMPLE_BASE_URL}/${sampleId}.mp3`
      )
        .then((buffer) => {
          if (buffer) {
            decodedNoteBuffersRef.current.set(sampleId, buffer);
          }
          return buffer;
        })
        .catch((error) => {
          console.error(`Failed to load harmonium sample "${sampleId}"`, error);
          return null;
        });

      noteBufferPromisesRef.current.set(sampleId, promise);
      return promise;
    },
    []
  );

  const stopNote = useCallback((noteId: string) => {
    const context = audioContextRef.current;
    const voice = voicesRef.current.get(noteId);
    requestedVoiceIdsRef.current.delete(noteId);
    if (!voice) {
      return;
    }

    if (context) {
      voice.gain.gain.cancelScheduledValues(context.currentTime);
      voice.gain.gain.setValueAtTime(
        Math.max(voice.gain.gain.value, 0.0001),
        context.currentTime
      );
      voice.gain.gain.exponentialRampToValueAtTime(
        0.0001,
        context.currentTime + 0.03
      );
    }

    for (const source of voice.sources) {
      try {
        source.stop(context ? context.currentTime + 0.04 : 0);
      } catch (error) {
        console.error('Failed to stop harmonium note', error);
      }
    }

    voicesRef.current.delete(noteId);
    sustainedVoiceIdsRef.current.delete(noteId);
    setActiveNoteIds((current) => current.filter((id) => id !== noteId));

    window.setTimeout(() => {
      try {
        voice.gain.disconnect();
      } catch {
        // Ignore disconnect races during teardown.
      }
    }, 120);
  }, []);

  const stopAllNotes = useCallback(() => {
    stopAllGenerationRef.current += 1;
    requestedVoiceIdsRef.current.clear();
    for (const noteId of [...voicesRef.current.keys()]) {
      stopNote(noteId);
    }
    sustainedVoiceIdsRef.current.clear();
  }, [stopNote]);

  const setMidiSustain = useCallback(
    (enabled: boolean) => {
      sustainEnabledRef.current = enabled;

      if (enabled) {
        return;
      }

      for (const voiceId of [...sustainedVoiceIdsRef.current]) {
        stopNote(voiceId);
      }
      sustainedVoiceIdsRef.current.clear();
    },
    [stopNote]
  );

  const startVoice = useCallback(
    async ({ voiceId, desiredMidi }: { voiceId: string; desiredMidi: number }) => {
      const requestedAt = Date.now();
      const generation = stopAllGenerationRef.current;
      requestedVoiceIdsRef.current.add(voiceId);
      sustainedVoiceIdsRef.current.delete(voiceId);

      if (voicesRef.current.has(voiceId)) {
        return true;
      }

      const context = await ensureAudio();
      const gainNode = gainNodeRef.current;
      if (!context || !gainNode) {
        return false;
      }

      // Only download the 1.02 MB impulse response when reverb is actually enabled.
      if (settingsRef.current.reverbEnabled && !reverbNodeRef.current?.buffer) {
        void loadReferenceReverb(context);
      }

      const sampleInfo =
        SAMPLE_ROOT_BY_PITCH_CLASS[((desiredMidi % 12) + 12) % 12];
      const noteSampleBuffer = sampleInfo
        ? (decodedNoteBuffersRef.current.get(sampleInfo.id) ??
          (await loadNoteSample(context, sampleInfo.id)))
        : null;
      const referenceSampleBuffer = noteSampleBuffer
        ? null
        : await loadReferenceSample(context);

      if (
        voicesRef.current.has(voiceId) ||
        stopAllGenerationRef.current !== generation
      ) {
        return false;
      }

      const stillHeld = requestedVoiceIdsRef.current.has(voiceId);
      const isRecentQuickTap = !stillHeld && Date.now() - requestedAt < 900;
      if (!stillHeld && !isRecentQuickTap) {
        return false;
      }

      const voiceGain = context.createGain();
      voiceGain.gain.value = 1;
      voiceGain.connect(gainNode);

      const sources: AudioScheduledSourceNode[] = [];

      if (noteSampleBuffer && sampleInfo) {
        sources.push(
          createSampleSource({
            buffer: noteSampleBuffer,
            context,
            destination: voiceGain,
            desiredMidi,
            sampleMidi: sampleInfo.midi,
          })
        );

        if (settingsRef.current.reedMode === 'double') {
          sources.push(
            createSampleSource({
              buffer: noteSampleBuffer,
              context,
              destination: voiceGain,
              desiredMidi: desiredMidi + 12,
              sampleMidi: sampleInfo.midi,
            })
          );
        }

        setPlaybackMode('samples');
      } else if (referenceSampleBuffer) {
        sources.push(
          createReferenceSource({
            buffer: referenceSampleBuffer,
            context,
            destination: voiceGain,
            midi: desiredMidi,
          })
        );

        if (settingsRef.current.reedMode === 'double') {
          sources.push(
            createReferenceSource({
              buffer: referenceSampleBuffer,
              context,
              destination: voiceGain,
              midi: desiredMidi + 12,
            })
          );
        }

        setPlaybackMode('samples');
      } else {
        const frequency = 440 * 2 ** ((desiredMidi - 69) / 12);

        sources.push(
          createFallbackSource({
            context,
            destination: voiceGain,
            frequency,
            type: 'sawtooth',
          })
        );
        sources.push(
          createFallbackSource({
            context,
            destination: voiceGain,
            frequency: frequency * 0.5,
            type: 'triangle',
          })
        );

        if (settingsRef.current.reedMode === 'double') {
          sources.push(
            createFallbackSource({
              context,
              destination: voiceGain,
              frequency: frequency * 2,
              type: 'sawtooth',
            })
          );
        }

        setPlaybackMode('oscillator');
      }

      voicesRef.current.set(voiceId, {
        gain: voiceGain,
        sources,
      });

      // If the user already released a quick tap during cold sample decode,
      // sound a brief 220ms note instead of staying completely silent.
      if (isRecentQuickTap) {
        window.setTimeout(() => {
          stopNote(voiceId);
        }, 220);
      }

      return true;
    },
    [
      ensureAudio,
      loadNoteSample,
      loadReferenceReverb,
      loadReferenceSample,
      stopNote,
    ]
  );

  const startNote = useCallback(
    async (note: NoteKey) => {
      return startVoice({
        voiceId: note.id,
        desiredMidi:
          note.midi +
          (settingsRef.current.octave - 4) * 12 +
          settingsRef.current.transpose,
      });
    },
    [startVoice]
  );

  const startMidiNote = useCallback(
    async (voiceId: string, midi: number) => {
      return startVoice({
        voiceId,
        desiredMidi: midi + settingsRef.current.transpose,
      });
    },
    [startVoice]
  );

  const stopMidiNote = useCallback(
    (voiceId: string) => {
      if (sustainEnabledRef.current) {
        sustainedVoiceIdsRef.current.add(voiceId);
        return;
      }

      stopNote(voiceId);
    },
    [stopNote]
  );

  const wrappedStartNote = useCallback(
    async (note: NoteKey) => {
      const started = await startNote(note);
      if (started) {
        setActiveNoteIds((current) =>
          current.includes(note.id) ? current : [...current, note.id]
        );
      }
    },
    [startNote]
  );

  const wrappedStopNote = useCallback(
    (noteId: string) => {
      stopNote(noteId);
    },
    [stopNote]
  );

  useEffect(() => {
    return () => {
      stopAllNotes();
      void audioContextRef.current?.close();
    };
  }, [stopAllNotes]);

  return {
    activeNoteIds,
    playbackMode,
    setMidiSustain,
    startMidiNote,
    stopMidiNote,
    startNote: wrappedStartNote,
    stopNote: wrappedStopNote,
    stopAllNotes,
  };
}
