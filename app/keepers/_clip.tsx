"use client";

import { useEffect, useRef, useState } from "react";

type Img = { src: string; width: number; height: number };

/**
 * A short, silent screen recording playing on the screen of a still iPhone. The device itself is
 * Apple's bezel artwork and never moves: the recording sits underneath it, in the screen's place.
 *
 * It shows a still until it plays, then the recording fades in over it, and plays only while it is on screen. The
 * visitor can pause it, and it stays paused. Under Reduce Motion or Data Saver it never starts by
 * itself: the still and a Play button are all there is. The button sits below the device,
 * because nothing may be placed over it.
 */
export default function Clip({
  src,
  poster,
  posterSm,
  bezel,
  bezelSm,
  sizes,
  eager = false,
  hold = 0,
  alt,
}: {
  src: string;
  poster: Img;
  posterSm: Img;
  bezel: Img;
  bezelSm: Img;
  sizes: string;
  eager?: boolean;
  /** Milliseconds to stay on the still before the first play, so the still is seen first. */
  hold?: number;
  alt: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const held = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const video = ref.current!;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (saveData || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      held.current = true;
      return;
    }
    let waited = hold === 0;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const play = () => {
      waited = true;
      if (!held.current) video.play().catch(() => {});
    };
    const watcher = new IntersectionObserver(
      ([entry]) => {
        clearTimeout(timer);
        if (!entry.isIntersecting) video.pause();
        else if (waited) play();
        else timer = setTimeout(play, hold);
      },
      { threshold: 0.5 },
    );
    watcher.observe(video);
    return () => {
      clearTimeout(timer);
      watcher.disconnect();
    };
  }, [hold]);

  const toggle = () => {
    const video = ref.current!;
    if (video.paused) {
      held.current = false;
      video.play().catch(() => {});
    } else {
      held.current = true;
      video.pause();
    }
  };

  return (
    <div className="kp-media">
      <div className="kp-clip" style={{ aspectRatio: `${bezel.width} / ${bezel.height}` }}>
        <div className="kp-clip-screen">
          {/* eslint-disable-next-line @next/next/no-img-element -- served as-is, like the stills */}
          <img
            src={poster.src}
            srcSet={`${posterSm.src} ${posterSm.width}w, ${poster.src} ${poster.width}w`}
            sizes={sizes}
            width={poster.width}
            height={poster.height}
            loading={eager ? "eager" : "lazy"}
            fetchPriority={eager ? "high" : undefined}
            decoding="async"
            alt=""
          />
          <video
            ref={ref}
            src={src}
            muted
            loop
            playsInline
            preload="none"
            aria-label={alt}
            className={started ? "is-on" : undefined}
            onPlaying={() => setStarted(true)}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
          />
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element -- served as-is, like the stills */}
        <img
          className="kp-clip-bezel"
          src={bezel.src}
          srcSet={`${bezelSm.src} ${bezelSm.width}w, ${bezel.src} ${bezel.width}w`}
          sizes={sizes}
          width={bezel.width}
          height={bezel.height}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          alt=""
        />
      </div>
      <button type="button" className="kp-clip-btn" onClick={toggle} aria-label={playing ? "Pause recording" : "Play recording"}>
        {playing ? "Pause" : "Play"}
      </button>
    </div>
  );
}
