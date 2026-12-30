"use client";

import { useRef, useState } from "react";

const SRC = "/videos/ghostface-killah.mp4";
const POSTER = "/videos/ghostface-killah-poster.jpg";

/** Ghostface Killah (Wu-Tang) shoutout — short vertical clip */
export function GhostfaceShoutout() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  const toggle = async () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      try {
        await el.play();
        setPlaying(true);
      } catch {
        setPlaying(false);
      }
    } else {
      el.pause();
      setPlaying(false);
    }
  };

  return (
    <section className="grid items-center gap-12 px-5 py-20 md:px-10 md:py-28 lg:grid-cols-[1fr_minmax(260px,360px)]">
      <div>
        <p className="text-sm font-semibold text-muted">Wu-Tang Clan, Staten Island</p>
        <h1 className="mt-4 font-display text-[15vw] uppercase leading-[0.86] tracking-[-0.025em] text-cream [font-stretch:75%] lg:text-[9vw]">
          Ghostface
          <br />
          Killah
        </h1>
        <p className="mt-8 max-w-[42ch] text-xl leading-snug text-cream/80">
          A shoutout from Ghostface Killah of the Wu-Tang Clan — respect from
          Shaolin to Hamburg. Chosenfewrecords keeps that frequency.
        </p>
        <button type="button" onClick={toggle} className="inline-flex min-h-11 items-center justify-center rounded-full bg-cream px-7 text-sm font-semibold text-background transition-transform active:scale-[0.98] mt-10">
          {playing ? "Pause" : "Play shoutout"}
        </button>
      </div>

      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause shoutout" : "Play shoutout"}
        className="relative mx-auto w-full max-w-[360px] overflow-hidden bg-surface"
      >
        <video
          ref={videoRef}
          src={SRC}
          poster={POSTER}
          playsInline
          preload="metadata"
          className="aspect-[9/16] w-full object-cover"
          onEnded={() => setPlaying(false)}
          onPause={() => setPlaying(false)}
          onPlay={() => setPlaying(true)}
        />
        {!playing ? (
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-cream text-background">▶</span>
          </span>
        ) : null}
      </button>
    </section>
  );
}
