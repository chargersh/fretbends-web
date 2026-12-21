import { useCallback, useRef, useState } from "react";

import { tracks } from "@/content/tracks";
import { play } from "@/lib/media";

const watchReel = (video: HTMLVideoElement) => {
  let resume = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const observer = new IntersectionObserver(([entry]) => {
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

  observer.observe(video);

  return () => {
    observer.disconnect();
    video.pause();
  };
};

export const useReel = () => {
  const [index, setIndex] = useState(0);

  const [paused, setPaused] = useState(true);
  const [muted, setMuted] = useState(true);
  const [failed, setFailed] = useState(false);
  const ref = useRef<HTMLVideoElement>(null);

  const attach = useCallback((video: HTMLVideoElement) => {
    ref.current = video;
    video.src = `/reels/${tracks[0].file}.mp4`;
    const stop = watchReel(video);

    return () => {
      stop();
      ref.current = null;
    };
  }, []);

  const next = () => {
    const video = ref.current;

    if (!video) {
      return;
    }

    const target = (index + 1) % tracks.length;
    setIndex(target);
    setFailed(false);
    video.src = `/reels/${tracks[target].file}.mp4`;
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

  return {
    next,
    toggle,
    sound,
    paused,
    muted,
    failed,
    track: tracks[index],
    videoProps: {
      muted,
      ref: attach,
      onPlaying: () => {
        setPaused(false);
      },
      onPause: () => {
        setPaused(true);
      },
      onError: () => {
        setFailed(true);
      },
      onEnded: next,
    },
  };
};
