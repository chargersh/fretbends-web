import type { CSSProperties } from "react";
import { useCallback, useEffect, useState } from "react";

import { play } from "@/lib/media";

import { Score } from "./process-score";
import type { Frame } from "./process-sequence";

import record from "../landing/record.module.css";
import s from "./process.module.css";

const Counter = ({ total, ms }: { total: number; ms: number }) => {
  const [value, setValue] = useState(0);

  useEffect(() => {
    const start = performance.now();

    const timer = window.setInterval(() => {
      const progress = Math.min(1, (performance.now() - start) / (ms - 140));
      setValue(Math.round(total * progress));

      if (progress === 1) {
        window.clearInterval(timer);
      }
    }, 50);

    return () => {
      window.clearInterval(timer);
    };
  }, [total, ms]);

  return <span>{value}</span>;
};

const Preview = ({ playing }: { playing: boolean }) => {
  const start = useCallback((video: HTMLVideoElement) => {
    void play(video);

    return () => {
      video.pause();
    };
  }, []);

  return (
    <div className={s.preview}>
      {playing && (
        <video
          ref={start}
          src="/reels/layla.mp4"
          poster="/reels/layla.webp"
          muted
          playsInline
          preload="none"
          disablePictureInPicture
        >
          <track
            kind="captions"
            src="/reels/layla.vtt"
            srcLang="en"
            label="English"
          />
        </video>
      )}
    </div>
  );
};

export const Artwork = ({
  frame,
  playing,
}: {
  frame: Frame;
  playing: boolean;
}) => {
  const { cue, active, ms } = frame;
  const style: CSSProperties & { "--cue": string } = { "--cue": `${ms}ms` };

  return (
    <div className={s.art} data-cue={cue} data-step={active} style={style}>
      <div className={s.burst} />
      <div className={`${s.vinyl} ${record.disc}`} />
      <div className={s.sleeve}>
        <div />
        <strong>Layla</strong>
        Derek &amp; the Dominos
      </div>
      {active === 0 && cue !== "source" && (
        <div className={s.clip}>
          {cue === "download" ? (
            <>
              Layla · <Counter total={100} ms={ms} />%
            </>
          ) : (
            "Intro · 24.93 s"
          )}
          <div />
        </div>
      )}
      <div className={s.sheet} data-show={active === 1 || active === 2}>
        <Score cue={cue}>
          {cue === "track" && (
            <>
              <Counter total={748} ms={ms} /> / 748 frames
            </>
          )}
        </Score>
      </div>
      <div className={s.rig} data-show={active === 3}>
        <div />
        <svg viewBox="0 0 1800 720" fill="none" stroke="currentColor">
          {cue === "camera" && (
            <path
              className={s.focus}
              strokeWidth="9"
              d="M398 289v-48h54M633 241h54v48M687 423v48h-54M452 471h-54v-48"
            />
          )}
          {cue === "motion" && (
            <g className={s.slide}>
              <path strokeWidth="5" d="M358 367H1294M358 386H1294" />
              <circle cx="671" cy="367" r="13" />
              <circle cx="586" cy="386" r="13" />
            </g>
          )}
        </svg>
      </div>
      <div className={s.proofs} data-show={active === 4}>
        <i />
        <i />
        <i />
        {cue === "credit" && <strong>Play-along by Mr. Tabs</strong>}
      </div>
      <div className={s.output} data-show={active >= 5}>
        <Preview playing={playing && cue === "ready"} />
        {cue === "render" && (
          <small>
            <Counter total={748} ms={ms} /> / 748
          </small>
        )}
        {cue === "mix" && <small>Original mix</small>}
        {cue === "verify" && <small>MP4 · 1080 × 1920</small>}
        {cue === "ready" && <strong>Reel ready</strong>}
      </div>
    </div>
  );
};
