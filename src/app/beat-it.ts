type Technique = "dead" | "vibrato" | "hammer" | "pull" | null;

type Note = [
  startMs: number,
  durationMs: number,
  string: number,
  fret: number,
  technique?: Technique,
  slideTo?: number,
  slideMs?: number,
];

const solo: readonly Note[] = [
  [225, 70, 3, 12, "dead"],
  [225, 70, 4, 12, "dead"],
  [310, 70, 3, 12, "dead"],
  [310, 70, 4, 12, "dead"],
  [445, 180, 2, 12],
  [445, 180, 3, 12],
  [445, 180, 4, 12],
  [665, 70, 3, 12, "dead"],
  [665, 70, 4, 12, "dead"],
  [775, 70, 3, 12, "dead"],
  [775, 70, 4, 12, "dead"],
  [885, 180, 2, 12],
  [885, 180, 3, 12],
  [885, 180, 4, 12],
  [1135, 185, 3, 9, "vibrato"],
  [1135, 185, 4, 9],
  [1335, 70, 3, 10, "dead"],
  [1335, 70, 4, 10, "dead"],
  [1445, 70, 3, 10, "dead"],
  [1445, 70, 4, 10, "dead"],
  [1545, 210, 2, 12],
  [1545, 210, 3, 12],
  [1545, 210, 4, 12],
  [2425, 1970, 3, 4, "vibrato"],
  [4395, 1050, 3, 4, "vibrato", 7, 198],
  [5445, 810, 3, 7, "vibrato"],
  [6255, 330, 3, 7, null, 9, 126],
  [6585, 495, 3, 9, "vibrato"],
  [7110, 75, 1, 15],
  [7185, 75, 1, 10, "pull"],
  [7260, 80, 1, 14, "hammer"],
  [7340, 85, 1, 15],
  [7425, 85, 1, 14, "pull"],
  [7510, 90, 1, 12, "pull"],
  [7600, 90, 1, 10, "pull"],
  [7690, 85, 1, 14, "hammer"],
  [7775, 85, 1, 15],
  [7860, 90, 1, 14, "pull"],
  [7950, 90, 1, 12, "pull"],
  [8040, 90, 1, 10, "pull"],
  [8130, 90, 1, 14, "hammer"],
  [8220, 85, 1, 15],
  [8305, 85, 1, 14, "pull"],
  [8390, 90, 1, 12, "pull"],
  [8480, 90, 1, 10, "pull"],
  [8570, 90, 2, 14],
  [8660, 90, 2, 15],
  [8750, 85, 2, 14, "pull"],
  [8835, 90, 2, 12, "pull"],
  [8925, 85, 2, 10, "pull"],
  [9010, 90, 2, 14, "hammer"],
  [9100, 110, 2, 15],
  [9210, 105, 2, 14, "pull"],
  [9315, 105, 2, 12, "pull"],
  [9420, 100, 2, 10, "pull"],
  [9520, 360, 2, 12, null, 13, 315],
  [9880, 630, 2, 13, "vibrato", 12, 184],
  [10_955, 80, 2, 12],
  [11_035, 75, 2, 15, "hammer"],
  [11_110, 80, 2, 19, "hammer"],
  [11_190, 65, 1, 12],
  [11_255, 70, 1, 15, "hammer"],
  [11_325, 85, 1, 19, "hammer"],
  [11_410, 85, 1, 15, "pull"],
  [11_495, 85, 1, 12, "pull"],
  [11_580, 90, 2, 19],
  [11_670, 85, 1, 12],
  [11_755, 75, 2, 19],
  [11_830, 80, 2, 15, "pull"],
  [11_910, 80, 2, 12, "pull"],
  [11_990, 80, 2, 15, "hammer"],
];

export const guitars = [
  {
    id: "standard",
    label: "Standard",
    nutX: 339.68,
    nutY: 356.21,
    bridgeX: 1434.52,
  },
  { id: "surf", label: "Surf", nutX: 356.29, nutY: 357.11, bridgeX: 1414.64 },
  {
    id: "midnight",
    label: "Midnight",
    nutX: 356.29,
    nutY: 357.11,
    bridgeX: 1414.64,
  },
  { id: "honey", label: "Honey", nutX: 356.08, nutY: 356.84, bridgeX: 1414.59 },
  {
    id: "striped",
    label: "Striped",
    nutX: 357.74,
    nutY: 358.5,
    bridgeX: 1416.48,
  },
  { id: "frost", label: "Frost", nutX: 383.09, nutY: 348.26, bridgeX: 1408.91 },
  {
    id: "ember-v",
    label: "Ember V",
    nutX: 371.13,
    nutY: 348.4,
    bridgeX: 1403.63,
  },
  {
    id: "page-double",
    label: "Double neck",
    nutX: 425.3,
    nutY: 257.81,
    bridgeX: 1442.85,
  },
] as const;

const chordStarts = new Set(
  solo.flatMap(([ms], i) => (ms === solo[i - 1]?.[0] ? [ms] : []))
);

const fretWire = (fret: number) => 1 - 2 ** (-fret / 12);
const fretCenter = (fret: number) => (fretWire(fret) + fretWire(fret - 1)) / 2;

const drawAttack = (
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  age: number,
  pulse: number
) => {
  ctx.save();
  ctx.translate(x, y);
  ctx.globalAlpha *= pulse;
  ctx.beginPath();
  ctx.arc(0, 0, 17 + age * 0.15, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = "#fff";
  ctx.shadowColor = "#fff";
  ctx.shadowBlur = 5;

  for (let i = 0; i < 7; i += 1) {
    const distance = 16 + age * (0.16 + (i % 3) * 0.07);

    ctx.rotate(2.4);
    ctx.fillRect(distance, 0, 4 + pulse * 5, 2.4);
  }

  ctx.restore();
};

const drawNote = (
  ctx: CanvasRenderingContext2D,
  color: string,
  x: number,
  y: number,
  age: number,
  reduced: boolean,
  chord: boolean
) => {
  const pulse = reduced ? 0 : Math.exp(-age / 90);
  const radius = chord ? 5.5 + pulse : 12 + pulse * 4;
  const halo = ctx.createRadialGradient(x, y, 0, x, y, 55);
  halo.addColorStop(0, "#fff");
  halo.addColorStop(0.21, color);
  halo.addColorStop(1, `${color}00`);
  ctx.fillStyle = halo;
  ctx.save();

  if (chord) {
    ctx.globalAlpha *= 0.33;
  }

  ctx.fillRect(x - 55, y - 55, 110, 110);
  ctx.restore();
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fillStyle = "#fff";
  ctx.fill();
  ctx.strokeStyle = "#221714a8";
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.lineWidth = 2;
  ctx.strokeStyle = color;
  ctx.stroke();

  if (!chord && pulse > 0.1) {
    drawAttack(ctx, x, y, age, pulse);
  }
};

const drawString = (
  ctx: CanvasRenderingContext2D,
  color: string,
  note: Note,
  age: number,
  reduced: boolean
) => {
  const [, length, string, fret, technique, slide = fret, slideMs = 0] = note;

  const progress = slideMs ? Math.min(1, age / slideMs) : 0;

  const position =
    fret + (slide - fret) * progress * progress * (3 - 2 * progress);

  const x = fretCenter(position) * 1000;
  const y = (string - 3.5) * 13.26;

  const vibrato =
    technique === "vibrato" && !reduced
      ? Math.sin(Math.max(0, age - slideMs) * 0.036) * 2
      : 0;

  const muted = technique === "dead";

  const amplitude = reduced ? 0 : 3 * Math.exp(-age / (muted ? 54 : 620));

  const phase = age * (0.058 - string * 0.003 + fret * 0.0004);

  const wave = amplitude * Math.cos(phase);

  const harmonic =
    amplitude * 0.46 * Math.cos(phase * 1.65) * Math.exp(-age / 260);

  ctx.globalAlpha = Math.min(1, 1 - (age - length) / 85) * (muted ? 0.65 : 1);
  ctx.beginPath();
  ctx.moveTo(0, y);

  for (let i = 0; i <= 32; i += 1) {
    const t = i / 32;

    const displacement =
      wave * Math.sin(Math.PI * t) + harmonic * Math.sin(2 * Math.PI * t);

    ctx.lineTo(x + (1000 - x) * t, y + vibrato * (1 - t) + displacement);
  }

  ctx.strokeStyle = color;
  ctx.lineWidth = 4;
  ctx.shadowColor = color;
  ctx.shadowBlur = 10;
  ctx.stroke();
  ctx.shadowBlur = 0;
  ctx.strokeStyle = "#fff";
  ctx.lineWidth = 1.8;
  ctx.stroke();
  drawNote(ctx, color, x, y + vibrato, age, reduced, chordStarts.has(note[0]));
};

export const paintSolo = (
  ctx: CanvasRenderingContext2D,
  model: number,
  color: string,
  ms: number,
  reduced: boolean
) => {
  const { nutX, nutY, bridgeX } = guitars[model];
  const unit = (bridgeX - nutX) / 1000;
  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
  ctx.save();
  ctx.transform(unit, -0.02723 * unit, -0.0591 * unit, unit, nutX, nutY);

  for (const note of solo) {
    const age = ms - note[0];

    if (age < 0) {
      break;
    }

    if (age < note[1] + (reduced ? 0 : 85)) {
      drawString(ctx, color, note, age, reduced);
    }
  }

  ctx.restore();
};
