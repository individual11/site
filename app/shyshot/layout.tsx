import type { Viewport } from "next";
import "./shyshot.css";

// Like /chess-clock and /headwaiter, these pages take their look from the app, not from
// the rest of the site. Styles are scoped under `.shy` and follow the system's light or dark setting.
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#7c4dff" },
    { media: "(prefers-color-scheme: dark)", color: "#5326e0" },
  ],
};

export default function ShyshotLayout({ children }: LayoutProps<"/shyshot">) {
  return <div className="shy">{children}</div>;
}
