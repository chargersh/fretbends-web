import type { Guitar } from "./instruments-data";
import type { Note } from "./solo";
import { solo } from "./solo";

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
  model: Guitar,
  color: string,
  ms: number,
  reduced: boolean
) => {
  const { nutX, nutY, bridgeX } = model;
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
