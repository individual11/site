import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { NAME } from "@/lib/site";
import { APPS, type App } from "./_apps";
import { Shell } from "./_shell";

const HEADING = `Apps by ${NAME}`;
const DESCRIPTION =
  "Modern Chess Clock and Keepers for iPhone and iPad, Headwaiter and Shyshot for Mac. Four apps by David Vogeleer.";

export const metadata: Metadata = {
  title: `${HEADING} — individual11`,
  description: DESCRIPTION,
  alternates: { canonical: "/apps" },
  openGraph: {
    title: HEADING,
    description: DESCRIPTION,
    url: "/apps",
    siteName: "individual11",
    type: "website",
  },
  twitter: { card: "summary_large_image", title: HEADING, description: DESCRIPTION },
};

/** The app icon. Decorative: the app's name is always beside it. */
function Icon({ app }: { app: App }) {
  return (
    <span className={app.iconKind === "mac" ? "ap-ic ap-ic-mac" : "ap-ic"}>
      {/* eslint-disable-next-line @next/next/no-img-element -- small, and two of the four are SVGs the optimizer skips */}
      <img src={app.icon.src} width={104} height={104} alt="" />
    </span>
  );
}

function Room({ app, flip, first }: { app: App; flip: boolean; first: boolean }) {
  return (
    <section className={`ap-room ap-t-${app.slug}${flip ? " ap-flip" : ""}`} id={app.slug} data-room aria-labelledby={`${app.slug}-name`}>
      {app.slug === "headwaiter" && (
        <div className="ap-menubar" aria-hidden="true">
          <span className="ap-tie">⋈ 7</span>
          <span>Sat 9:41 AM</span>
        </div>
      )}
      <div className="ap-in">
        <div className="ap-txt">
          <h2 id={`${app.slug}-name`}>
            {app.name} <span>· {app.platform}</span>
          </h2>
          <p className="ap-line">{app.tagline}</p>
          <p className="ap-act">
            {app.page && (
              <Link className="ap-btn" href={`/${app.slug}`}>
                See {app.name}
              </Link>
            )}
            <span className={app.page ? "ap-state" : "ap-state ap-soon"}>{app.status}</span>
          </p>
        </div>
        <div className={app.slug === "shyshot" ? "ap-pic ap-crop" : "ap-pic"}>
          <Image
            src={app.shot}
            alt={app.alt}
            sizes={`(min-width: 800px) ${app.shotWidth}px, 90vw`}
            preload={first}
          />
        </div>
      </div>
    </section>
  );
}

export default function AppsPage() {
  return (
    <Shell
      heading={HEADING}
      items={APPS.map((app) => ({ slug: app.slug, name: app.name, device: app.device, icon: <Icon app={app} /> }))}
    >
      <main>
        {APPS.map((app, i) => (
          <Room app={app} flip={i % 2 === 1} first={i === 0} key={app.slug} />
        ))}
      </main>
      <footer className="ap-foot">
        <span>
          <Link href="/">individual11</Link> · <Link href="/work">Work</Link>
        </span>
        <span>iPhone, iPad and Mac are trademarks of Apple Inc.</span>
      </footer>
    </Shell>
  );
}
