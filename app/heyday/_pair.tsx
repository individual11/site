"use client";

import { useRef, useState } from "react";
import type { CSSProperties, PointerEvent } from "react";

type Picture = { sm: string; lg: string };

/**
 * Before and after, with a divider. Drag anywhere on the picture, or focus it and use the arrow keys.
 * Up and down still scrolls the page. Without JavaScript, page.tsx's <noscript> styles lay the two
 * pictures side by side instead.
 */
export default function Pair({ look, before, after, alt }: { look: string; before: Picture; after: Picture; alt: string }) {
  const [split, setSplit] = useState(50);
  const input = useRef<HTMLInputElement>(null);

  const follow = (e: PointerEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    setSplit(Math.round(Math.min(100, Math.max(0, ((e.clientX - box.left) / box.width) * 100))));
  };

  const picture = ({ sm, lg }: Picture, text: string) => (
    // eslint-disable-next-line @next/next/no-img-element -- already sized and compressed
    <img
      src={lg}
      srcSet={`${sm} 450w, ${lg} 900w`}
      sizes="(min-width: 1000px) 560px, (min-width: 640px) 46vw, 92vw"
      width={900}
      height={1200}
      loading="lazy"
      decoding="async"
      draggable={false}
      alt={text}
    />
  );

  return (
    <div
      className="hd-pair"
      style={{ "--x": `${split}%` } as CSSProperties}
      onPointerDown={(e) => {
        if (e.button !== 0) return;
        e.currentTarget.setPointerCapture(e.pointerId);
        // On touch, wait for a sideways drag so that scrolling past doesn't move the divider.
        if (e.pointerType === "mouse") follow(e);
      }}
      onPointerMove={(e) => {
        if (e.currentTarget.hasPointerCapture(e.pointerId)) follow(e);
      }}
      onClick={(e) => {
        // The arrow keys carry on from wherever the divider was left. Keyboard clicks have no detail.
        if (e.detail) input.current?.focus({ preventScroll: true });
      }}
    >
      <div className="hd-before">
        {picture(before, "The same photo before.")}
        <span className="hd-label">Original</span>
      </div>
      <div className="hd-after">
        {picture(after, alt)}
        <span className="hd-label">{look}</span>
      </div>
      <input
        ref={input}
        type="range"
        min={0}
        max={100}
        value={split}
        onChange={(e) => setSplit(Number(e.target.value))}
        aria-label={`Compare the original with ${look}`}
        aria-valuetext={`${split}% original`}
      />
      <span className="hd-handle" aria-hidden="true" />
    </div>
  );
}
