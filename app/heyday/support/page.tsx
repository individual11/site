import type { Metadata } from "next";
import { CONTACT_EMAIL, Footer, Header } from "../_shared";

const TITLE = "Heyday Support";

export const metadata: Metadata = {
  title: TITLE,
  description: "Help with Heyday for iPhone.",
  alternates: { canonical: "/heyday/support" },
  openGraph: { title: TITLE, url: "/heyday/support", siteName: "Heyday", type: "website" },
  twitter: { card: "summary", title: TITLE },
};

const HELP: [string, string][] = [
  ["The camera is black or won’t open.", "Open Settings, then Apps, then Heyday, and turn on Camera."],
  ["My videos have no sound.", "In the same place, turn on Microphone."],
  ["Heyday can’t save.", "In the same place, let Heyday add to your photos."],
  ["A look I want is missing.", "It may be hidden. In Heyday, tap the gear, then Looks, and turn it back on."],
  [
    "The TV shows my whole screen, not only the picture.",
    "That needs iOS 27, and works while you’re editing a photo or video.",
  ],
  [
    "Where did my video go?",
    "Videos are saved when you tap Save. A video you haven’t saved is gone once you close Heyday or take something else.",
  ],
];

export default function HeydaySupport() {
  return (
    <>
      <Header />
      <main className="hd-prose">
        <h1>Heyday Support</h1>
        <p>
          Stuck, or found a bug? Email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. It helps to say which
          iPhone and iOS version you have, and what you were doing.
        </p>
        {HELP.map(([problem, fix]) => (
          <div key={problem}>
            <h2>{problem}</h2>
            <p>{fix}</p>
          </div>
        ))}
      </main>
      <Footer />
    </>
  );
}
