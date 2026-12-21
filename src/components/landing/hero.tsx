import { cn } from "cn";

import { Buy } from "./offer";
import { Reel } from "./reel";

import styles from "./hero.module.css";

export const Hero = () => (
  <div className="phone:grid-cols-[1fr] phone:pt-8 phone:pb-14.5 pt-hero pb-hero-end relative m-auto grid w-(--frame) grid-cols-[1fr_1fr] items-center [clip-path:inset(0_-50vw_-10vw)]">
    <div className="relative z-1">
      <h1 className="phone:max-w-full phone:text-hero-mobile text-hero leading-hero tracking-hero -ml-[0.025em]">
        Make <br className="phone:hidden" />
        guitar
        <br />
        <em className="text-accent phone:text-emphasis not-italic">reels.</em>
      </h1>
      <p className="phone:my-4.25 phone:max-w-[24em] phone:text-intro text-lead leading-copy my-5.75 max-w-[min(38vw,22em)]">
        Send your AI assistant a guitar or bass play-along with moving tabs.
        Pick a riff. Fretbends makes a 3D reel that shows exactly where to play
        each note.
      </p>
      <Buy />
    </div>
    <div
      className={cn(
        styles.liveFilm,
        "phone:mx-auto phone:mt-13.5 phone:w-full relative isolate grid place-items-center"
      )}
    >
      <div
        className={cn(
          styles.livePrint,
          "phone:w-[min(65vw,310px)] phone:min-w-0 relative w-[min(28vw,40svh,418px)] min-w-66.25"
        )}
      >
        <Reel />
      </div>
    </div>
  </div>
);
