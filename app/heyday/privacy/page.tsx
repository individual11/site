import type { Metadata } from "next";
import { CONTACT_EMAIL, Footer, Header, PUBLISHER } from "../_shared";

const TITLE = "Heyday Privacy Policy";

/**
 * The policy is a draft until the app's owner approves it. While false, the page says so and asks
 * search engines to stay away. To publish: set this to true and give EFFECTIVE a date.
 *
 * The claims were checked against the app's code on December 31, 2026. Don't strengthen them.
 * If the app starts suggesting Keepers in its Settings, the brief has a line to add under
 * "What Heyday keeps on your device".
 */
const APPROVED: boolean = false;
const EFFECTIVE = "[DATE]";

export const metadata: Metadata = {
  title: TITLE,
  description: "Heyday doesn’t collect any information about you, and doesn’t upload your photos or videos.",
  alternates: { canonical: "/heyday/privacy" },
  openGraph: { title: TITLE, url: "/heyday/privacy", siteName: "Heyday", type: "website" },
  twitter: { card: "summary", title: TITLE },
  ...(APPROVED ? {} : { robots: { index: false } }),
};

export default function HeydayPrivacy() {
  return (
    <>
      <Header />
      <main className="hd-prose">
        <h1>Heyday Privacy Policy</h1>
        {!APPROVED && (
          <p className="hd-draft">
            <strong>Draft.</strong> This policy hasn’t been approved yet and isn’t in effect.
          </p>
        )}
        <p>Effective {EFFECTIVE}</p>
        <p>
          Heyday is made by {PUBLISHER} (“we,” “us”). This policy covers the Heyday app for iPhone and the Heyday pages
          on this website.
        </p>

        <h2>The short version</h2>
        <ul>
          <li>We don’t collect any information about you through the app.</li>
          <li>Heyday doesn’t upload your photos or videos.</li>
          <li>There’s no account, no advertising, no analytics and no tracking.</li>
        </ul>

        <h2>What Heyday asks for</h2>
        <ul>
          <li>
            <strong>Camera:</strong> to show your looks live, and take photos and videos.
          </li>
          <li>
            <strong>Microphone:</strong> to record sound with your videos.
          </li>
          <li>
            <strong>Adding to your photo library:</strong> to save what you make. This doesn’t let Heyday see the
            photos already there.
          </li>
        </ul>
        <p>
          When you open a photo or video from your library, Apple’s own picker shows them to you. Heyday receives only
          the ones you choose.
        </p>

        <h2>Your photos and videos</h2>
        <p>
          All editing happens on your iPhone. Some looks need to tell the subject from the background, so Heyday finds
          people and objects and estimates distance. It doesn’t identify anyone, and it doesn’t save those results.
        </p>
        <p>
          Photos you take are saved to your photo library with their look. Videos are saved when you choose Save. The
          pictures and videos Heyday saves or shares carry the date they were taken, but not the location.
        </p>
        <p>
          When you share something from Heyday, it goes to the app or person you choose, and their privacy policy
          applies.
        </p>

        <h2>What Heyday keeps on your device</h2>
        <ul>
          <li>Your settings, such as the last look you used and the looks you’ve hidden.</li>
          <li>A small copy of a photo, only if you choose one in Settings to preview the looks on.</li>
          <li>
            Temporary copies of videos you’re working on. Any that are left over are deleted the next time Heyday
            opens.
          </li>
        </ul>
        <p>
          None of this is sent to us. Your settings and the small preview photo may be included in your own iCloud or
          computer backup.
        </p>

        <h2>iCloud</h2>
        <p>
          If you use iCloud Photos, Apple may download a photo or video when you open it in Heyday, and sync what
          Heyday saves to your library. <a href="https://www.apple.com/legal/privacy/">Apple’s privacy policy</a>{" "}
          covers iCloud.
        </p>

        <h2>Information from Apple</h2>
        <p>
          If you’ve chosen in your device’s settings to share analytics with app developers, Apple may give us crash
          reports and usage figures that don’t identify you. You can turn this off in Settings, under Privacy &amp;
          Security, then Analytics &amp; Improvements.
        </p>
        <p>
          If you test Heyday through TestFlight, Apple shares crash reports and any feedback you send, which may
          include your name and email address. We use these only to fix and improve the app.
        </p>

        <h2>If you email us</h2>
        <p>
          We’ll have your email address and whatever you send. We use it only to reply, and delete it when it’s no
          longer needed. You can ask us to delete it sooner.
        </p>

        <h2>This website</h2>
        <p>
          The Heyday pages don’t use cookies, analytics or tracking. Like any website, the company that hosts it,
          Vercel, may keep short-term logs that include IP addresses, to keep it running and secure.
        </p>

        <h2>Sharing</h2>
        <p>
          We don’t sell or share personal information. There are no other companies’ advertising, analytics or tracking
          tools in the app.
        </p>

        <h2>Changing your mind</h2>
        <ul>
          <li>
            <strong>Stop access:</strong> open Settings, then Apps, then Heyday, and turn off Camera, Microphone or
            Photos.
          </li>
          <li>
            <strong>Remove what Heyday keeps:</strong> delete the app. Photos and videos you saved stay in your
            library, and copies of your settings may stay in your own backups until those are replaced.
          </li>
        </ul>
        <p>
          We have nothing about your use of the app to look up, correct or delete, because we never receive it.
        </p>

        <h2>Children</h2>
        <p>Heyday doesn’t collect personal information from anyone, including children.</p>

        <h2>Changes</h2>
        <p>
          If this policy changes, we’ll post the new version here with a new date. If Heyday ever starts collecting
          information, we’ll say so here first.
        </p>

        <h2>Contact</h2>
        <p>
          Questions? Email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
        </p>
      </main>
      <Footer />
    </>
  );
}
