import type { Metadata } from "next";
import { APP_NAME, Footer, SubHeader, SUPPORT_EMAIL } from "../_shared";

const TITLE = `${APP_NAME}: Support`;
const DESCRIPTION = "Help with Shyshot, the Mac screenshot app that hides private info: permissions, shortcuts, purchases and refunds.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/shyshot/support" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/shyshot/support", siteName: APP_NAME, type: "website" },
  twitter: { card: "summary", title: TITLE, description: DESCRIPTION },
};

export default function ShyshotSupport() {
  return (
    <>
      <SubHeader title="Need a hand?" />
      <div className="wrap">
        <main className="prose">
          <p>
            Email <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>. Say which version of macOS you have and what
            happened. Please check any screenshot for private details before you attach it.
          </p>

          <h2>The permission is on but screenshots don&apos;t work.</h2>
          <p>
            Quit and reopen Shyshot. Still stuck? In System Settings, open Privacy &amp; Security, then Screen
            Recording (its name varies by macOS version). Turn Shyshot off and on, then reopen it.
          </p>

          <h2>The shortcut does nothing.</h2>
          <p>
            Another app may be using it, or an early version of macOS 15 may refuse it. Choose a different one in
            Shyshot&apos;s Settings, under General.
          </p>

          <h2>I bought it but it says trial.</h2>
          <p>
            Right-click Shyshot in the menu bar, choose the trial notice at the top, then Restore Purchase. Use the
            Apple Account you bought it with.
          </p>

          <h2>I&apos;d like a refund.</h2>
          <p>
            Apple handles those at <a href="https://reportaproblem.apple.com">reportaproblem.apple.com</a>.
          </p>
        </main>
      </div>
      <Footer />
    </>
  );
}
