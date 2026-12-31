"use client";

import { useEffect, useState } from "react";

type HeroLook = { slug: string; name: string; sm: string; lg: string };

/** Starts on a look, not on the original, so the first thing anyone sees is what Heyday does. */
const FIRST = "album-72";

/**
 * One photo, many looks. Real radio buttons, so touch, arrow keys and screen readers all work.
 * The first picture is in the HTML; the rest load once the page has settled.
 */
export default function Switcher({ looks }: { looks: HeroLook[] }) {
  // The previous picture stays put underneath while the new one fades in, so the photo never dims.
  const [{ now, before }, setShown] = useState({ now: FIRST, before: FIRST });
  const [settled, setSettled] = useState(false);

  useEffect(() => {
    const settle = () => setSettled(true);
    if (document.readyState === "complete") {
      const timer = setTimeout(settle, 200);
      return () => clearTimeout(timer);
    }
    window.addEventListener("load", settle, { once: true });
    return () => window.removeEventListener("load", settle);
  }, []);

  return (
    <div className="hd-switcher">
      <div className="hd-sun">
        <i />
        <i />
        <i />
        <div className="hd-print">
          <div className="hd-photo">
            {looks.map(({ slug, name, sm, lg }) => {
              if (slug !== FIRST && !settled && slug !== now) return null;
              const on = slug === now;
              return (
                <picture key={slug} className={on ? "is-on" : slug === before ? "is-under" : undefined}>
                  <source media="(max-width: 700px)" srcSet={sm} />
                  <img
                    src={lg}
                    width={900}
                    height={1200}
                    fetchPriority={slug === FIRST ? "high" : "low"}
                    alt={on ? `A café table with a coffee and a croissant, in the ${name} look.` : ""}
                  />
                </picture>
              );
            })}
          </div>
        </div>
      </div>

      <fieldset className="hd-names">
        <legend className="hd-sr">Choose a look for the photo</legend>
        {looks.map(({ slug, name }) => (
          <label key={slug}>
            <input
              type="radio"
              name="look"
              value={slug}
              checked={slug === now}
              onChange={() => setShown({ now: slug, before: now })}
            />
            <span>{name}</span>
          </label>
        ))}
      </fieldset>
    </div>
  );
}
