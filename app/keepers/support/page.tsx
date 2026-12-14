import type { Metadata } from "next";
import { CONTACT_EMAIL, Footer, Header } from "../_shared";

const TITLE = "Keepers Support";

export const metadata: Metadata = {
  title: TITLE,
  description: "Help with Keepers for iPhone and iPad.",
  alternates: { canonical: "/keepers/support" },
  openGraph: { title: TITLE, url: "/keepers/support", siteName: "Keepers", type: "website" },
  twitter: { card: "summary", title: TITLE },
};

export default function KeepersSupport() {
  return (
    <>
      <Header />
      <main className="kp-prose">
        <h1>Keepers Support</h1>
        <p>
          Need a hand? Email us at{" "}
          {CONTACT_EMAIL.startsWith("[") ? CONTACT_EMAIL : <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>} and
          we’ll get back to you.
        </p>

        <h2>What if I delete the wrong one?</h2>
        <p>
          Open the Photos app and look in Recently Deleted. Photos stay there for 30 days. After that they’re gone for
          good. <a href="https://support.apple.com/en-us/104967">Apple’s steps for getting a photo back.</a>
        </p>

        <h2>I use iCloud Photos. What happens when I delete?</h2>
        <p>
          The same as deleting in the Photos app: the photo is removed from all your devices, and you have 30 days to
          change your mind.
        </p>

        <h2>Do I have to give it all my photos?</h2>
        <p>No. You can let Keepers see only the photos you choose, and change that at any time in Settings.</p>

        <h2>Keepers can’t see my photos.</h2>
        <p>Open the Settings app, tap Apps, then Keepers, then Photos, and choose Full Access.</p>

        <h2>How do I cancel?</h2>
        <p>
          In the Settings app, tap your name, then Subscriptions. The lifetime version never renews, so there’s nothing
          to cancel. <a href="https://support.apple.com/en-us/118428">Apple’s steps for canceling.</a>
        </p>

        <h2>How do I get a refund?</h2>
        <p>
          Apple handles all payments. <a href="https://support.apple.com/en-us/118223">Ask Apple for a refund.</a>
        </p>
      </main>
      <Footer />
    </>
  );
}
