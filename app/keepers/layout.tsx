import type { Viewport } from "next";
import "./keepers.css";

// Like /chess-clock and /headwaiter, these pages take their look from the app, not from the rest
// of the site. Styles are scoped under `.kp`. The app is black on purpose, so there is no light theme.
export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
};

export default function KeepersLayout({ children }: LayoutProps<"/keepers">) {
  return <div className="kp">{children}</div>;
}
