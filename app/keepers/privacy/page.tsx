import type { Metadata } from "next";
import { CONTACT_EMAIL, Footer, Header, PUBLISHER } from "../_shared";

const TITLE = "Keepers Privacy Policy";

/**
 * The policy is a draft until the app's owner approves it. While false, the page says so and asks
 * search engines to stay away. To publish: set this to true and give EFFECTIVE a date.
 *
 * Don't strengthen the claims. "Your photos are never sent to us" is true; "nothing touches the
 * internet" is not, because Apple downloads photos kept in iCloud.
 */
const APPROVED = false;
const EFFECTIVE = "[DATE]";
const HOST = "Vercel";

export const metadata: Metadata = {
  title: TITLE,
  description: "Keepers doesn’t collect any information about you. Your photos are never sent to us.",
  alternates: { canonical: "/keepers/privacy" },
  openGraph: { title: TITLE, url: "/keepers/privacy", siteName: "Keepers", type: "website" },
  twitter: { card: "summary", title: TITLE },
  ...(APPROVED ? {} : { robots: { index: false } }),
};

export default function KeepersPrivacy() {
  return (
    <>
      <Header />
      <main className="kp-prose">
        <h1>Keepers Privacy Policy</h1>
        {!APPROVED && (
          <p className="kp-draft">
            <strong>Draft.</strong> This policy hasn’t been approved yet and isn’t in effect.
          </p>
        )}
        <p>Effective {EFFECTIVE}</p>
        <p>
          Keepers is made by {PUBLISHER} (“we,” “us”). This policy covers the Keepers app for iPhone and iPad and
          its pages on this website.
        </p>

        <h2>The short version</h2>
        <ul>
          <li>We don’t collect any information about you through the app.</li>
          <li>Your photos are never sent to us.</li>
          <li>There’s no account, no advertising, no analytics and no tracking.</li>
        </ul>

        <h2>Your photos</h2>
        <p>
          Keepers needs your permission to see your photos. You can allow all of them or only the ones you choose.
        </p>
        <p>With your permission, Keepers:</p>
        <ul>
          <li>
            <strong>Shows your photos</strong> so you can compare them.
          </li>
          <li>
            <strong>Looks for similar photos</strong>, blurry shots, screenshots, receipts and documents. It also
            estimates which photo in a set came out best, if you turn that on.
          </li>
          <li>
            <strong>Deletes photos</strong> you choose, after your device asks you to confirm.
          </li>
          <li>
            <strong>Marks photos as favorites</strong> when you tell it to.
          </li>
        </ul>
        <p>
          All of this happens on your device. Some of it may happen in the background, usually at night while your
          device is charging.
        </p>
        <p>
          <strong>Faces.</strong> When you ask Keepers to suggest the best shot, it measures how well any faces came
          out. It doesn’t identify anyone, and it doesn’t save those measurements.
        </p>
        <p>
          <strong>Text.</strong> To spot receipts and documents, Keepers reads the text in photos that look like paper,
          then counts the characters and prices. It saves those counts, not the words.
        </p>

        <h2>What Keepers saves on your device</h2>
        <p>Keepers saves what it needs so it doesn’t have to start over each time:</p>
        <ul>
          <li>Which photos look alike, using the ID and dates your device gives each photo.</li>
          <li>
            A few numbers about photos it has checked, such as how sharp and how bright they are, and the text counts
            described above.
          </li>
          <li>
            Your settings, when the last background scan ran and what it got through, and how many suggested photos you
            kept or deleted.
          </li>
          <li>
            Whether Keepers Pro is unlocked, and how many of your three free Similar Shots sets you’ve used.
          </li>
        </ul>
        <p>
          It doesn’t save copies of your photos. None of this is sent to us. The information about your photos is left
          out of device backups. The rest may be included in your own iCloud or computer backup.
        </p>

        <h2>iCloud</h2>
        <p>
          If you use iCloud Photos, some of your photos may be stored only in iCloud. Your device downloads them from
          Apple when Keepers needs to show you one or suggest the best shot. Background scans don’t download photos.
        </p>
        <p>
          Photos you delete, and favorites you mark, are updated on your other devices too, just as they are in the
          Photos app. <a href="https://www.apple.com/legal/privacy/">Apple’s privacy policy</a> covers iCloud.
        </p>

        <h2>Purchases</h2>
        <p>
          Apple handles purchases of Keepers Pro. We never see your name, payment details or Apple Account. The app
          checks with Apple, on your device, whether Pro has been purchased and whether it’s still active. Apple gives
          us sales reports that don’t identify you.
        </p>

        <h2>Other apps</h2>
        <p>
          Other apps on your device can check whether Keepers is installed. We use this so our own apps can tell. They
          can’t see your photos or anything Keepers has saved.
        </p>

        <h2>Information from Apple</h2>
        <p>
          If you’ve chosen in your device’s settings to share analytics with app developers, Apple may give us crash
          reports and usage figures that don’t identify you. You can turn this off in Settings, under Privacy &amp;
          Security, then Analytics &amp; Improvements.
        </p>
        <p>
          If you test Keepers through TestFlight, Apple shares crash reports and any feedback you send, which may
          include your name and email address. We use these only to fix and improve the app.
        </p>

        <h2>If you email us</h2>
        <p>
          We’ll have your email address and whatever you send. We use it only to reply, and delete it when it’s no
          longer needed. You can ask us to delete it sooner.
        </p>

        <h2>This website</h2>
        <p>
          These Keepers pages don’t use cookies, analytics or tracking. Like any website, the company that hosts it, {HOST},
          may keep short-term logs that include IP addresses, to keep it running and secure.
        </p>

        <h2>Sharing</h2>
        <p>
          We don’t sell or share personal information. There are no other companies’ advertising, analytics or tracking
          tools in the app.
        </p>

        <h2>Changing your mind</h2>
        <ul>
          <li>
            <strong>Stop sharing photos:</strong> open Settings, then Apps, Keepers, Photos, and choose None.
          </li>
          <li>
            <strong>Remove what Keepers saved:</strong> delete the app. One number stays on your device: how many free
            sets you’ve used, so that reinstalling doesn’t start the count over. Copies of your settings may stay in
            your own backups until those are replaced.
          </li>
          <li>
            <strong>Get a photo back:</strong> look in Recently Deleted in the Photos app, for up to 30 days.
          </li>
        </ul>
        <p>
          We have nothing about your use of the app to look up, correct or delete, because we never receive it.
        </p>

        <h2>Children</h2>
        <p>Keepers doesn’t collect personal information from anyone, including children.</p>

        <h2>Changes</h2>
        <p>
          If this policy changes, we’ll post the new version here with a new date. If Keepers ever starts collecting
          information, we’ll say so here first.
        </p>

        <h2>Contact</h2>
        <p>
          Questions? Email{" "}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
        </p>
      </main>
      <Footer />
    </>
  );
}
