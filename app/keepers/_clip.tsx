"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A short, silent screen recording in place of a still. It shows its poster first and plays only
 * while it is on screen. The visitor can pause it, and it stays paused. Under Reduce Motion it never
 * starts by itself: the poster and a Play button are all there is.
 */
export default function Clip({
  src,
  poster,
  width,
  height,
  alt,
}: {
  src: string;
  poster: string;
  width: number;
  height: number;
  alt: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const held = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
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
      <video
        ref={ref}
        className="kp-shot"
        src={src}
        poster={poster}
        width={width}
        height={height}
        muted
        loop
        playsInline
        preload="none"
        aria-label={alt}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button type="button" className="kp-clip-btn" onClick={toggle}>
        {playing ? "Pause" : "Play"}
      </button>
    </div>
  );
}
