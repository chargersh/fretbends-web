import { Buy } from "./_kit/shared";

import s from "./story.module.css";

const comparison = [
  [
    "You need a camera angle that shows both hands.",
    "Start with a play-along that shows a moving tab.",
  ],
  [
    "Your fingers can hide a quick hammer-on.",
    "The string lights up at each fret, even on a fast run.",
  ],
  [
    "You line up the tab with the audio in an editor.",
    "Fretbends times the scrolling tab to the recording.",
  ],
  [
    "A close-up can mean another take.",
    "Ask for a closer look at the last four bars.",
  ],
];

export const Comparison = () => (
  <section className={s.compare} id="compare">
    <h2>
      Let them see <em>the riff.</em>
    </h2>
    <div className={s.pair}>
      <h3>Filming a cover</h3>
      <h3>With Fretbends</h3>
    </div>
    {comparison.map(([before, after]) => (
      <div key={before} className={s.pair}>
        <p>{before}</p>
        <p>{after}</p>
      </div>
    ))}
  </section>
);

const lessons = [
  [
    "Set up the kit",
    "Connect your AI assistant to Fretbends on your computer.",
  ],
  [
    "Pick a passage",
    "Find a play-along with moving tabs and ask for the bars you want.",
  ],
  [
    "Change the look",
    "Try a second take. “Same solo, but use the double neck with blue lights.”",
  ],
  [
    "Post your reel",
    "Find the finished video, check the cover and edit the caption before you post.",
  ],
];

export const Course = () => (
  <section className={s.course} id="course">
    <div>
      <h2>
        Make your first
        <br />
        <em>reel with us.</em>
      </h2>
      <p>
        Watch us turn a play-along into a finished reel. Then try it with your
        own song. The course shows you what to ask for and how to change the
        result, even if you’ve never edited a video.
      </p>
      <Buy />
    </div>
    <div className={s.paper}>
      <h3>Inside the course</h3>
      <ol>
        {lessons.map(([title, text]) => (
          <li key={title}>
            <b>{title}</b>
            <p>{text}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);
