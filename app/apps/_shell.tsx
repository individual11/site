"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export type LineupItem = {
  slug: string;
  name: string;
  device: string;
  icon: React.ReactNode;
};

/**
 * The page frame: heading, the sticky icon lineup, then the rooms (passed in as children).
 * The lineup and heading take the colours of whichever room is on screen. Without script the
 * icons are still plain links to each room and the page keeps the first app's colours.
 */
export function Shell({ items, heading, children }: { items: LineupItem[]; heading: string; children: React.ReactNode }) {
  const [current, setCurrent] = useState(items[0].slug);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const rooms = root.current?.querySelectorAll<HTMLElement>("[data-room]");
    if (!rooms?.length) return;
    // A room is current while it covers the middle of the window.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setCurrent(entry.target.id);
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    rooms.forEach((room) => observer.observe(room));
    return () => observer.disconnect();
  }, []);

  return (
    <div className={`ap ap-t-${current}`} ref={root}>
      <header className="ap-head">
        <Link className="ap-home" href="/">
          individual11
        </Link>
        <h1>{heading}</h1>
      </header>

      <nav className="ap-lineup" aria-label="Apps">
        {items.map((item, i) => (
          <a
            className={i === 2 ? "ap-pick ap-pick-gap" : "ap-pick"}
            href={`#${item.slug}`}
            aria-current={item.slug === current ? "location" : undefined}
            key={item.slug}
          >
            {item.icon}
            <b>{item.name}</b>
            <small>{item.device}</small>
          </a>
        ))}
      </nav>

      {children}
    </div>
  );
}
