"use client";

import { usePathname } from "next/navigation";
import { Analytics } from "@vercel/analytics/next";

/** App pages whose privacy policies say the website uses no analytics. */
const NO_ANALYTICS = ["/keepers", "/heyday"];

/** Vercel Web Analytics for the site. On the pages above the script must not load at all. */
export default function SiteAnalytics() {
  const pathname = usePathname();
  if (NO_ANALYTICS.some((path) => pathname === path || pathname.startsWith(`${path}/`))) return null;
  return <Analytics />;
}
