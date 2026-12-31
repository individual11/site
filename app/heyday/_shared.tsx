import Link from "next/link";
import lockup from "@/assets/heyday/lockup-on-dark.svg";

/**
 * The launch switch. While false, every call to action is the plain text "Coming soon" and nothing links
 * to the App Store. On launch day: fill in APP_STORE_ID, set this to true, swap the button in `Cta`
 * (page.tsx) for Apple's official badge, and add the price question and SoftwareApplication data.
 */
export const LIVE: boolean = false;
export const APP_STORE_ID = "";
export const APP_STORE_URL = `https://apps.apple.com/app/id${APP_STORE_ID}`;
if (LIVE && !APP_STORE_ID) throw new Error("Heyday is LIVE without an APP_STORE_ID");

export const TERMS_URL = "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/";
export const PUBLISHER = "David Vogeleer";
/** Suggested in the brief. Confirm the mailbox exists before these pages go up. */
export const CONTACT_EMAIL = "heyday@individual11.com";

/** The icon and wordmark. Always this artwork: the wordmark is never typed out in a font. */
export function Lockup({ width, alt = "Heyday" }: { width: number; alt?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- an SVG, which the image optimizer skips
    <img src={lockup.src} width={width} height={Math.round((width * 787) / 2619)} alt={alt} />
  );
}

export function Header() {
  return (
    <header className="hd-wrap hd-top">
      <Link className="hd-brand" href="/heyday">
        <Lockup width={150} />
      </Link>
      {LIVE ? (
        <a className="hd-btn" href={APP_STORE_URL}>
          Get Heyday
        </a>
      ) : (
        <span className="hd-soft">Coming soon</span>
      )}
    </header>
  );
}

export function Footer() {
  return (
    <footer className="hd-footer">
      <div className="hd-wrap">
        <nav aria-label="Heyday">
          <Link href="/heyday/privacy">Privacy</Link>
          <Link href="/heyday/support">Support</Link>
          <a href={TERMS_URL}>Terms of Use</a>
        </nav>
        <p>Heyday is made with love in RVA.</p>
        <p>© 2026 {PUBLISHER}</p>
        <p className="hd-tm">
          Apple, the Apple logo, App Store, Apple TV, iCloud and iPhone are trademarks of Apple Inc., registered in the
          U.S. and other countries.
        </p>
      </div>
    </footer>
  );
}
