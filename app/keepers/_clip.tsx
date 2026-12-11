"use client";

import { useEffect, useRef, useState } from "react";

type Img = { src: string; width: number; height: number };

/**
 * A short, silent screen recording playing on the screen of a still iPhone. The device itself is
 * Apple's bezel artwork and never moves: the recording sits underneath it, in the screen's place.
 *
 * It shows the recording's first frame until it plays, and plays only while it is on screen. The
 * visitor can pause it, and it stays paused. Under Reduce Motion or Data Saver it never starts by
 * itself: the first frame and a Play button are all there is. The button sits below the device,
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
  alt,
}: {
  src: string;
  poster: Img;
  posterSm: Img;
  bezel: Img;
  bezelSm: Img;
  sizes: string;
  eager?: boolean;
  alt: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const held = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current!;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (saveData || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      held.current = true;
      return;
    }
    const watcher = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !held.current) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.5 },
    );
    watcher.observe(video);
    return () => watcher.disconnect();
  }, []);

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
