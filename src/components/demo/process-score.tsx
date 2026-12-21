import type { CSSProperties, ReactNode } from "react";

import type { Cue } from "./process-sequence";

import s from "./process-score.module.css";

const tab = [
  [44, 5, 0],
  [72, 5, 3],
  [97, 4, 0],
  [125, 4, 3],
  [151, 4, 0],
  [176, 5, 3],
  [200, 4, 0],
  [252, 4, 7],
  [252, 5, 5],
  [303, 4, 5],
  [303, 5, 3],
  [354, 4, 3],
  [354, 5, 1],
];

const waveform =
  "9 20 17 16 15 17 17 22 24 26 29 28 17 13 12 14 14 14 15 16 13 12 14 15 16 20 18 17 19 18 16 16 17 17 17 10 14 17 16 16 15 13 13 11 13 15 13 15 14 17 13 14 17 16 17 15 14 16 16 15 17 15 14 15 15 17 15 16 18 18 18 18 20 19 15 16 20 21 21 23 22 22 20 21 22 20 20 25 27 25 25 28 24 22 25 21"
    .split(" ")
    .map((level, i) => `M${44 + 4.3 * i} 185v${level}v-${2 * Number(level)}`)
    .join("");

const spectrum =
  "27 27 27 33 32 35 43 52 38 40 34 33 33 38 36 36 36 36 28 24 39 29 29 29 38 36 39 35 31 24 29 25 28 20 25 41 37 23 20 22 18 17"
    .split(" ")
    .map((level, i) => `M${44 + 10 * i} 211v-${level}`)
    .join("");

const readings: Partial<Record<Cue, string>> = {
  region: "Tab detected",
  strings: "6 strings",
  cursor: "Cyan · 54/54 samples",
  frets: "Fret numbers",
  hammer: "Hammer-on · 0 to 3",
  slide: "Slide · 7/5 to 5/3",
  chord: "Two strings · one beat",
  notes: "86 notes ✓",
  extract: "Original mix",
  spectrum: "Frequency spectrum",
  sync: "78 attacks",
  offset: "Audio peak −70 ms",
  pitch: "Pitch change +3 ms",
  resolve: "Beat confirmed · 1.55 s",
};

const Notes = ({ cue }: { cue: Cue }) => (
  <>
    {tab.map(([x, string, fret]) => {
      const style: CSSProperties & { "--at": number } = {
        "--at": (x - 44) / 414,
      };

      const isAttack = x !== 303 && (string !== 5 || x < 252);

      return (
        <g
          key={`${x}-${string}`}
          transform={`translate(${x} ${22 * string - 4})`}
          style={style}
        >
          {cue === "sync" && isAttack && (
            <path
              className={s.connector}
              d={`M0 10V${189 - 22 * string}`}
              strokeDasharray="4 3"
              strokeWidth="2"
            />
          )}
          {(cue === "frets" || cue === "sync") && (
            <circle className={s.hit} r="12" />
          )}
          <text className={s.note} y="7" textAnchor="middle">
            {fret}
          </text>
        </g>
      );
    })}
  </>
);

const Timing = ({ cue }: { cue: Cue }) => (
  <g className={s.timing}>
    <rect
      x="340"
      y="71"
      width="28"
      height="48"
      rx="6"
      fill="none"
      strokeWidth="3"
    />
    <path d="M354 120V216" strokeDasharray="4 4" strokeWidth="2" />
    <g key={cue} className={s.peak}>
      <path d="M354 145V216" strokeWidth="4" />
      <circle cx="354" cy="145" r="6" />
    </g>
  </g>
);

export const Score = ({ cue, children }: { cue: Cue; children: ReactNode }) => (
  <div className={s.score} data-reading={cue}>
    <div>
      Layla <span>Intro</span>
      <small key={cue}>
        {cue === "sample" && (
          <span className={s.swatches}>
            <i />
            <i />
            <i />
            <i />
          </span>
        )}
        {readings[cue]}
        {children}
      </small>
    </div>
    <svg viewBox="0 0 460 222">
      {["e", "B", "G", "D", "A", "E"].map((string, i) => (
        <g key={string} transform={`translate(0 ${18 + 22 * i})`}>
          <text y="6">{string}</text>
          <path stroke="currentColor" d="M25 0H460" />
        </g>
      ))}
      {cue === "strings" && (
        <path
          className={s.strings}
          d="M25 18H460M25 40H460M25 62H460M25 84H460M25 106H460M25 128H460"
        />
      )}
      {cue === "chord" && (
        <path className={s.chords} d="M252 71v48M303 71v48M354 71v48" />
      )}
      <g stroke="currentColor" strokeWidth="2" fill="none">
        <path className={s.hammer} d="M44 116q14 11 28 0M97 72q27-17 54 0" />
        <path className={s.slides} d="M263 84l29 10M263 106l29 10" />
      </g>
      <Notes cue={cue} />
      {cue === "spectrum" ? (
        <path className={s.bands} d={spectrum} strokeWidth="7" />
      ) : (
        <path
          className={s.wave}
          d={waveform}
          stroke="currentColor"
          strokeWidth="2.6"
        />
      )}
      {cue === "sync" && (
        <path className={s.match} d={waveform} strokeWidth="2.6" />
      )}
      {cue === "region" && (
        <path
          className={s.crop}
          d="M27 3H2V28M430 3H457V28M2 118v25h25M430 143h27v-25"
          strokeWidth="4"
          fill="none"
        />
      )}
      {["offset", "pitch", "resolve"].includes(cue) && <Timing cue={cue} />}
      <g className={s.cursor} key={cue}>
        <path d="M-8 0H8L0 10Z M-2 6H2V218H-2Z" />
        <path opacity=".2" d="M-10 9H10V218H-10Z" />
      </g>
    </svg>
  </div>
);
