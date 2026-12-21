"use client";

import type { CSSProperties } from "react";

import { Artwork } from "./artwork";
import { durations, steps } from "./process-sequence";
import { Prompt } from "./prompt";
import { useDemo } from "./use-demo";

import s from "./process.module.css";

const Progress = ({ step }: { step: number }) => {
  const style: CSSProperties & { "--duration": string } = {
    "--duration": `${durations[step]}ms`,
  };

  return <b style={style} />;
};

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

export const Process = () => {
  const { sectionRef, frame, playing } = useDemo();
  const { cue, active, detail } = frame;

  return (
    <section
      ref={sectionRef}
      className={s.method}
      id="method"
      aria-labelledby="process-title"
      data-playing={playing}
    >
      <div>
        <h2 id="process-title" className="text-method phone:text-method-mobile">
          You ask.
          <br />
          <em className="text-accent not-italic">Fretbends animates.</em>
        </h2>
        <p className="text-demo leading-demo phone:mt-[0.55em] phone:text-demo-mobile mt-[0.8em]">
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
      <div className="pointer-events-none select-none" aria-hidden="true">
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
