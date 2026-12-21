"use client";

import { useState } from "react";

import styles from "./marquee.module.css";

const features = ["3D fretboards", "Scrolling tabs", "60 fps", "Guitar + bass"];

export const Marquee = () => {
  const [paused, setPaused] = useState(false);
  const labels = features.map((label) => <span key={label}>{label}</span>);

  return (
    <div className={styles.liveStrip} data-paused={paused}>
      <div className={styles.run}>{labels}</div>
      <div className={styles.run} aria-hidden="true">
        {labels}
      </div>
      <button
        type="button"
        aria-label={paused ? "Resume feature marquee" : "Pause feature marquee"}
        onClick={() => {
          setPaused((value) => !value);
        }}
      />
    </div>
  );
};
