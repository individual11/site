import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

// Share image for /shyshot: the headline and icon on the page's purple, with the "after" picture.
export const alt = "A help desk screenshot with the customer's name, email and other details blurred.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const [after, icon, bold] = await Promise.all([
    readFile(join(process.cwd(), "assets/shyshot/og-after.png")),
    readFile(join(process.cwd(), "assets/shyshot/icon-512.png")),
    readFile(join(process.cwd(), "assets/BricolageGrotesque-ExtraBold.ttf")),
  ]);
  const data = (buf: Buffer) => `data:image/png;base64,${buf.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          backgroundImage: "linear-gradient(135deg, #7C4DFF, #5326E0 70%)",
          color: "#fff",
          fontFamily: "Bricolage Grotesque",
        }}
      >
        <div style={{ position: "absolute", left: 56, top: 44, display: "flex", alignItems: "center", fontSize: 34 }}>
          {/* eslint-disable-next-line jsx-a11y/alt-text */}
          <img src={data(icon)} width={76} height={76} style={{ marginLeft: -8, marginRight: 8 }} />
          <span>Shyshot</span>
        </div>
        <div
          style={{
            position: "absolute",
            left: 60,
            top: 148,
            width: 560,
            display: "flex",
            fontSize: 70,
            lineHeight: 1.02,
            letterSpacing: -2,
          }}
        >
          Screenshots that hide your private info.
        </div>
        {/* eslint-disable-next-line jsx-a11y/alt-text */}
        <img
          src={data(after)}
          width={1220}
          height={780}
          style={{ position: "absolute", left: 500, top: 300, borderRadius: 14, boxShadow: "0 30px 80px rgba(23,18,43,.45)" }}
        />
      </div>
    ),
    { ...size, fonts: [{ name: "Bricolage Grotesque", data: bold, weight: 800, style: "normal" }] },
  );
}
