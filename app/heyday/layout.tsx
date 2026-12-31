import type { Viewport } from "next";
import { Figtree, Outfit } from "next/font/google";
import "./heyday.css";

// Like the other app pages, these take their look from the app, not from the rest of the site.
// Styles are scoped under `.hd`. Dark only: the photos carry the color.
const display = Outfit({ variable: "--hd-display", subsets: ["latin"] });
const text = Figtree({ variable: "--hd-text", subsets: ["latin"] });

export const viewport: Viewport = {
  themeColor: "#17130f",
  colorScheme: "dark",
};

export default function HeydayLayout({ children }: LayoutProps<"/heyday">) {
  return <div className={`hd ${display.variable} ${text.variable}`}>{children}</div>;
}
