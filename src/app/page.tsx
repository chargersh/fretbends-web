import { Feature } from "./_kit/player";
import { Buy, Footer, Logo, Offer, Questions } from "./_kit/shared";
import { Instruments } from "./instruments";
import { Marquee } from "./marquee";
import { Process } from "./process";
import { Results } from "./results";
import { Comparison, Course } from "./story";

import styles from "./live.module.css";

export default function Live() {
  return (
    <main className={styles.live} data-edition="live" id="top">
      <header data-kit="nav">
        <Logo />
        <nav aria-label="Main">
          <a href="#method">How it works</a>
          <a href="#guitars">Guitars</a>
          <a href="#course">Course</a>
          <a href="#faq">FAQ</a>
        </nav>
        <a href="#pricing">Kit + course ↘</a>
      </header>
      <div className={styles.liveLead}>
        <div>
          <h1>
            Make <br />
            guitar
            <br />
            <em>reels.</em>
          </h1>
          <p>
            Send your AI assistant a guitar or bass play-along with moving tabs.
            Pick a riff. Fretbends makes a 3D reel that shows exactly where to
            play each note.
          </p>
          <Buy />
        </div>
        <div className={styles.liveFilm}>
          <div className={styles.livePrint}>
            <Feature first={0} />
          </div>
        </div>
      </div>
      <Marquee />
      <Results />
      <Comparison />
      <Process />
      <Instruments />
      <Course />
      <Offer />
      <Questions />
      <Footer />
    </main>
  );
}
