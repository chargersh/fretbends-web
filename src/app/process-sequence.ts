export const steps = [
  ["Video download", "Mr. Tabs"],
  ["Tab reading", "86 notes"],
  ["Audio sync", "Original mix"],
  ["Guitar & lighting", "Surf · Teal"],
  ["Frame review", "6 frames checked"],
  ["Video export", "1080 × 1920"],
] as const;

export const cues = [
  ["ask", -1, "", 3200],
  ["source", 0, "Checking link", 700],
  ["download", 0, "Fetching video", 1150],
  ["trim", 0, "Finding the intro", 1250],
  ["region", 1, "Locating tab", 900],
  ["strings", 1, "Finding 6 strings", 850],
  ["sample", 1, "Sampling colors", 1050],
  ["cursor", 1, "Calibrating cursor", 1450],
  ["track", 1, "Tracking 748 frames", 1450],
  ["frets", 1, "Reading fret numbers", 1100],
  ["hammer", 1, "Finding hammer-ons", 1000],
  ["slide", 1, "Tracing slides", 1050],
  ["chord", 1, "Grouping chords", 950],
  ["notes", 1, "86 notes transcribed", 850],
  ["extract", 2, "Extracting audio", 900],
  ["spectrum", 2, "Scanning frequencies", 1050],
  ["sync", 2, "Matching note attacks", 2000],
  ["offset", 2, "Measuring offset", 1250],
  ["pitch", 2, "Checking pitch", 1300],
  ["resolve", 2, "Confirming the beat", 1200],
  ["guitar", 3, "Loading Surf guitar", 900],
  ["camera", 3, "Framing the frets", 1100],
  ["lights", 3, "Adding teal lights", 900],
  ["motion", 3, "Animating slides", 1250],
  ["proofs", 4, "Checking frames", 1550],
  ["legibility", 4, "Checking tab spacing", 1050],
  ["alignment", 4, "Checking fret positions", 1150],
  ["credit", 4, "Adding source credit", 1150],
  ["render", 5, "Rendering frames", 1800],
  ["mix", 5, "Adding original audio", 1050],
  ["verify", 5, "Verifying MP4", 1000],
  ["ready", 6, "", 6500],
] as const;

export type Cue = (typeof cues)[number][0];

export const durations = steps.map((_, i) =>
  cues.reduce((total, [, step, , ms]) => total + (step === i ? ms : 0), 0)
);
