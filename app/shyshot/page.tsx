import type { Metadata } from "next";
import Image, { getImageProps, type StaticImageData } from "next/image";
import Link from "next/link";
import heroBefore from "@/assets/shyshot/hero-before.webp";
import heroAfter from "@/assets/shyshot/hero-after.webp";
import heroBeforePhone from "@/assets/shyshot/hero-before-phone.webp";
import heroAfterPhone from "@/assets/shyshot/hero-after-phone.webp";
import pickerFound from "@/assets/shyshot/picker-found.webp";
import pickerSelecting from "@/assets/shyshot/picker-selecting.webp";
import passBefore from "@/assets/shyshot/pass-before.webp";
import passBlur from "@/assets/shyshot/pass-blur.webp";
import passPixelate from "@/assets/shyshot/pass-pixelate.webp";
import passBlackout from "@/assets/shyshot/pass-blackout.webp";
import { APP_NAME, APP_STORE_URL, Cta, CtaNote, Footer, Icon, LAUNCHED, PAGE_URL, PRICE } from "./_shared";
import { CompareRange, OwnList, Review } from "./_demos";

const TITLE = "Shyshot: Mac screenshots that hide private info";
const DESCRIPTION =
  "Shyshot finds names, emails, card numbers and faces in your Mac screenshots, and covers them before the picture is saved. All on your Mac.";
const SHARE_TITLE = "Screenshots that hide your private info";
const SHARE_DESCRIPTION = "A Mac screenshot app that covers the private parts before saving.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/shyshot" },
  openGraph: {
    title: SHARE_TITLE,
    description: SHARE_DESCRIPTION,
    url: "/shyshot",
    siteName: APP_NAME,
    type: "website",
  },
  twitter: { card: "summary_large_image", title: SHARE_TITLE, description: SHARE_DESCRIPTION },
};

/** Phones get a crop of the customer panel: the whole window is unreadable at 360px. */
const PHONE = "(max-width: 600px)";

function HeroPicture({
  wide,
  phone,
  alt,
  className,
}: {
  wide: StaticImageData;
  phone: StaticImageData;
  alt: string;
  className?: string;
}) {
  const {
    props: { srcSet: phoneSet },
  } = getImageProps({ src: phone, alt, sizes: "100vw" });
  const { props } = getImageProps({
    src: wide,
    alt,
    sizes: "(min-width: 1100px) 1016px, 100vw",
    fetchPriority: "high",
  });
  return (
    <picture className={className}>
      <source media={PHONE} srcSet={phoneSet} width={phone.width} height={phone.height} />
      {/* eslint-disable-next-line jsx-a11y/alt-text */}
      <img {...props} />
    </picture>
  );
}

const TILE_SIZES = "(min-width: 1100px) 340px, (min-width: 861px) 31vw, 100vw";
const PASS_SIZES = "(min-width: 1100px) 520px, (min-width: 861px) 46vw, 100vw";

const STEPS = [
  {
    img: pickerFound,
    alt: "A frozen Mac screen with dashed purple outlines around the private details Shyshot found.",
    title: "Click the menu bar icon.",
    body: (
      <>
        Or press <kbd>⌥</kbd> <kbd>⇧</kbd> <kbd>4</kbd> (Option-Shift-4). The screen freezes, and dashed outlines show
        what Shyshot found.
      </>
    ),
  },
  {
    img: pickerSelecting,
    alt: "Part of the screen selected, with a purple frame. The private details in it are already blurred.",
    title: "Drag over what you want.",
    body: (
      <>
        You see it covered before you let go. Press <kbd>Space</kbd> to pick a window instead, or <kbd>Return</kbd> for
        the whole screen.
      </>
    ),
  },
  {
    img: heroAfter,
    alt: "The saved picture: the help desk window with the customer's details blurred.",
    title: "Let go.",
    body: "The covered picture is saved to your Downloads folder, or any folder you choose.",
  },
];

const PASSES = [
  { img: passBefore, label: "Original", alt: "A visitor pass with a QR code, name, email and phone number." },
  { img: passBlur, label: "Blur", alt: "The same pass with those details blurred." },
  { img: passPixelate, label: "Pixelate", alt: "The same pass with those details pixelated." },
  { img: passBlackout, label: "Black out", alt: "The same pass with those details blacked out." },
];

const QUESTIONS: [string, string][] = [
  [
    "Will it catch everything?",
    "No. It's good at things with a clear shape, like emails and card numbers, and less sure about names. Faces and unusual layouts can slip through too. Look before you share, and hold Shift to review anything sensitive.",
  ],
  [
    "Does anything leave my Mac?",
    "Shyshot doesn't send your screenshots anywhere. The pictures you save are ordinary files, so if your folder syncs with iCloud or another service, they'll sync like any other file.",
  ],
  ["Can it use a picture I already have?", "Not today. It only covers screenshots it takes itself."],
  [
    "What happens when the trial ends?",
    "New screenshots stop until you unlock Shyshot. The ones you've saved are yours. You start the trial yourself in the app, and it never turns into a charge.",
  ],
  ["Is it a subscription?", "No. You pay once, through the Mac App Store. It doesn't cover Family Sharing."],
  [
    "Does it keep the uncovered version?",
    "Not unless you ask. There's a \"Keep originals\" setting, off to start with, that keeps uncovered copies on your Mac so you can edit them later.",
  ],
  [
    "The first screenshot was slow. Why?",
    "After you install or update it, macOS prepares its text reader once, which can take up to a minute. After that, checking usually takes a second or two, and a little longer on a very large display.",
  ],
  [
    "Which Macs does it work on?",
    "Any Mac with macOS 15 or later, Apple silicon or Intel. There's no iPhone, iPad or Windows version.",
  ],
];

/** Each kind of find: a switch (plain CSS, see #shy-lab in the stylesheet) and a small example it covers. */
function Tile({
  id,
  title,
  list,
  on = true,
  children,
}: {
  id: string;
  title: string;
  list: string;
  on?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="tile">
      <label className="sw">
        <h3>{title}</h3>
        <small>{list}</small>
        <input type="checkbox" id={`k-${id}`} defaultChecked={on} />
      </label>
      {children}
    </div>
  );
}

/** One keyword per headline, framed by the app's crop marks. */
const Mark = ({ children }: { children: React.ReactNode }) => <span className="mark">{children}</span>;

const X = ({ k, children }: { k: string; children: React.ReactNode }) => (
  <span className="x" data-k={k}>
    {children}
  </span>
);

// Structured data is added at launch only: it needs a real price and a live listing, and no ratings until there are real ones.
const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: APP_NAME,
  operatingSystem: "macOS 15 or later",
  applicationCategory: "UtilitiesApplication",
  description: DESCRIPTION,
  url: PAGE_URL,
  installUrl: APP_STORE_URL,
  offers: { "@type": "Offer", price: PRICE, priceCurrency: "USD" },
};

export default function Shyshot() {
  return (
    <>
      <a className="skip" href="#content">
        Skip to content
      </a>
      {/* Without JavaScript the divider can't move, so the two pictures stack, each under its own label. */}
      <noscript>
        <style>{`.shy .ba .after{position:static;clip-path:none;margin-top:12px}.shy .ba .div,.shy .ba input{display:none}.shy .w{pointer-events:none}.shy .review .tools,.shy .own .f,.shy .own .note{display:none}`}</style>
      </noscript>
      {LAUNCHED && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />}

      <div className="band">
        <div className="wrap">
          <header>
            <Icon id="top" />
            <b>{APP_NAME}</b>
            <span className="soon">{LAUNCHED ? <a href={APP_STORE_URL}>Get {APP_NAME}</a> : "Coming soon"}</span>
          </header>
          <h1>Screenshots that hide your private info.</h1>
          <p className="sub">
            Shyshot is a Mac screenshot app. It finds names, emails, phone numbers, card numbers, faces and more, and
            covers them before the picture is saved.
          </p>
          <Cta />
          <CtaNote />
        </div>
      </div>

      <div className="wrap">
        <main id="content">
          <figure className="shot proof">
            <span className="c" />
            <span className="pill tl">Your screen</span>
            <span className="pill br">What Shyshot saves</span>
            <div className="ba">
              <HeroPicture
                wide={heroBefore}
                phone={heroBeforePhone}
                alt="A help desk window showing a customer's name, email, phone number, card number and address."
              />
              <HeroPicture
                className="after"
                wide={heroAfter}
                phone={heroAfterPhone}
                alt="The same window saved by Shyshot, with those details blurred."
              />
              <i className="div" />
              <CompareRange />
            </div>
          </figure>

          <section id="finds" className="first">
            <span className="kicker">What it finds</span>
            <h2>
              It <Mark>knows</Mark> what to look for.
            </h2>
            <p className="lede">
              Shyshot reads the picture on your Mac and covers what looks private. Turn off anything you&apos;d rather
              leave alone.
            </p>
            <div className="bento" id="shy-lab">
              <Tile id="people" title="People" list="faces, names">
                <div className="demo row">
                  <i className="face" />
                  <i className="face" />
                  <span>
                    Assigned to <X k="people">Jane Doe</X>
                  </span>
                </div>
              </Tile>
              <Tile id="contact" title="Contact details" list="email addresses, phone numbers, street addresses">
                <div className="demo">
                  Write to <X k="contact">jane.doe@example.com</X>
                  <br />
                  or call <X k="contact">(212) 555-0142</X>
                </div>
              </Tile>
              <Tile id="money" title="Money and dates" list="card numbers, dates">
                <div className="demo">
                  Card on file <X k="money">4111 1111 1111 1111</X>
                  <br />
                  Customer since <X k="money">March 3, 2021</X>
                </div>
              </Tile>
              <Tile id="tech" title="Technical things" list="API keys and secrets, IP addresses, UUIDs">
                <div className="demo term">
                  api_key: <X k="tech">key_example_7Hq2LmW9</X>
                  <br />
                  Last sign-in from <X k="tech">203.0.113.42</X>
                </div>
              </Tile>
              <Tile id="codes" title="Codes" list="QR codes and barcodes">
                <div className="demo row passrow">
                  <i className="qr" />
                  <span>
                    Visitor pass
                    <br />
                    Meeting room B, second floor
                  </span>
                </div>
              </Tile>
              <Tile id="links" title="Web links" list="off to start with; turn it on if you need it" on={false}>
                <div className="demo">
                  Tracking page <X k="links">example.com/orders/88213</X>
                </div>
              </Tile>
              <div className="tile wide">
                <label className="sw">
                  <h3>Your own list</h3>
                  <small>
                    plain text like your name, a client or a project, or a regex pattern for things like ticket numbers
                  </small>
                  <input type="checkbox" id="k-own" defaultChecked />
                </label>
                <OwnList />
              </div>
            </div>
            <p className="note">
              Example data. Switched off, a find keeps its dashed outline and stays readable. Names are experimental:
              Shyshot catches many and misses some.
            </p>
          </section>

          <section id="how">
            <span className="kicker">How it works</span>
            <h2>
              <Mark>One drag</Mark> and it&apos;s done.
            </h2>
            <p className="lede">Your usual Mac screenshot shortcuts still work.</p>
            <ol className="steps">
              {STEPS.map((step) => (
                <li key={step.title}>
                  <figure className="shot">
                    <span className="c" />
                    <Image src={step.img} alt={step.alt} sizes={TILE_SIZES} />
                  </figure>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </li>
              ))}
            </ol>
          </section>

          <section id="review">
            <span className="kicker">You have the last word</span>
            <div className="two">
              <div>
                <h2>
                  Check it <Mark>before</Mark> it&apos;s saved.
                </h2>
                <p className="lede tight">
                  No detector catches everything. When it matters, hold <kbd>⇧</kbd> (Shift) as you let go and the
                  picture opens for review.
                </p>
                <ul className="ticks">
                  <li>Click any text to cover it</li>
                  <li>Draw a box over anything else</li>
                  <li>Uncover what&apos;s fine to show</li>
                  <li>Hold Option to peek at the original</li>
                </ul>
                <p>And if Shyshot can&apos;t check a picture, it tells you. It won&apos;t quietly save it uncovered.</p>
              </div>
              <figure className="shot">
                <span className="c" />
                <span className="pill tl">Click a word</span>
                <Review />
              </figure>
            </div>
          </section>

          <section id="good">
            <span className="kicker">Covered for good</span>
            <h2>
              Blur that <Mark>can&apos;t</Mark> be un-blurred.
            </h2>
            <p className="lede">
              A normal blur or mosaic is made from your words, and sometimes it can be worked backward. Shyshot&apos;s
              isn&apos;t. It paints over the area and draws a made-up pattern on top, so what was underneath isn&apos;t
              in the saved picture.
            </p>
            <div className="passes">
              {PASSES.map((pass) => (
                <figure className="shot" key={pass.label}>
                  <span className="c" />
                  <figcaption className="pill">{pass.label}</figcaption>
                  <Image src={pass.img} alt={pass.alt} sizes={PASS_SIZES} />
                </figure>
              ))}
            </div>
          </section>

          <section id="privacy">
            <span className="kicker">Privacy</span>
            <h2>
              Your screen stays <Mark>your</Mark> business.
            </h2>
            <ul className="priv">
              <li>
                <b>Checked on your Mac.</b>
                <span>Finding text and faces happens right there. Shyshot doesn&apos;t upload your screenshots.</span>
              </li>
              <li>
                <b>No account, no tracking.</b>
                <span>Nothing to sign up for, no analytics and no ads in the app.</span>
              </li>
              <li>
                <b>No network access.</b>
                <span>
                  Shyshot runs in Apple&apos;s app sandbox without permission to use the network. macOS handles the
                  purchase with the App Store for it.
                </span>
              </li>
              <li>
                <b>No leftovers.</b>
                <span>Location, device and app details are left out of every saved picture.</span>
              </li>
            </ul>
            <div className="why">
              <h3>Why does it ask for Screen Recording?</h3>
              <p>
                macOS uses that one permission for anything that takes a picture of the screen, so every screenshot app
                has to ask. Shyshot only looks when you start a screenshot. It doesn&apos;t record video or sound, and
                you can turn the permission off at any time in System Settings.
              </p>
              <Link href="/shyshot/privacy">Read the privacy policy</Link>
            </div>
          </section>

          <section id="price" aria-labelledby="shy-pay">
            <div className="price">
              <div>
                <h2 id="shy-pay">
                  Pay <Mark>once</Mark>.
                </h2>
                <div className="n">${PRICE}</div>
                <p>one time, after a free 14-day trial</p>
              </div>
              <div>
                <ul>
                  <li>Everything works during the trial</li>
                  <li>Not a subscription, and you&apos;re never charged automatically</li>
                  <li>Use it on your Macs signed in to the same Apple Account</li>
                </ul>
                <Cta steps={false} />
                <p className="fine">
                  {LAUNCHED ? "US price." : "Planned US price."} It may be different in other countries.
                </p>
              </div>
            </div>
          </section>

          <section id="questions">
            <h2>Questions</h2>
            <div className="faq">
              {QUESTIONS.map(([q, a], i) => (
                <details key={q} open={i === 0}>
                  <summary>{q}</summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </section>

          <section className="last">
            <Icon id="last" title="Shyshot app icon" />
            <h2>
              Share the screenshot. <Mark>Keep</Mark> the details.
            </h2>
            <Cta />
            <CtaNote />
          </section>
        </main>
      </div>

      <Footer />

      <nav className="keybar" aria-label="Sections">
        <a href="#how">
          <kbd aria-hidden="true">1</kbd>How it works
        </a>
        <a href="#privacy">
          <kbd aria-hidden="true">2</kbd>Privacy
        </a>
        <a href="#price">
          <kbd aria-hidden="true">3</kbd>Price
        </a>
        <a href="#questions">
          <kbd aria-hidden="true">4</kbd>Questions
        </a>
      </nav>
    </>
  );
}
