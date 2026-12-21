import { useEffect, useRef, useState } from "react";

import { play } from "@/lib/media";

import { paintSolo } from "./beat-it";
import type { Guitar } from "./instruments-data";

import s from "./instruments.module.css";

export const Performance = ({
  model,
  light,
}: {
  model: Guitar;
  light: string;
}) => {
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

    await play(track, () => {
      setFailed(true);
    });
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
