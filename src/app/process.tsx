"use client";

import type { CSSProperties } from "react";
import { useCallback, useEffect, useRef, useState } from "react";

import { play } from "./play";
import { Score } from "./process-score";
import type { Cue } from "./process-sequence";
import { cues, durations, steps } from "./process-sequence";

import s from "./process.module.css";
import record from "./record.module.css";

const request =
  "Make a reel of the Layla intro. Use a Surf guitar and teal lights.";

const Progress = ({ step }: { step: number }) => {
  const style: CSSProperties & { "--duration": string } = {
    "--duration": `${durations[step]}ms`,
  };

  return <b style={style} />;
};

const useDemo = () => {
  const [index, setIndex] = useState(cues.length - 1);
  const [playing, setPlaying] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let timer: number;
    let current = 0;

    const advance = () => {
      setIndex(current);
      timer = window.setTimeout(() => {
        current = (current + 1) % cues.length;
        advance();
      }, cues[current][3]);
    };

    const update = () => {
      window.clearTimeout(timer);
      const run = visible && !document.hidden && !reduced.matches;
      setPlaying(run);
      current = reduced.matches ? cues.length - 1 : 0;

      if (run) {
        advance();
      } else {
        setIndex(current);
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        const next =
          entry.intersectionRatio >= 0.4 || (visible && entry.isIntersecting);

        if (next !== visible || !visible) {
          visible = next;
          update();
        }
      },
      { threshold: [0, 0.4] }
    );

    if (section) {
      observer.observe(section);
    }

    reduced.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);

    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
      reduced.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  return { sectionRef, playing, cue: cues[index] };
};

const Typing = () => {
  const [length, setLength] = useState(0);

  const start = useCallback(() => {
    const startTime = performance.now() + 200;
    const pauseAt = request.indexOf(".") + 1;
    let timer: number;

    const type = () => {
      const elapsed = performance.now() - startTime;
      const chars = Math.floor(elapsed / 32);
      const count = chars > pauseAt ? Math.max(pauseAt, chars - 6) : chars;
      setLength(Math.max(0, count));

      if (count < request.length) {
        timer = window.setTimeout(type, 32);
      }
    };

    timer = window.setTimeout(type, 200);

    return () => {
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <span className={s.typing} ref={start}>
      {request.slice(0, length)}
    </span>
  );
};

const Prompt = ({ typing, cue }: { typing: boolean; cue: Cue }) => (
  <div
    className={s.prompt}
    data-sent={cue !== "ask"}
    data-source={cue === "source"}
  >
    <div className={s.source}>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.3"
        strokeLinecap="round"
      >
        <path d="M10 14a5 5 0 0 1 0-7l3-3a5 5 0 0 1 7 7l-2 2M14 10a5 5 0 0 1 0 7l-3 3a5 5 0 0 1-7-7l2-2" />
      </svg>
      youtu.be/jNcJqqGvGz0
    </div>
    <div className={s.request}>
      <span>{request}</span>
      {typing && <Typing />}
    </div>
    <div className={s.send}>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.6"
      >
        <path d={cue === "ask" ? "M12 22V3M3 12l9-9 9 9" : "m3 12 6 6L21 6"} />
      </svg>
      {typing && (
        <svg className={s.pointer} viewBox="0 0 32 36">
          <path
            d="M3 3 28 19 17 20 11 31Z"
            stroke="var(--paper)"
            fill="var(--base)"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </div>
  </div>
);

const Log = ({ active, detail }: { active: number; detail: string }) => (
  <ol className={s.log} aria-hidden="true">
    {steps.map(([action, result], i) => (
      <li key={action} data-active={active === i} data-done={active > i}>
        <span>
          {active > i && (
            <svg
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.6"
            >
              <path d="m2 10 5 5L18 4" />
            </svg>
          )}
          {active === i && (
            <>
              <i />
              <i />
              <i />
            </>
          )}
        </span>
        {action}
        {active === i && <Progress step={i} />}
        {active >= i && (
          <small key={active === i ? detail : result}>
            {active === i ? detail : result}
          </small>
        )}
      </li>
    ))}
  </ol>
);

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

const Artwork = ({
  frame,
  playing,
}: {
  frame: (typeof cues)[number];
  playing: boolean;
}) => {
  const [cue, active, , ms] = frame;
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

export const Process = () => {
  const { sectionRef, cue: frame, playing } = useDemo();
  const [cue, active, detail] = frame;

  return (
    <section
      ref={sectionRef}
      className={s.method}
      id="method"
      aria-labelledby="process-title"
      data-playing={playing}
    >
      <div>
        <h2 id="process-title">
          You ask.
          <br />
          <em>Fretbends animates.</em>
        </h2>
        <p className={s.intro}>
          Send your AI a play-along link and pick the part you want.
        </p>
      </div>
      <p className={s.summary}>
        In this example, Fretbends downloads the Layla intro, locates all six
        strings, calibrates the moving cursor and matches 86 notes to the audio.
        It identifies hammer-ons and slides, checks pitch against the beat,
        lights the 3D guitar, reviews preview frames and exports a vertical
        video.
      </p>
      <div className={s.message} aria-hidden="true">
        <Prompt typing={playing && cue === "ask"} cue={cue} />
      </div>
      <div className={s.stage} aria-hidden="true">
        <Artwork frame={frame} playing={playing} />
      </div>
      <div>
        <div className={s.handoff} data-sent={cue !== "ask"}>
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinejoin="round"
            strokeLinecap="round"
          >
            <path d="M3 2v7q0 6 6 6h12m-6-6 6 6-6 6" />
          </svg>
          <span>
            <b>Fretbends</b> does the rest automatically.
          </span>
        </div>
        <Log active={active} detail={detail} />
      </div>
    </section>
  );
};
