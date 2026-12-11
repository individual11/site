"use client";

import { useEffect, useState } from "react";

/** The before/after divider. It sets --p on the figure it sits in; without JavaScript the two pictures stack. */
export function CompareRange() {
  return (
    <input
      type="range"
      min={0}
      max={100}
      defaultValue={56}
      aria-label="Compare before and after"
      onInput={(e) => e.currentTarget.parentElement?.style.setProperty("--p", `${e.currentTarget.value}%`)}
    />
  );
}

const OWN_TEXT = "Re: Project Heron, TICKET-4821 and TICKET-4907. Ask Sam about invoice INV-2210.";
const SAVED = ["Project Heron", "TICKET-\\d+"];
const literal = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Splits the example line into plain and matched pieces. A pattern that isn't valid regex is read as plain text. */
function split(text: string, extra: string) {
  const parts = [...SAVED];
  const v = extra.trim();
  if (v) {
    try {
      new RegExp(v);
      parts.push(v);
    } catch {
      parts.push(literal(v));
    }
  }
  const re = new RegExp(parts.map((p) => `(?:${p})`).join("|"), "gi");
  const out: { text: string; hit: boolean }[] = [];
  let i = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (!m[0]) {
      re.lastIndex++;
      continue;
    }
    if (m.index > i) out.push({ text: text.slice(i, m.index), hit: false });
    out.push({ text: m[0], hit: true });
    i = m.index + m[0].length;
  }
  if (i < text.length) out.push({ text: text.slice(i), hit: false });
  return out;
}

/** "Your own list": two saved entries plus whatever the visitor types, matched live against an example line. */
export function OwnList() {
  const [pattern, setPattern] = useState("Sam");
  return (
    <>
      <div className="own">
        <div className="chips">
          <span>
            Project Heron<i>text</i>
          </span>
          <span>
            TICKET-\d+<i>regex</i>
          </span>
        </div>
        <label className="f" htmlFor="shy-pat">
          Try yours{" "}
          <input
            type="text"
            id="shy-pat"
            value={pattern}
            onChange={(e) => setPattern(e.target.value)}
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            aria-describedby="shy-pat-help"
          />
        </label>
        <p className="note" id="shy-pat-help">
          A word, or a pattern such as <code>INV-\d{"{4}"}</code>. It runs in this page only.
        </p>
      </div>
      <div className="demo own-demo">
        <p aria-live="polite">
          {split(OWN_TEXT, pattern).map((part, i) =>
            part.hit ? (
              <span className="x" data-k="own" key={i}>
                {part.text}
              </span>
            ) : (
              part.text
            ),
          )}
        </p>
      </div>
    </>
  );
}

const REVIEW_WORDS = "Thanks Jane. I've asked Sam Okafor in billing to refund order 88213 to the card ending 1111.".split(" ");
const REVIEW_COVERED = new Set([1, 16]);

/** The review window in miniature: click a word to cover or uncover it, hold Option (or the button) to peek. */
export function Review() {
  const [covered, setCovered] = useState(REVIEW_COVERED);
  const [peek, setPeek] = useState(false);

  useEffect(() => {
    const down = (e: KeyboardEvent) => e.key === "Alt" && setPeek(true);
    const up = (e: KeyboardEvent) => e.key === "Alt" && setPeek(false);
    const off = () => setPeek(false);
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    window.addEventListener("blur", off);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
      window.removeEventListener("blur", off);
    };
  }, []);

  const toggle = (i: number) =>
    setCovered((prev) => {
      const next = new Set(prev);
      if (!next.delete(i)) next.add(i);
      return next;
    });

  return (
    <div className={`win review${peek ? " peek" : ""}`}>
      <div className="bar" aria-hidden="true">
        <i />
        <i />
        <i />
        <span>Review</span>
      </div>
      <p className="body">
        {REVIEW_WORDS.map((word, i) => (
          <span key={i}>
            <button
              type="button"
              className={`w${covered.has(i) ? " cov" : ""}`}
              aria-pressed={covered.has(i)}
              aria-label={covered.has(i) ? `${word}, covered` : word}
              onClick={() => toggle(i)}
            >
              {word}
            </button>{" "}
          </span>
        ))}
      </p>
      <div className="tools">
        <button
          type="button"
          className="button ghost"
          onPointerDown={() => setPeek(true)}
          onPointerUp={() => setPeek(false)}
          onPointerLeave={() => setPeek(false)}
          onPointerCancel={() => setPeek(false)}
          onKeyDown={(e) => (e.key === " " || e.key === "Enter") && setPeek(true)}
          onKeyUp={() => setPeek(false)}
          onBlur={() => setPeek(false)}
        >
          Hold to peek
        </button>
        <span>
          or hold <kbd>⌥</kbd>. A name was missed here; click it.
        </span>
      </div>
    </div>
  );
}

/** After launch, on phones: the app can't be installed there, so offer the link for later. */
export function CopyLink({ url }: { url: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      className="button ghost copy"
      onClick={() => navigator.clipboard.writeText(url).then(() => setCopied(true))}
    >
      <span aria-live="polite">{copied ? "Link copied" : "Copy link for your Mac"}</span>
    </button>
  );
}
