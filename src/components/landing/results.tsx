import { existsSync } from "node:fs";
import path from "node:path";

import Image from "next/image";

import { tracks } from "@/content/tracks";

import s from "./results.module.css";

const GoldRecord = ({ label }: { label: string }) => (
  <div className={s.press} aria-hidden="true">
    <div className={s.disc}>
      <div className={s.label}>
        <b>Fretbends</b>
        <div>
          <span>STEREO</span>
          <i />
          <span>33 ⅓ RPM</span>
        </div>
        <strong>{label}</strong>
        <small>Guitar &amp; Bass</small>
      </div>
    </div>
  </div>
);

const Sleeves = () => (
  <div className={s.sleeves}>
    {tracks.map(({ file, title, artist }) => (
      <Image
        key={file}
        unoptimized
        src={`/reels/${file}-cover.webp`}
        width={152}
        height={152}
        alt={`${title} by ${artist}`}
      />
    ))}
  </div>
);

const Platforms = ({ hasAnalytics }: { hasAnalytics: boolean }) => (
  <div className={s.platforms}>
    {hasAnalytics ? "Across" : "Watch on"}
    <a
      href="https://www.youtube.com/@fretbends/shorts"
      target="_blank"
      rel="noopener noreferrer"
    >
      <svg viewBox="0 0 28 20" fill="currentColor" aria-hidden="true">
        <path
          fillRule="evenodd"
          d="M27.4 3.5a3.6 3.6 0 0 0-2.6-2.6C22.5.3 14 .3 14 .3S5.5.3 3.2.9A3.6 3.6 0 0 0 .6 3.5 38 38 0 0 0 0 10a38 38 0 0 0 .6 6.5 3.6 3.6 0 0 0 2.6 2.6c2.3.6 10.8.6 10.8.6s8.5 0 10.8-.6a3.6 3.6 0 0 0 2.6-2.6A38 38 0 0 0 28 10a38 38 0 0 0-.6-6.5ZM11.2 14.2V5.8l7.3 4.2Z"
        />
      </svg>
      YouTube
    </a>{" "}
    and
    <a
      href="https://www.instagram.com/fretbends/"
      target="_blank"
      rel="noopener noreferrer"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.25"
        aria-hidden="true"
      >
        <rect x="2" y="2" width="20" height="20" rx="6" />
        <circle cx="12" cy="12" r="4.65" />
        <circle cx="18" cy="6.1" r="1.33" fill="currentColor" stroke="none" />
      </svg>
      Instagram
    </a>
  </div>
);

export const Results = () => {
  const screenshot = ["analytics.png", "analytics.jpg", "analytics.webp"].find(
    (file) => existsSync(path.join(process.cwd(), "public", file))
  );

  return (
    <section
      className="gap-x-cell px-results-side pt-results pb-results-end phone:block phone:px-0 phone:pt-17.5 phone:pb-13 relative isolate m-auto grid w-(--frame) grid-cols-[58%_38%] items-center"
      id="results"
      aria-labelledby="views"
    >
      <div className="phone:relative phone:z-1 @container">
        {screenshot === undefined ? (
          <h2 id="views" className={s.songs}>
            {tracks.length} songs. <em>One kit.</em>
          </h2>
        ) : (
          <h2 id="views" className={s.views}>
            <span>Our reels hit</span> 2,000,000 <em>views</em>
          </h2>
        )}
        <Platforms hasAnalytics={Boolean(screenshot)} />
        <p className="text-result phone:text-intro max-w-[26em]">
          Watch the two notes slide together in the “Layla” intro. We made that
          reel and the other four on this page with the same kit you get.
        </p>
        {screenshot === undefined ? (
          <Sleeves />
        ) : (
          <a
            className="mt-6 block w-[min(100%,560px)]"
            href={`/${screenshot}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              unoptimized
              className="block h-auto max-h-75 w-full object-contain object-left"
              width={1000}
              height={500}
              src={`/${screenshot}`}
              alt="Fretbends view analytics"
            />
            <span className="font-strong text-accent mt-2 inline-block">
              View full analytics ↗
            </span>
          </a>
        )}
      </div>
      <GoldRecord label={screenshot === undefined ? "Side A" : "2M"} />
    </section>
  );
};
