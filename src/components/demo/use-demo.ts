import { useEffect, useRef, useState } from "react";

import { cues } from "./process-sequence";

export const useDemo = () => {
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
      }, cues[current].ms);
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

  return { sectionRef, playing, frame: cues[index] };
};
