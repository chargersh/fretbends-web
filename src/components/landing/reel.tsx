"use client";

import { Button } from "@/components/ui/button";

import { useReel } from "./use-reel";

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

export const Reel = () => {
  const {
    track: { file, title, artist },
    videoProps,
    next,
    toggle,
    sound,
    paused,
    muted,
    failed,
  } = useReel();

  return (
    <div className="rounded-inherit bg-reel relative isolate block aspect-[9/16] w-full overflow-hidden text-white">
      <video
        {...videoProps}
        className="block size-full"
        aria-label={`${title} by ${artist}, animated guitar tab`}
        playsInline
        preload="none"
        poster={`/reels/${file}.webp`}
      >
        <track
          key={file}
          kind="captions"
          src={`/reels/${file}.vtt`}
          label="English"
          srcLang="en"
        />
      </video>
      <div className="px-inset pt-media pb-inset bg-transport absolute inset-x-0 bottom-0 flex items-center gap-1.75">
        <Button
          variant="media"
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
        </Button>
        <Button
          variant="media"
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
        </Button>
        <Button
          variant="media"
          className="ml-auto"
          onClick={next}
          aria-label="Next reel"
        >
          <svg
            width="17"
            height="17"
            viewBox="0 0 20 20"
            aria-hidden="true"
            fill="currentColor"
          >
            <path d="M3 3v14l11-7zM15 3h2v14h-2Z" />
          </svg>
        </Button>
      </div>
    </div>
  );
};
