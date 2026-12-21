export const steps = [
  ["Video download", "Mr. Tabs"],
  ["Tab reading", "86 notes"],
  ["Audio sync", "Original mix"],
  ["Guitar & lighting", "Surf · Teal"],
  ["Frame review", "6 frames checked"],
  ["Video export", "1080 × 1920"],
] as const;

export const cues = [
  { cue: "ask", active: -1, detail: "", ms: 3200 },
  { cue: "source", active: 0, detail: "Checking link", ms: 700 },
  { cue: "download", active: 0, detail: "Fetching video", ms: 1150 },
  { cue: "trim", active: 0, detail: "Finding the intro", ms: 1250 },
  { cue: "region", active: 1, detail: "Locating tab", ms: 900 },
  { cue: "strings", active: 1, detail: "Finding 6 strings", ms: 850 },
  { cue: "sample", active: 1, detail: "Sampling colors", ms: 1050 },
  { cue: "cursor", active: 1, detail: "Calibrating cursor", ms: 1450 },
  { cue: "track", active: 1, detail: "Tracking 748 frames", ms: 1450 },
  { cue: "frets", active: 1, detail: "Reading fret numbers", ms: 1100 },
  { cue: "hammer", active: 1, detail: "Finding hammer-ons", ms: 1000 },
  { cue: "slide", active: 1, detail: "Tracing slides", ms: 1050 },
  { cue: "chord", active: 1, detail: "Grouping chords", ms: 950 },
  { cue: "notes", active: 1, detail: "86 notes transcribed", ms: 850 },
  { cue: "extract", active: 2, detail: "Extracting audio", ms: 900 },
  { cue: "spectrum", active: 2, detail: "Scanning frequencies", ms: 1050 },
  { cue: "sync", active: 2, detail: "Matching note attacks", ms: 2000 },
  { cue: "offset", active: 2, detail: "Measuring offset", ms: 1250 },
  { cue: "pitch", active: 2, detail: "Checking pitch", ms: 1300 },
  { cue: "resolve", active: 2, detail: "Confirming the beat", ms: 1200 },
  { cue: "guitar", active: 3, detail: "Loading Surf guitar", ms: 900 },
  { cue: "camera", active: 3, detail: "Framing the frets", ms: 1100 },
  { cue: "lights", active: 3, detail: "Adding teal lights", ms: 900 },
  { cue: "motion", active: 3, detail: "Animating slides", ms: 1250 },
  { cue: "proofs", active: 4, detail: "Checking frames", ms: 1550 },
  { cue: "legibility", active: 4, detail: "Checking tab spacing", ms: 1050 },
  { cue: "alignment", active: 4, detail: "Checking fret positions", ms: 1150 },
  { cue: "credit", active: 4, detail: "Adding source credit", ms: 1150 },
  { cue: "render", active: 5, detail: "Rendering frames", ms: 1800 },
  { cue: "mix", active: 5, detail: "Adding original audio", ms: 1050 },
  { cue: "verify", active: 5, detail: "Verifying MP4", ms: 1000 },
  { cue: "ready", active: 6, detail: "", ms: 6500 },
] as const;

export type Frame = (typeof cues)[number];

export type Cue = Frame["cue"];

export const durations = steps.map((_, i) =>
  cues.reduce((total, { active, ms }) => total + (active === i ? ms : 0), 0)
);
