import type { Metadata } from "next";
import { APP_NAME, Footer, OWNER, SubHeader, SUPPORT_EMAIL } from "../_shared";

const TITLE = `${APP_NAME}: Privacy policy`;
const DESCRIPTION =
  "Shyshot checks your screenshots on your Mac and doesn't upload them. There's no account, no tracking and no ads in the app.";
// TODO(owner): this text is the handoff's draft with the blanks filled in. Read and approve it before it goes live.
const EFFECTIVE = "December 10, 2026";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/shyshot/privacy" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/shyshot/privacy", siteName: APP_NAME, type: "website" },
  twitter: { card: "summary", title: TITLE, description: DESCRIPTION },
};

export default function ShyshotPrivacy() {
  return (
    <>
      <SubHeader title="Privacy policy" note={`Effective ${EFFECTIVE}`} />
      <div className="wrap">
        <main className="prose">
          <p>
            Shyshot is a Mac app made by {OWNER} (&quot;we&quot;). This policy covers the app and this website.
          </p>

          <h2>The short version</h2>
          <p>
            Your screenshots are checked on your Mac. Shyshot doesn&apos;t send them to us or anyone else. The app has
            no account, ads, analytics or tracking.
          </p>

          <h2>What Shyshot looks at</h2>
          <p>
            Shyshot needs the Screen Recording permission in macOS to take screenshots. It looks at your screen only
            when you start one. At that moment it takes a temporary picture of each connected display, so you can
            choose what to capture, and checks it for private information on your Mac. It drops those pictures from
            memory when it no longer needs them. It doesn&apos;t record video or sound.
          </p>
          <p>You can turn the permission off at any time in System Settings.</p>

          <h2>What&apos;s kept on your Mac</h2>
          <ul>
            <li>
              <b>Your screenshots.</b> Saved in Downloads, or a folder you choose, until you delete them.
            </li>
            <li>
              <b>Your settings.</b> These include any words, phrases and patterns you tell Shyshot to always or never
              hide.
            </li>
            <li>
              <b>A short list of recent screenshots.</b> The locations of the last six, for the Recent menu.
              &quot;Clear Recents&quot; empties the list and doesn&apos;t delete the files.
            </li>
            <li>
              <b>Uncovered originals, only if you ask.</b> The &quot;Keep originals&quot; setting is off at first. If
              you turn it on, Shyshot saves an uncovered copy of each screenshot in its own private folder on your Mac.
              These copies stay until you delete them. Turning the setting off, clearing Recents, or deleting the
              covered screenshot doesn&apos;t remove them.
            </li>
          </ul>
          <p>
            If you turn on &quot;Copy to clipboard&quot;, or choose Copy, the screenshot also goes on your clipboard.
            Other apps can read the clipboard, and macOS may share it with your other Apple devices.
          </p>
          <p>
            Your own backups and syncing services, such as Time Machine or iCloud Drive, may copy any of these files.
          </p>
          <p>
            If something goes wrong, Shyshot may note the error in your Mac&apos;s own system log. It doesn&apos;t send
            that to us.
          </p>

          <h2>What we receive</h2>
          <p>The app doesn&apos;t send us anything. We do get information in three other ways:</p>
          <ul>
            <li>
              <b>Apple.</b> You buy through the Mac App Store, so Apple handles your payment under its own privacy
              policy. Apple tells the app whether your Apple Account has a trial or purchase, and gives us sales
              reports. We don&apos;t get your name or card details. If you&apos;ve chosen to share analytics with app
              developers, Apple may also give us usage statistics and crash reports.
            </li>
            <li>
              <b>Beta testing.</b> If you test Shyshot through TestFlight, Apple shares your crash reports, usage and
              feedback with us, and your email address if we invited you by email. Feedback may include screenshots you
              attach.
            </li>
            <li>
              <b>Email.</b> If you write to us, we get your address and whatever you send, and use it to reply. We
              delete it when it&apos;s no longer needed, or sooner if you ask.
            </li>
          </ul>
          <p>We don&apos;t sell your information.</p>

          <h2>This website</h2>
          <p>
            This website doesn&apos;t use cookies or advertising trackers. It uses Vercel Web Analytics to count page
            views, which doesn&apos;t use cookies and doesn&apos;t identify individual visitors. Our hosting provider,
            Vercel, may keep ordinary server logs, including IP addresses, to run the site and keep it safe. The
            examples you can try on the Shyshot page run in your browser; what you type there isn&apos;t sent anywhere.
          </p>

          <h2>Your choices</h2>
          <p>
            You can delete your screenshots and change your settings at any time. You may have legal rights over
            information we hold about you, such as the right to see or delete it. Email us and we&apos;ll help. To
            delete kept originals, email us and we&apos;ll tell you where to find them.
          </p>

          <h2>Children</h2>
          <p>Shyshot isn&apos;t aimed at children, and the app doesn&apos;t send us information about anyone.</p>

          <h2>Changes</h2>
          <p>If this policy changes, we&apos;ll post the new version here with a new date.</p>

          <h2>Contact</h2>
          <p>
            <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
          </p>
        </main>
      </div>
      <Footer />
    </>
  );
}
