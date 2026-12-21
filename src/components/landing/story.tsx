import { twJoin } from "cn";

import { Buy } from "./offer";

const heading = "text-section phone:text-section-mobile";
const pair = "m-auto grid w-[min(100%,1080px)] grid-cols-[1fr_1fr]";

const column =
  "px-gutter py-4 text-column phone:px-2 phone:py-3.25 phone:text-column-mobile";

const cell =
  "relative border-b border-divider py-5.5 pr-cell pl-comparison text-comparison leading-copy before:absolute before:left-[3vw] before:font-heavy phone:py-3.5 phone:pr-2.5 phone:text-caption phone:before:hidden";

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
] as const;

export const Comparison = () => (
  <section
    className="phone:py-14.5 py-section border-rule m-auto w-(--frame) border-t"
    id="compare"
  >
    <h2 className={twJoin(heading, "mb-[clamp(38px,4vw,70px)] text-center")}>
      Let them see <em className="text-accent not-italic">the riff.</em>
    </h2>
    <div className={pair}>
      <h3 className={twJoin(column, "bg-column-bg text-column-heading")}>
        Filming a cover
      </h3>
      <h3
        className={twJoin(
          column,
          "bg-accent bg-grain text-background bg-blend-soft-light"
        )}
      >
        With Fretbends
      </h3>
    </div>
    {comparison.map(([before, after]) => (
      <div key={before} className={pair}>
        <p
          className={twJoin(
            cell,
            "phone:pl-0 text-column-copy before:content-['×']"
          )}
        >
          {before}
        </p>
        <p
          className={twJoin(
            cell,
            "text-foreground before:text-accent phone:pl-3 bg-highlight font-semibold before:content-['✓']"
          )}
        >
          {after}
        </p>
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
] as const;

export const Course = () => (
  <section
    className="phone:block phone:py-14.5 gap-columns pt-course pb-section m-auto grid w-(--frame) grid-cols-[1fr_1fr] items-center"
    id="course"
  >
    <div>
      <h2 className={heading}>
        Make your first
        <br />
        <em className="text-accent not-italic">reel with us.</em>
      </h2>
      <p className="text-course mt-6.25 mb-7.5 max-w-[29em]">
        Watch us turn a play-along into a finished reel. Then try it with your
        own song. The course shows you what to ask for and how to change the
        result, even if you’ve never edited a video.
      </p>
      <Buy />
    </div>
    <div className="phone:mt-14 phone:px-narrow-paper phone:py-paper-mobile bg-page bg-grain p-paper text-page-ink shadow-paper before:bg-tape before:bg-grain relative [transform:rotate(2deg)] bg-blend-soft-light before:absolute before:-top-[3%] before:left-[32%] before:h-[8%] before:w-[36%] before:[transform:rotate(-6deg)] before:bg-blend-overlay">
      <h3 className="text-lessons mb-7">Inside the course</h3>
      <ol className="list-lessons pl-7">
        {lessons.map(([title, text]) => (
          <li
            key={title}
            className="border-paper-rule marker:font-heavy border-t py-3.5 last:pb-0"
          >
            <b className="text-label">{title}</b>
            <p className="text-body leading-copy text-page-copy">{text}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);
