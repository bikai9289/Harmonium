'use client';

type EventParams = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    gtag?: (
      command: 'event' | 'config' | 'js',
      eventNameOrTarget: string | Date,
      params?: EventParams
    ) => void;
    dataLayer?: unknown[];
  }
}

const firedOnceKeys = new Set<string>();

export function trackHarmoniumEvent(eventName: string, params: EventParams = {}) {
  if (typeof window === 'undefined') {
    return;
  }

  const cleanedParams: EventParams = {};
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined) {
      cleanedParams[key] = value;
    }
  }

  try {
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, cleanedParams);
    } else if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push({ event: eventName, ...cleanedParams });
    }
  } catch {
    // Analytics must never interrupt playback or user actions.
  }
}

export function trackFirstNotePlayed(
  instrument: 'harmonium' | 'workbench' | 'song_player' | 'notes_map' | 'flute',
  extra: EventParams = {}
) {
  const key = `first_note:${instrument}`;
  if (firedOnceKeys.has(key)) {
    return;
  }
  firedOnceKeys.add(key);

  trackHarmoniumEvent('first_note_played', {
    instrument,
    ...extra,
  });
}

export function trackTanpuraStarted(
  source: 'home' | 'shruti_box' | 'song_player' | 'flute' | 'workbench',
  mode: string,
  extra: EventParams = {}
) {
  trackHarmoniumEvent('tanpura_started', {
    source,
    drone_mode: mode,
    ...extra,
  });
}

export function trackSongDemoPlayed(
  songSlug: string,
  mode: 'full' | 'line' | 'pattern',
  speed?: number
) {
  trackHarmoniumEvent('song_demo_played', {
    song_slug: songSlug,
    demo_mode: mode,
    speed,
  });
}

export function trackPdfDownloaded(
  sheetType: 'sargam_cheat_sheet' | 'song_sheet',
  format: 'pdf' | 'txt' | 'print',
  slug?: string
) {
  trackHarmoniumEvent('pdf_downloaded', {
    sheet_type: sheetType,
    format,
    slug,
  });
}

export function trackRiyazCompleted(exerciseId: string, sa: string) {
  trackHarmoniumEvent('riyaz_exercise_completed', {
    exercise_id: exerciseId,
    sa_tonic: sa,
  });
}

export function trackPracticeSessionSaved(noteCount: number, hasNotation: boolean) {
  trackHarmoniumEvent('practice_session_saved', {
    note_count: noteCount,
    has_notation: hasNotation,
  });
}
