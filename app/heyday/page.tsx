import type { Metadata } from "next";
import type { StaticImageData } from "next/image";
import type { CSSProperties } from "react";
import Link from "next/link";
import prints from "@/assets/heyday/hero-prints-1800.webp";
import printsSm from "@/assets/heyday/hero-prints-900.webp";
import dogA from "@/assets/heyday/pairs/dog-original-900.webp";
import dogASm from "@/assets/heyday/pairs/dog-original-450.webp";
import dogB from "@/assets/heyday/pairs/dog-press-bw-900.webp";
import dogBSm from "@/assets/heyday/pairs/dog-press-bw-450.webp";
import friendsA from "@/assets/heyday/pairs/friends-original-900.webp";
import friendsASm from "@/assets/heyday/pairs/friends-original-450.webp";
import friendsB from "@/assets/heyday/pairs/friends-portrait-400-900.webp";
import friendsBSm from "@/assets/heyday/pairs/friends-portrait-400-450.webp";
import lakeA from "@/assets/heyday/pairs/lake-original-900.webp";
import lakeASm from "@/assets/heyday/pairs/lake-original-450.webp";
import lakeB from "@/assets/heyday/pairs/lake-grand-hotel-900.webp";
import lakeBSm from "@/assets/heyday/pairs/lake-grand-hotel-450.webp";
import picnicA from "@/assets/heyday/pairs/picnic-original-900.webp";
import picnicASm from "@/assets/heyday/pairs/picnic-original-450.webp";
import picnicB from "@/assets/heyday/pairs/picnic-album-72-900.webp";
import picnicBSm from "@/assets/heyday/pairs/picnic-album-72-450.webp";
import picnicC from "@/assets/heyday/pairs/picnic-toy-camera-900.webp";
import picnicCSm from "@/assets/heyday/pairs/picnic-toy-camera-450.webp";
import cameraPhoto from "@/assets/heyday/screens/camera-photo-1400.webp";
import cameraPhotoSm from "@/assets/heyday/screens/camera-photo-700.webp";
import cameraVideo from "@/assets/heyday/screens/camera-video-1400.webp";
import cameraVideoSm from "@/assets/heyday/screens/camera-video-700.webp";
import editorEffects from "@/assets/heyday/screens/editor-effects-1400.webp";
import editorEffectsSm from "@/assets/heyday/screens/editor-effects-700.webp";
import editorLooks from "@/assets/heyday/screens/editor-looks-1400.webp";
import editorLooksSm from "@/assets/heyday/screens/editor-looks-700.webp";
import { HERO_LOOKS, LOOKS } from "./_looks";
import Pair from "./_pair";
import { APP_STORE_ID, APP_STORE_URL, Footer, Header, LIVE, Lockup } from "./_shared";
import Switcher from "./_switcher";

const DESCRIPTION =
  "An iPhone camera and editor with 28 looks from other eras. See them live, use them on photos and videos, and take each one apart.";
const SOCIAL = { title: "Heyday", description: "Every era in your camera." };

export const metadata: Metadata = {
  title: "Heyday: every era in your camera",
  description: DESCRIPTION,
  alternates: { canonical: "/heyday" },
  openGraph: { ...SOCIAL, url: "/heyday", siteName: "Heyday", type: "website" },
  twitter: { card: "summary_large_image", ...SOCIAL },
  // Apple's own download banner in Safari. Only once the app can be downloaded.
  ...(LIVE ? { itunes: { appId: APP_STORE_ID } } : {}),
};

const PAIRS: [string, StaticImageData, StaticImageData, StaticImageData, StaticImageData, string][] = [
  ["Press B&W", dogASm, dogA, dogBSm, dogB, "A golden retriever running on a beach, in grainy black and white."],
  ["Portrait 400", friendsASm, friendsA, friendsBSm, friendsB, "Two friends laughing under a tree, in soft pastel color."],
  ["Grand Hotel", lakeASm, lakeA, lakeBSm, lakeB, "A mountain lake in dusty pink and lilac."],
  ["Album ’72", picnicASm, picnicA, picnicBSm, picnicB, "Friends and a small dog at a picnic, in faded, warm color."],
  ["Toy Camera", picnicASm, picnicA, picnicCSm, picnicC, "The same picnic with dark corners and an orange light leak."],
];

// Add "What does it cost?" once the price is decided. Don't say "free" before then.
const QUESTIONS: [string, string][] = [
  ["What do I need?", "An iPhone with iOS 26 or later."],
  [
    "Can I use photos and videos I already have?",
    "Yes. Open them from your library. Heyday saves a new copy and leaves the original alone.",
  ],
  [
    "Can I change the look after taking a photo?",
    "Yes, until you close Heyday or take something else. The photo is saved to your library with its look right away. Change the look and save again to get another copy. Later on, open the saved photo from your library, but its look is part of it by then.",
  ],
  [
    "Can I change the look of a video?",
    "Yes. Videos are recorded without the look, so you can switch before saving. Save it before you close Heyday or record something else.",
  ],
  [
    "Does Heyday need an internet connection?",
    "Not to take or edit photos. If a photo is stored in iCloud, Apple downloads it when you open it.",
  ],
  [
    "Can I see my edits on a TV?",
    "Yes. Share your iPhone’s screen to a TV. With iOS 27, the TV shows only the picture.",
  ],
];

// Without JavaScript the switcher gives way to a still picture, and each pair becomes two labeled pictures.
const NO_JS = `
.hd-switcher, .hd-pair input, .hd-handle { display: none !important }
.hd-pair { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; cursor: auto; aspect-ratio: auto !important }
.hd-pair > div { position: relative; inset: auto; clip-path: none !important }
.hd-pair img { height: auto !important }
.hd-before .hd-label, .hd-after .hd-label { left: 8px; right: auto }
`;

/** Plain text before launch, never a dead link. At launch, replace the button with Apple's badge, unaltered. */
function Cta() {
  return LIVE ? (
    <a className="hd-btn" href={APP_STORE_URL}>
      Get Heyday
    </a>
  ) : (
    <p className="hd-soon">Coming soon to the App Store</p>
  );
}

function Phone({ sm, lg, alt }: { sm: StaticImageData; lg: StaticImageData; alt: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- already compressed; the optimizer would soften small text
    <img
      className="hd-phone"
      src={lg.src}
      srcSet={`${sm.src} ${sm.width}w, ${lg.src} ${lg.width}w`}
      sizes="(min-width: 1000px) 320px, 270px"
      width={lg.width}
      height={lg.height}
      loading="lazy"
      decoding="async"
      alt={alt}
    />
  );
}

export default function Heyday() {
  return (
    <>
      <noscript>
        <style>{NO_JS}</style>
      </noscript>
      <Header />

      <main>
        <section className="hd-hero">
          <div className="hd-wrap">
            <h1>Every era in your camera.</h1>
            <div className="hd-stage">
              <Switcher looks={HERO_LOOKS} />
              <noscript>
                {/* eslint-disable-next-line @next/next/no-img-element -- must work without JavaScript */}
                <img
                  src={prints.src}
                  srcSet={`${printsSm.src} 900w, ${prints.src} 1800w`}
                  sizes="(min-width: 1000px) 600px, 92vw"
                  width={1800}
                  height={1400}
                  alt="Five prints of the same café table, each with a different Heyday look."
                />
              </noscript>
            </div>
            <div className="hd-pitch">
              <p className="hd-lede">
                Heyday gives your photos and videos the look of another time. Pick one, see it live, and shoot.
              </p>
              <Cta />
              <p className="hd-soft">For iPhone with iOS 26 or later.</p>
            </div>
          </div>
        </section>

        <section aria-labelledby="live">
          <div className="hd-wrap hd-split">
            <div>
              <h2 id="live">What you see is what you shoot</h2>
              <p>
                The look is already there in the viewfinder, so there’s nothing to guess. Slide Strength from barely
                there to all the way.
              </p>
              <p>
                Already have the photo? Open it from your library and start there. Your original stays as it was.
              </p>
            </div>
            <Phone
              sm={cameraPhotoSm}
              lg={cameraPhoto}
              alt="The Heyday camera with the Grand Hotel look: a café table in dusty pinks and lilac."
            />
          </div>
        </section>

        <section aria-labelledby="looks">
          <div className="hd-wrap">
            <h2 id="looks">28 looks, a century of pictures</h2>
            <p>From a glass plate in 1907 to a party in 2009. Hide the ones you don’t use.</p>
            {LOOKS.map(([group, looks]) => (
              <div className="hd-group" key={group}>
                <h3>{group}</h3>
                <ul role="list" style={{ "--n": looks.length } as CSSProperties}>
                  {looks.map(({ name, line, image, stamped }) => (
                    <li key={name}>
                      {/* eslint-disable-next-line @next/next/no-img-element -- already sized and compressed */}
                      <img
                        className={stamped ? "is-stamped" : undefined}
                        src={image.src}
                        width={image.width}
                        height={image.height}
                        loading="lazy"
                        decoding="async"
                        alt=""
                      />
                      <strong>{name}</strong>
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="apart">
          <div className="hd-wrap hd-split hd-split-two">
            <div>
              <h2 id="apart">Not just a filter</h2>
              <p>
                Every look is built from parts. Love the color but not the light leak? Switch it off. Keep the grain,
                lose the date stamp.
              </p>
              <p>
                Then fine-tune exposure, contrast, warmth, grain and fade, and crop it for wherever it’s going. Hold
                the picture to see where you started.
              </p>
            </div>
            <div className="hd-phones">
              <Phone
                sm={editorEffectsSm}
                lg={editorEffects}
                alt="The Toy Camera look’s parts, each with a switch: blurry edges, color bleed, dark edges, light leak and grain."
              />
              <Phone
                sm={editorLooksSm}
                lg={editorLooks}
                alt="A photo in the editor with the Toy Camera look, and a row of other looks below it."
              />
            </div>
          </div>
        </section>

        <section aria-labelledby="video">
          <div className="hd-wrap hd-split hd-split-flip">
            <div>
              <h2 id="video">Home movies, too</h2>
              <p>
                Every look works on video, live while you record. Changed your mind? Pick another look before you save.
              </p>
            </div>
            <Phone
              sm={cameraVideoSm}
              lg={cameraVideo}
              alt="Heyday ready to record with the Home Video ’94 look: soft, striped and grainy like camcorder tape."
            />
          </div>
        </section>

        <section aria-labelledby="pairs">
          <div className="hd-wrap">
            <h2 id="pairs">Same day, different decade</h2>
            <div className="hd-pairs">
              {PAIRS.map(([look, beforeSm, before, afterSm, after, alt]) => (
                <Pair
                  key={look}
                  look={look}
                  before={{ sm: beforeSm.src, lg: before.src }}
                  after={{ sm: afterSm.src, lg: after.src }}
                  alt={alt}
                />
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="privacy">
          <div className="hd-wrap">
            <div className="hd-card">
              <h2 id="privacy">Your photos stay yours</h2>
              <div>
                <p>
                  Heyday does its work on your iPhone and doesn’t upload your photos or videos. No account. No ads. No
                  tracking.
                </p>
                <p>
                  <Link href="/heyday/privacy">Read the privacy policy</Link>
                </p>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="questions">
          <div className="hd-wrap hd-questions">
            <h2 id="questions">Questions</h2>
            <div>
              {QUESTIONS.map(([question, answer]) => (
                <details key={question}>
                  <summary>{question}</summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="hd-last" aria-labelledby="last">
          <div className="hd-wrap">
            <Lockup width={240} />
            <h2 id="last">Give today its heyday</h2>
            <Cta />
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
