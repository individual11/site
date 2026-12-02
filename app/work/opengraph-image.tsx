import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { PALETTE } from "@/lib/palette";
import { NAME } from "@/lib/site";

// Share image for /work: the five roles from the intro, alternating logic green
// and creative bone, beside a still frame of the Eleven field.
const ROLES = ["Developer", "Creative technologist", "Copywriter", "Creative director", "CTO"];

export const alt = `Work · ${NAME}: ${ROLES.join(", ")}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const FIELD_W = 340;
const FIELD_H = 630;

/**
 * A still "11" from the particle field, as SVG: green squares stepped on an 8px
 * grid left of the seam (logic), bone dots right of it (creative). Seeded, so
 * every build draws the same frame.
 */
function elevenField() {
  let seed = 11;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  const seam = FIELD_W / 2;
  // One "1" = stem + flag. Second one is the first shifted right.
  const one = (dx: number): [number, number][][] => [
    [[dx + 92, 180], [dx + 142, 180], [dx + 142, 450], [dx + 92, 450]],
    [[dx + 142, 180], [dx + 142, 236], [dx + 52, 272], [dx + 52, 222]],
  ];
  const shapes = [...one(0), ...one(130)];

  const inPoly = (x: number, y: number, poly: [number, number][]) => {
    let inside = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const [xi, yi] = poly[i];
      const [xj, yj] = poly[j];
      if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
    }
    return inside;
  };
  const inside = (x: number, y: number) => shapes.some((p) => inPoly(x, y, p));

  const parts: string[] = [
    `<line x1="${seam}" y1="0" x2="${seam}" y2="${FIELD_H}" stroke="rgba(${PALETTE.seamRgb},0.12)" stroke-width="1"/>`,
  ];
  for (let y = 0; y < FIELD_H; y += 8) {
    for (let x = 0; x < seam; x += 8) {
      const inS = inside(x + 4, y + 4);
      if (inS ? rand() < 0.78 : rand() < 0.035) {
        const s = inS && rand() >= 0.25 ? 6 : 4;
        const op = inS ? 1 : 0.35;
        parts.push(`<rect x="${x + 1}" y="${y + 1}" width="${s}" height="${s}" fill="${PALETTE.logic}" fill-opacity="${op}"/>`);
      }
    }
  }
  for (let i = 0; i < 9000; i++) {
    const x = seam + rand() * (FIELD_W - seam);
    const y = rand() * FIELD_H;
    const inS = inside(x, y);
    if (inS ? rand() < 0.5 : rand() < 0.02) {
      const r = inS ? 1.2 + rand() * 1.3 : 1;
      const op = inS ? 1 : 0.35;
      parts.push(`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(2)}" fill="${PALETTE.creative}" fill-opacity="${op}"/>`);
    }
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${FIELD_W}" height="${FIELD_H}" viewBox="0 0 ${FIELD_W} ${FIELD_H}">${parts.join("")}</svg>`;
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
}

export default async function Image() {
  const [display, mono, monoBold] = await Promise.all([
    readFile(join(process.cwd(), "assets/BricolageGrotesque-ExtraBold.ttf")),
    readFile(join(process.cwd(), "assets/SpaceMono-Regular.ttf")),
    readFile(join(process.cwd(), "assets/SpaceMono-Bold.ttf")),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          backgroundColor: PALETTE.bg,
        }}
      >
        {/* eslint-disable-next-line jsx-a11y/alt-text */}
        <img src={elevenField()} width={FIELD_W} height={FIELD_H} style={{ position: "absolute", right: 0, top: 0 }} />
        <div
          style={{
            position: "absolute",
            left: 64,
            top: 56,
            display: "flex",
            fontFamily: "Space Mono",
            fontSize: 20,
            letterSpacing: 2,
            textTransform: "uppercase",
            color: PALETTE.dim,
          }}
        >
          <span style={{ color: PALETTE.accent }}>Work</span>
          <span>&nbsp;·&nbsp;{NAME}</span>
        </div>
        <div
          style={{
            position: "absolute",
            left: 64,
            top: 118,
            display: "flex",
            flexDirection: "column",
            fontFamily: "Bricolage Grotesque",
            fontSize: 74,
            lineHeight: 1,
            letterSpacing: -1.85,
          }}
        >
          {ROLES.map((role, i) => (
            <span key={role} style={{ color: i % 2 ? PALETTE.creative : PALETTE.logic }}>
              {role}
            </span>
          ))}
        </div>
        <div
          style={{
            position: "absolute",
            right: 56,
            bottom: 44,
            display: "flex",
            fontFamily: "Space Mono",
            fontWeight: 700,
            fontSize: 22,
            letterSpacing: 1.8,
            color: PALETTE.accent,
          }}
        >
          INDIVIDUAL11.COM/WORK
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Bricolage Grotesque", data: display, weight: 800, style: "normal" },
        { name: "Space Mono", data: mono, weight: 400, style: "normal" },
        { name: "Space Mono", data: monoBold, weight: 700, style: "normal" },
      ],
    },
  );
}
