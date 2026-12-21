"use client";

import { useCallback, useRef, useState } from "react";

import { play } from "../play";
import { tracks } from "../tracks";

const PlayIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 20 20"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M5 3q0-2 2-1l11 7q1 1 0 2L7 18q-2 1-2-1Z" />
  </svg>
);

const Reel = ({ first = 0 }: { first?: number }) => {
  const [index, setIndex] = useState(first);
  const [file, song, artist] = tracks[index];
  const [paused, setPaused] = useState(true);
  const [muted, setMuted] = useState(true);
  const [failed, setFailed] = useState(false);
  const ref = useRef<HTMLVideoElement>(null);

  const attach = useCallback(
    (video: HTMLVideoElement | null) => {
      ref.current = video;

      let resume = !window.matchMedia("(prefers-reduced-motion: reduce)")
        .matches;

      const observer = new IntersectionObserver(([entry]) => {
        if (!video) {
          return;
        }

        if (!entry.isIntersecting) {
          if (!video.paused) {
            resume = video.muted;
            video.pause();
          }
        } else if (resume) {
          resume = false;
          void play(video);
        }
      });

      if (video) {
        video.src = `/reels/${tracks[first][0]}.mp4`;
        observer.observe(video);
      }

      return () => {
        observer.disconnect();
        video?.pause();
        ref.current = null;
      };
    },
    [first]
  );

  const next = () => {
    const video = ref.current;

    if (!video) {
      return;
    }

    const target = (index + 1) % tracks.length;
    setIndex(target);
    setFailed(false);
    video.src = `/reels/${tracks[target][0]}.mp4`;
    void play(video);
  };

  const toggle = () => {
    const video = ref.current;

    if (!video) {
      return;
    }

    if (failed) {
      setFailed(false);
      video.load();
    }

    if (video.paused) {
      void play(video);
    } else {
      video.pause();
    }
  };

  const sound = () => {
    const video = ref.current;

    if (video) {
      video.muted = !muted;
      setMuted(video.muted);

      if (video.paused) {
        void play(video);
      }
    }
  };

  return (
    <div data-kit="reel">
      <video
        ref={attach}
        aria-label={`${song} by ${artist}, animated guitar tab`}
        playsInline
        muted={muted}
        preload="none"
        poster={`/reels/${file}.webp`}
        onPlaying={() => {
          setPaused(false);
        }}
        onPause={() => {
          setPaused(true);
        }}
        onError={() => {
          setFailed(true);
        }}
        onEnded={next}
      >
        <track
          key={file}
          kind="captions"
          src={`/reels/${file}.vtt`}
          label="English"
          srcLang="en"
        />
      </video>
      <div data-kit="transport">
        <button
          type="button"
          onClick={toggle}
          aria-label={paused ? "Play reel" : "Pause reel"}
        >
          {paused ? (
            <PlayIcon />
          ) : (
            <svg
              viewBox="0 0 20 20"
              width="18"
              height="18"
              aria-hidden="true"
              fill="currentColor"
            >
              <path d="M4 3h4v14H4zm8 0h4v14h-4z" />
            </svg>
          )}
          {failed && "Retry"}
        </button>
        <button
          type="button"
          onClick={sound}
          aria-label={muted ? "Unmute reel" : "Mute reel"}
        >
          <svg
            width="19"
            height="19"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M3 9h4l5-4v14l-5-4H3z" fill="currentColor" />
            <path
              d={muted ? "m16 10 5 5m0-5-5 5" : "M16 8q4 4 0 8m3-11q7 7 0 14"}
            />
          </svg>
        </button>
        <button type="button" onClick={next} aria-label="Next reel">
          <svg
            width="17"
            height="17"
            viewBox="0 0 20 20"
            aria-hidden="true"
            fill="currentColor"
          >
            <path d="M3 3v14l11-7zM15 3h2v14h-2Z" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export const Feature = Reel;
