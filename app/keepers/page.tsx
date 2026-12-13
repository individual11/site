import type { Metadata } from "next";
import Link from "next/link";
import { APP_STORE_ID, APP_STORE_URL, Footer, Header, Icon, LIVE } from "./_shared";
import { Shot, type ShotName } from "./_shots";

const TITLE = "Keepers: Pick Your Best Shots";
const DESCRIPTION =
  "Compare similar photos side by side, keep the best and delete the rest. Free for iPhone and iPad. No account, no ads, no tracking.";
const SOCIAL_TITLE = "Keep the best shot. Let the rest go.";
const SOCIAL_DESCRIPTION =
  "Keepers puts similar photos side by side, so it’s easy to keep the best and delete the rest. Free for iPhone and iPad.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/keepers" },
  openGraph: {
    title: SOCIAL_TITLE,
    description: SOCIAL_DESCRIPTION,
    url: "/keepers",
    siteName: "Keepers",
    type: "website",
  },
  twitter: { card: "summary_large_image", title: SOCIAL_TITLE, description: SOCIAL_DESCRIPTION },
  // Apple's own download banner in Safari. Only once the app can be downloaded.
  ...(LIVE ? { itunes: { appId: APP_STORE_ID } } : {}),
};

// The icon's eight colors, in order around the wheel.
const WHEEL = ["#F2605A", "#FFA63C", "#F7D843", "#9FD447", "#33BF8E", "#4F95E0", "#7E6CC6", "#D3588D"];
const accent = (color: string) => ({ "--c": color }) as React.CSSProperties;

// Sizes for a screenshot that fills its card: full width on phones, a share of the 1120px page above that.
const FULL = "(min-width: 1120px) 1080px, 94vw";
const THIRD = "(min-width: 1120px) 314px, (min-width: 760px) 28vw, 90vw";
const WIDE = "(min-width: 1120px) 620px, (min-width: 760px) 56vw, 90vw";

const STEPS: [string, string, ShotName][] = [
  [
    "Pick a few that look alike.",
    "Open All Photos or one of your albums and choose them. Press and drag to select a whole run at once. Then tap Compare.",
    "allPhotos",
  ],
  [
    "Compare them.",
    "Drag a photo across to keep it. Now it sits beside the next one, so you can see which is better. Flick the ones you don’t want off the screen.",
    "flick",
  ],
  [
    "Delete the rest.",
    "See what you’re keeping and what’s going. Tap any photo to change your mind, then delete them all together.",
    "finish",
  ],
];

const FEATURES: [string, string][] = [
  [
    "Zoom both at once.",
    "Pinch one photo and the other zooms to the same spot. Who blinked? Which is sharper? Now you can tell.",
  ],
  ["Undo as much as you like.", "Flicked the wrong one? Bring it back. You can undo every step until you delete."],
  [
    "Nothing’s deleted until you say so.",
    "Photos you haven’t decided on are kept. When you tap Delete, your iPhone or iPad asks you to confirm. Deleted photos stay in Recently Deleted for 30 days.",
  ],
  ["Favorites and bursts, too.", "Tap a photo to favorite it. Open a burst to compare the shots inside."],
];

const PRO: [string, string][] = [
  [
    "Similar Shots",
    "Keepers looks through your photos and groups the ones that are nearly the same. Open a set and start comparing. Everyone sees the sets Keepers found and can finish three of them for free. Pro opens the rest.",
  ],
  [
    "Suggest the Best Shot",
    "Turn it on, and Keepers marks the photo that came out best and tells you why, like “Sharpest” or “Best faces.” If it’s too close to call, it says that instead. The choice is still yours.",
  ],
  ["Overnight scanning", "Keepers can look for new sets while your iPhone or iPad charges overnight."],
  [
    "Apple TV View",
    "Mirror your iPhone to an Apple TV, and just the two photos fill the screen. Choose together, from the couch.",
  ],
  ["App icons", "Six more icons for your Home Screen."],
];

// Finding similar photos is Pro, apart from three sets everyone can try for free.
// Everything about choosing, comparing and deleting is free.
const COMPARE: [string, string, string][] = [
  ["Choose from All Photos and Albums", "Included", "Included"],
  ["Compare side by side, with matching zoom", "Included", "Included"],
  ["Undo, favorites and bursts", "Included", "Included"],
  ["Delete as many photos as you like", "Included", "Included"],
  ["Similar Shots", "3 sets", "Every set"],
  ["Suggest the Best Shot", "In your 3 free sets", "Included"],
  ["Overnight scanning", "Not included", "Included"],
  ["Apple TV View", "Not included", "Included"],
  ["App icons", "1", "All 7"],
];

// Prices always carry "per year" or "one time", and the yearly one says it renews.
const PLANS: [string, string, string, string][] = [
  ["Free", "$0", "", "All the comparing, with no limits. Plus three Similar Shots sets to try."],
  ["Pro, yearly", "$4.99", "per year", "Renews each year until you cancel."],
  ["Pro, for life", "$9.99", "one time", "Pay once. No renewals."],
];

const QUESTIONS: [string, string][] = [
  [
    "Is Keepers really free?",
    "Yes. You can choose photos, compare them and delete as many as you like for free. Keepers also finds similar photos for you, and you can finish three of those sets for free. Keepers Pro is optional and opens the rest.",
  ],
  [
    "Does Keepers upload my photos?",
    "No. Keepers looks at them on your iPhone or iPad. If some of your photos are kept in iCloud, Apple downloads them to your device so you can see them.",
  ],
  [
    "Can it delete photos without asking me?",
    "No. You choose what goes, and your iPhone or iPad asks you to confirm every time.",
  ],
  [
    "What if I delete the wrong one?",
    "Open the Photos app and look in Recently Deleted. Photos stay there for 30 days. After that they’re gone for good.",
  ],
  [
    "I use iCloud Photos. What happens when I delete?",
    "The same as deleting in the Photos app: the photo is removed from all your devices, and you have 30 days to change your mind.",
  ],
  [
    "Do I have to give it all my photos?",
    "No. You can let Keepers see only the photos you choose, and change that at any time in Settings.",
  ],
  [
    "Does it recognize people?",
    "No. Suggest the Best Shot can tell how well a face came out, but not whose it is.",
  ],
  ["Does it work with videos?", "Keepers is for photos."],
  ["Can I share Pro with my family?", "Yes. Both the yearly and lifetime versions work with Family Sharing."],
  [
    "How do I cancel?",
    "In the Settings app, tap your name, then Subscriptions. The lifetime version never renews, so there’s nothing to cancel.",
  ],
  ["I bought Pro. How do I get it on a new device?", "Open Settings in Keepers and tap Restore Purchases."],
  [
    "What happens if my year of Pro ends?",
    "The Pro features lock again. Your photos aren’t touched, and comparing stays free.",
  ],
  ["Do I get three more free sets if I reinstall?", "No. The three sets are counted once per device."],
  [
    "I bought Keepers in 2015. Do I get Pro?",
    "This is a brand new app, so Pro is a separate purchase. Comparing photos the way you used to is free.",
  ],
  [
    "What do I need to run it?",
    "An iPhone or iPad with iOS 18 or iPadOS 18, or later. On iPhone, Keepers works sideways, so your photos get more room.",
  ],
];

/**
 * The call to action. Before launch it is plain text and not a link.
 * Once live, the hero should carry Apple's official "Download on the App Store" badge (one per page,
 * unaltered, 40px tall or more); until that artwork is added it shows the ordinary button.
 */
function Cta() {
  return LIVE ? (
    <a className="kp-btn" href={APP_STORE_URL}>
      Get Keepers
    </a>
  ) : (
    <p className="kp-soon">Coming soon to the App Store</p>
  );
}

export default function Keepers() {
  return (
    <>
      <Header />

      <main>
        <section className="kp-hero">
          <div className="kp-wrap">
            <Icon size={88} />
            <h1>
              Keep the best shot.
              <br />
              Let the rest go.
            </h1>
            <p className="kp-sub">
              Keepers puts similar photos side by side, so it’s easy to keep the best and delete the rest.
            </p>
            <div className="kp-wheel" aria-hidden="true">
              {WHEEL.map((color) => (
                <i key={color} style={{ background: color }} />
              ))}
            </div>
            <Cta />
            <p className="kp-under">Free for iPhone and iPad. No account needed.</p>
            <div className="kp-hero-device">
              <Shot name="compare" sizes={FULL} eager />
            </div>
          </div>
        </section>

        <section style={accent(WHEEL[1])} aria-labelledby="how">
          <div className="kp-wrap">
            <h2 id="how">Three steps to one good photo</h2>
            <ol className="kp-grid3" role="list">
              {STEPS.map(([title, text, shot], i) => (
                <li className="kp-card kp-step" key={title}>
                  <Shot name={shot} sizes={THIRD} />
                  <span className="kp-chip" aria-hidden="true">
                    {i + 1}
                  </span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section style={accent(WHEEL[2])} aria-labelledby="features">
          <div className="kp-wrap">
            <h2 id="features">Easy to choose. Easy to undo.</h2>
            <div className="kp-bento">
              {FEATURES.map(([title, text], i) => (
                <div className={i === 0 ? "kp-card kp-feat kp-feat-big" : "kp-card kp-feat"} key={title}>
                  {i === 0 && (
                    <div className="kp-feat-shot">
                      <Shot name="zoom" sizes={WIDE} />
                    </div>
                  )}
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section style={accent(WHEEL[3])} aria-labelledby="pro">
          <div className="kp-wrap">
            <div className="kp-card kp-pro">
              <span className="kp-tag">Keepers Pro</span>
              <h2 id="pro">Let Keepers find them for you</h2>
              <p className="kp-lede">Comparing is free. Pro does the searching. Try it on three sets, free.</p>
              <div className="kp-progrid">
                <div>
                  <Shot name="similar" sizes={WIDE} />
                  <div className="kp-pro-sm">
                    <Shot name="bestShot" sizes="(min-width: 760px) 360px, 90vw" />
                  </div>
                </div>
                <div>
                  {PRO.map(([title, text]) => (
                    <div className="kp-proi" key={title}>
                      <h3>{title}</h3>
                      <p>{text}</p>
                    </div>
                  ))}
                </div>
              </div>
              <p className="kp-pro-price">$4.99 a year, or $9.99 once and it’s yours for life.</p>
            </div>
          </div>
        </section>

        <section style={accent(WHEEL[4])} aria-labelledby="ipad">
          <div className="kp-wrap">
            <div className="kp-card kp-ipad">
              <div>
                <h2 id="ipad">More room to look closely</h2>
                <p className="kp-soft">
                  Keepers works on iPad, too. Hold it any way you like, or put it beside another app.
                </p>
              </div>
              <Shot name="ipad" sizes={WIDE} />
            </div>
          </div>
        </section>

        <section style={accent(WHEEL[5])} aria-labelledby="plans">
          <div className="kp-wrap">
            <h2 id="plans">Free to use. Pro if you want it.</h2>
            <div className="kp-card kp-narrow">
              <table className="kp-cmp" aria-labelledby="plans">
                <thead>
                  <tr>
                    <td />
                    <th scope="col">Free</th>
                    <th scope="col">Pro</th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARE.map(([feature, free, pro]) => (
                    <tr key={feature}>
                      <th scope="row">{feature}</th>
                      <td className={free === "Not included" ? "kp-no" : undefined}>{free}</td>
                      <td>{pro}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="kp-plans kp-narrow">
              {PLANS.map(([name, price, per, text]) => (
                <div className="kp-card kp-plan" key={name}>
                  <h3>{name}</h3>
                  <p className="kp-price">
                    {price}
                    {per && <span> {per}</span>}
                  </p>
                  <p className="kp-soft">{text}</p>
                </div>
              ))}
            </div>
            <p className="kp-small">
              Both kinds of Pro work with Family Sharing. Prices are in US dollars and vary by country. Payment goes
              through your Apple Account. The yearly plan renews automatically unless you cancel at least 24 hours
              before it ends.
            </p>
          </div>
        </section>

        <section style={accent(WHEEL[6])} aria-labelledby="privacy">
          <div className="kp-wrap">
            <div className="kp-card kp-narrow kp-priv">
              <h2 id="privacy">Your photos stay yours</h2>
              <p className="kp-soft">
                Keepers does its work on your iPhone or iPad. Your photos are never sent to us, and we don’t know who
                you are or what you keep. No account. No ads. No tracking.
              </p>
              <p className="kp-soft">
                If you use iCloud Photos, Apple still stores and syncs your photos, as always.
              </p>
              <p>
                <Link href="/keepers/privacy">Read the privacy policy</Link>
              </p>
            </div>
          </div>
        </section>

        <section style={accent(WHEEL[7])} aria-labelledby="questions">
          <div className="kp-wrap">
            <h2 id="questions">Questions</h2>
            <div className="kp-faq kp-narrow">
              {QUESTIONS.map(([question, answer]) => (
                <details key={question}>
                  <summary>{question}</summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="kp-last" aria-labelledby="last">
          <div className="kp-wrap">
            <Icon size={64} />
            <h2 id="last">
              You already took the good one.
              <br />
              Go find it.
            </h2>
            <Cta />
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
