import { useState, useCallback } from "react";

import type { Cue } from "./process-sequence";

import s from "./process.module.css";

const request =
  "Make a reel of the Layla intro. Use a Surf guitar and teal lights.";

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

export const Prompt = ({ typing, cue }: { typing: boolean; cue: Cue }) => (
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
