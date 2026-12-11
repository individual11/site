import Link from "next/link";
import { EMAIL, NAME, SITE_URL } from "@/lib/site";
import { CopyLink } from "./_demos";

export const APP_NAME = "Shyshot";

/**
 * The one switch between the two states of the page. While false, the page says
 * "Coming soon" and never links to the store (the listing isn't live and would fail).
 * At launch: set this to true, check PRICE, and swap the text button in <Cta> for
 * Apple's official Mac App Store badge (download it from Apple; don't redraw it).
 */
export const LAUNCHED: boolean = false;

export const APP_STORE_ID = "6845743557";
export const APP_STORE_URL = `https://apps.apple.com/app/id${APP_STORE_ID}`;
export const PRICE = "14.99";
export const PAGE_URL = `${SITE_URL}/shyshot`;
// TODO(owner): confirm the support address before the page goes live.
export const SUPPORT_EMAIL = EMAIL;
export const OWNER = NAME;

/** The app icon, drawn from brand/shyshot-icon.svg and cropped to the purple tile. */
export function Icon({ id, title }: { id: string; title?: string }) {
  return (
    <svg className="icon" viewBox="0 0 100 100" role={title ? "img" : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
      <defs>
        <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#A98BFF" />
          <stop offset="1" stopColor="#5326E0" />
        </linearGradient>
        <linearGradient id={`${id}-page`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#E9E0FF" />
        </linearGradient>
      </defs>
      <rect width="100" height="100" rx="22.45" fill={`url(#${id}-bg)`} />
      <path d="M35 28H59L69 38V78H35Z" fill="#1E085A" fillOpacity="0.3" />
      <path
        d="M20 27V16H31M69 16H80V27M80 73V84H69M31 84H20V73"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M33 25H57L67 35V75H33Z" fill={`url(#${id}-page)`} />
      <path d="M57 25V35H67Z" fill="#B9A3FF" />
      <rect x="39" y="40.5" width="22" height="4" rx="2" fill="#C7B4FF" />
      <rect x="38" y="49" width="24" height="7" rx="1.5" fill="#17122B" transform="rotate(-4 50 52.5)" />
      <rect x="39" y="60.5" width="14" height="4" rx="2" fill="#C7B4FF" />
    </svg>
  );
}

/** Main call to action. Before launch it is a status label, not a button or a dead link. */
export function Cta({ steps = true }: { steps?: boolean }) {
  if (!LAUNCHED) {
    return (
      <div className="cta">
        <span className="label">Coming soon to the Mac App Store</span>
        {steps && (
          <a className="button" href="#how">
            See how it works
          </a>
        )}
      </div>
    );
  }
  return (
    <div className="cta">
      {/* At launch, replace this text button with Apple's official badge, used under Apple's guidelines. */}
      <a className="button" href={APP_STORE_URL}>
        Get {APP_NAME} on the Mac App Store
      </a>
      <CopyLink url={PAGE_URL} />
      {steps && (
        <a className="textlink" href="#how">
          See how it works
        </a>
      )}
    </div>
  );
}

/** The line under the hero's call to action. */
export function CtaNote() {
  return (
    <p className="fine">
      {LAUNCHED ? `Free for 14 days, then $${PRICE} once. For macOS 15 or later.` : "For macOS 15 or later."}
    </p>
  );
}

/** Purple band at the top of the privacy and support pages. */
export function SubHeader({ title, note }: { title: string; note?: string }) {
  return (
    <div className="band sub-band">
      <div className="wrap">
        <header>
          <Link className="home" href="/shyshot">
            <Icon id="top" />
            <b>{APP_NAME}</b>
          </Link>
          <span className="soon">{LAUNCHED ? <a href={APP_STORE_URL}>Get {APP_NAME}</a> : "Coming soon"}</span>
        </header>
        <h1>{title}</h1>
        {note && <p className="sub">{note}</p>}
      </div>
    </div>
  );
}

export function Footer() {
  return (
    <div className="wrap">
      <footer>
        <span>© 2026 {OWNER}</span>
        <Link href="/shyshot/privacy">Privacy</Link>
        <Link href="/shyshot/support">Support</Link>
        <Link href="/shyshot#price">Price</Link>
        <Link href="/">individual11</Link>
        {LAUNCHED && (
          <span className="tm">
            Apple, Mac and macOS are trademarks of Apple Inc. App Store is a service mark of Apple Inc.
          </span>
        )}
      </footer>
    </div>
  );
}
