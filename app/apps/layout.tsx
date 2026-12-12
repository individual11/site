import type { Viewport } from "next";
import "./apps.css";

// Like the app pages it links to, /apps doesn't use the site's brutalist look: each app is
// shown in its own colours. Styles are scoped under `.ap`, which _shell.tsx renders.
export const viewport: Viewport = {
  themeColor: "#212e3d",
};

export default function AppsLayout({ children }: LayoutProps<"/apps">) {
  return children;
}
