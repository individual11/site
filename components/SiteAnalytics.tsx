"use client";

import { usePathname } from "next/navigation";
import { Analytics } from "@vercel/analytics/next";

/**
 * Vercel Web Analytics for the site, left out of the Keepers pages: their privacy policy says
 * the website uses no analytics, so the script must not load there at all.
 */
export default function SiteAnalytics() {
  const pathname = usePathname();
  if (pathname === "/keepers" || pathname.startsWith("/keepers/")) return null;
  return <Analytics />;
}
