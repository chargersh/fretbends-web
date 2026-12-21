"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import { useEffect, useRef, useState } from "react";

import { guitars, paintSolo } from "./beat-it";

import s from "./instruments.module.css";

const palettes = {
  Ember: "#ff6522",
  Red: "#ff5e63",
  Sunset: "#ffa768",
  Rose: "#ff90ba",
  Orchid: "#d39eff",
  Purple: "#9572ff",
  Synthwave: "#f663c1",
  Cobalt: "#549aff",
  Glacier: "#c8edff",
  Lagoon: "#55daff",
  Teal: "#25dacd",
  Aurora: "#90f2bc",
  Emerald: "#39cf91",
  Gold: "#ffc04d",
  Graphite: "#abb1c1",
};

const shots = ["Wide", "Frets"];

const Performance = ({ model, light }: { model: number; light: string }) => {
  const audio = useRef<HTMLAudioElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const progress = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const track = audio.current;
    const surface = canvas.current;
    const bar = progress.current;
    const ctx = surface?.getContext("2d");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    if (track && surface && ctx && bar) {
      const draw = () => {
        paintSolo(ctx, model, light, track.currentTime * 1000, reduced.matches);
        const fraction = track.currentTime / (track.duration || 12);
        bar.style.transform = `scaleX(${fraction})`;

        if (playing && !track.paused) {
          frame = window.requestAnimationFrame(draw);
        }
      };

      if (track.ended || (!track.currentTime && !playing)) {
        ctx.clearRect(0, 0, surface.width, surface.height);
        bar.style.transform = "scaleX(0)";
      } else {
        draw();
      }
    }

    return () => {
      window.cancelAnimationFrame(frame);
    };
  }, [model, light, playing]);

  useEffect(() => {
    const track = audio.current;
    const surface = canvas.current;

    const hide = () => {
      if (document.hidden) {
        track?.pause();
      }
    };

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) {
        track?.pause();
      }
    });

    if (surface) {
      observer.observe(surface);
    }

    document.addEventListener("visibilitychange", hide);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", hide);
      track?.pause();
    };
  }, []);

  const toggle = async () => {
    const track = audio.current;

    if (!track) {
      return;
    }

    if (!track.paused) {
      track.pause();

      return;
    }

    if (failed) {
      track.load();
      setFailed(false);
    }

    try {
      await track.play();
    } catch (error) {
      if (!(error instanceof DOMException && error.name === "AbortError")) {
        setFailed(true);
      }
    }
  };

  const action = playing ? "Pause" : "Play";

  return (
    <>
      <canvas
        ref={canvas}
        className={s.strings}
        width="1800"
        height="720"
        aria-hidden="true"
      />
      <audio
        ref={audio}
        src="/reels/michael-jackson-beat-it.mp4"
        preload="none"
        onPlay={() => {
          setPlaying(true);
        }}
        onPause={() => {
          setPlaying(false);
        }}
        onEnded={() => {
          setPlaying(false);
        }}
        onError={() => {
          setPlaying(false);
          setFailed(true);
        }}
      >
        <track
          kind="captions"
          src="/reels/michael-jackson-beat-it.vtt"
          srcLang="en"
          label="English"
        />
      </audio>
      <button
        className={s.perform}
        type="button"
        onClick={() => {
          void toggle();
        }}
      >
        <svg viewBox="0 0 16 16" aria-hidden="true" fill="currentColor">
          <path
            d={playing ? "M2 1H6V15H2ZM10 1H14V15H10Z" : "M2 1L15 8L2 15Z"}
          />
        </svg>
        {failed ? "Retry" : action} Beat It
      </button>
      <div ref={progress} className={s.progress} aria-hidden="true" />
    </>
  );
};

export const Instruments = () => {
  const [active, setActive] = useState(4);

  const [lighting, setLighting] = useState({
    palette: "Gold",
    light: palettes.Gold,
  });

  const { palette, light } = lighting;
  const style: CSSProperties & { "--light": string } = { "--light": light };
  const [shot, setShot] = useState("Wide");
  const { id: file, label: name } = guitars[active];

  return (
    <section className={s.studio} id="guitars">
      <div className={s.heading}>
        <h2>
          Pick your <em>rig.</em>
        </h2>
        <p>
          Play the solo from Michael Jackson’s “Beat It” and switch guitars as
          it plays. Choose Frets for a closer look.
        </p>
      </div>
      <div className={s.stage} data-palette={palette} style={style}>
        <fieldset aria-label="Guitar model" className={s.setlist}>
          {guitars.map(({ id, label }, i) => (
            <button
              type="button"
              key={id}
              aria-pressed={i === active}
              onClick={() => {
                setActive(i);
              }}
            >
              <span>0{i + 1}</span>
              {label}
            </button>
          ))}
        </fieldset>
        <figure className={s.shot} data-shot={shot} data-model={file}>
          <div className={s.camera}>
            {guitars.map(({ id, label }) => (
              <div key={id} className={s.model} hidden={file !== id}>
                <Image
                  src={`/studio/${id}.webp`}
                  alt={`${label} electric guitar`}
                  width={1800}
                  height={720}
                  unoptimized
                />
                <div className={s.rim} data-model={id} />
              </div>
            ))}
          </div>
          <Performance model={active} light={light} />
          <figcaption aria-live="polite">
            {name} <span>/</span> {palette}
          </figcaption>
        </figure>
        <div className={s.controls}>
          <fieldset className={s.lights} aria-label="Lighting">
            <strong>Lighting</strong>
            <div>
              {Object.entries(palettes).map(([color, hex]) => {
                const swatch: CSSProperties & { "--light": string } = {
                  "--light": hex,
                };

                return (
                  <button
                    type="button"
                    key={color}
                    data-palette={color}
                    style={swatch}
                    aria-label={color}
                    title={color}
                    aria-pressed={palette === color}
                    onClick={() => {
                      setLighting({ palette: color, light: hex });
                    }}
                  />
                );
              })}
            </div>
          </fieldset>
          <fieldset aria-label="Camera" className={s.angles}>
            <strong>Camera</strong>
            <div>
              {shots.map((label) => (
                <button
                  type="button"
                  key={label}
                  aria-pressed={shot === label}
                  onClick={() => {
                    setShot(label);
                  }}
                >
                  {label}
                </button>
              ))}
            </div>
          </fieldset>
        </div>
      </div>
    </section>
  );
};
