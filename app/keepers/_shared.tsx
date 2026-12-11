import Link from "next/link";
import iconSvg from "@/assets/keepers/icon.svg";

/**
 * The launch switch. While false, every call to action is the plain text "Coming soon" and nothing
 * links to the App Store (the link gives an error until the app is out). On launch day set it to true:
 * the buttons appear and Safari shows Apple's own download banner.
 */
export const LIVE = false;

export const APP_NAME = "Keepers";
export const APP_STORE_ID = "6839256324";
export const APP_STORE_URL = `https://apps.apple.com/app/id${APP_STORE_ID}`;
export const TERMS_URL = "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/";

// Still to come from the app's owner. Shown in square brackets until filled in.
export const PUBLISHER = "[PUBLISHER NAME]";
export const CONTACT_EMAIL = "[CONTACT EMAIL]";

/** The app icon. Decorative wherever the word Keepers is beside it. */
export function Icon({ size, alt = "" }: { size: number; alt?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- an SVG, which the image optimizer skips
    <img className="kp-icon" src={iconSvg.src} width={size} height={size} alt={alt} />
  );
}

export function Header() {
  return (
    <header className="kp-top">
      <div className="kp-wrap kp-bar">
        <Link className="kp-brand" href="/keepers">
          <Icon size={32} />
          <span>{APP_NAME}</span>
        </Link>
        {LIVE ? (
          <a className="kp-btn kp-btn-sm" href={APP_STORE_URL}>
            Get Keepers
          </a>
        ) : (
          <span className="kp-soon-h">Coming soon</span>
        )}
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="kp-footer">
      <div className="kp-wrap">
        <p>
          <Link href="/keepers/privacy">Privacy</Link> · <Link href="/keepers/support">Support</Link> ·{" "}
          <a href={TERMS_URL}>Terms of Use</a>
        </p>
        <p>Keepers is made with love in RVA.</p>
        <p>
          © 2026 {PUBLISHER}
        </p>
        <p className="kp-tm">
          Apple, the Apple logo, App Store, Apple TV, iCloud, iPad and iPhone are trademarks of Apple Inc., registered
          in the U.S. and other countries.
        </p>
      </div>
    </footer>
  );
}
