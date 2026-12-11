import type { StaticImageData } from "next/image";
import compare from "@/assets/keepers/iphone-compare-framed-1600.webp";
import compareSm from "@/assets/keepers/iphone-compare-framed-800.webp";
import allPhotos from "@/assets/keepers/iphone-all-photos-framed-1600.webp";
import allPhotosSm from "@/assets/keepers/iphone-all-photos-framed-800.webp";
import flick from "@/assets/keepers/iphone-flick-framed-1600.webp";
import flickSm from "@/assets/keepers/iphone-flick-framed-800.webp";
import finish from "@/assets/keepers/iphone-finish-framed-1600.webp";
import finishSm from "@/assets/keepers/iphone-finish-framed-800.webp";
import zoom from "@/assets/keepers/iphone-zoom-framed-1600.webp";
import zoomSm from "@/assets/keepers/iphone-zoom-framed-800.webp";
import similar from "@/assets/keepers/iphone-similar-shots-framed-1600.webp";
import similarSm from "@/assets/keepers/iphone-similar-shots-framed-800.webp";
import bestShot from "@/assets/keepers/iphone-best-shot-framed-1600.webp";
import bestShotSm from "@/assets/keepers/iphone-best-shot-framed-800.webp";
import ipad from "@/assets/keepers/ipad-compare-framed-1600.webp";
import ipadSm from "@/assets/keepers/ipad-compare-framed-800.webp";
import Clip from "./_clip";

type Entry = { lg: StaticImageData; sm: StaticImageData; alt: string };

// Alt text as supplied with the screenshots. Don't change what's on screen: no badges, edits or crops.
//
// Every shot sits inside a device: Apple's own bezel artwork (iPhone 17 Pro and iPad Pro 13-inch, both silver,
// landscape), whose screens match the screenshots pixel for pixel. Apple's rules for these: don't crop, tilt
// or animate the device, add shadows or reflections, or put text over it.
const SHOTS = {
  compare: {
    lg: compare,
    sm: compareSm,
    alt: "Keepers on iPhone, comparing two photos of a running golden retriever side by side. One is blurry and one is sharp.",
  },
  allPhotos: {
    lg: allPhotos,
    sm: allPhotosSm,
    alt: "A grid of photos on iPhone, with four nearly identical café photos selected.",
  },
  flick: {
    lg: flick,
    sm: flickSm,
    alt: "A photo being flicked off the edge of the screen, tinted red with a trash badge.",
  },
  finish: {
    lg: finish,
    sm: finishSm,
    alt: "The last step before deleting. It says “Keep 1, delete 3,” with the photos sorted into two groups.",
  },
  zoom: {
    lg: zoom,
    sm: zoomSm,
    alt: "Two photos of a dog zoomed in to its face, side by side. Only one is sharp.",
  },
  similar: {
    lg: similar,
    sm: similarSm,
    alt: "Similar Shots on iPhone, showing sets of nearly identical photos with the date and number in each.",
  },
  bestShot: {
    lg: bestShot,
    sm: bestShotSm,
    alt: "Two photos of friends on iPhone, side by side. The sharper one has a badge that says “Best faces.”",
  },
  ipad: {
    lg: ipad,
    sm: ipadSm,
    alt: "Keepers on iPad, comparing a blurry and a sharp photo of a running dog.",
  },
} satisfies Record<string, Entry>;

export type ShotName = keyof typeof SHOTS;

/**
 * Screen recordings that replace a still once they exist. The stills are framed and the clip player is not
 * yet: before turning one on, the player has to show the recording inside the same still bezel. Put the file in public/keepers/ and set its
 * path here, for example "/keepers/flick.mp4". Record in landscape with the sample photos and the
 * status bar hidden, muted, 5 to 8 seconds, ending where it begins so the loop is clean.
 */
const CLIPS: Partial<Record<ShotName, string>> = {
  // flick: "/keepers/flick.mp4",
  // zoom: "/keepers/zoom.mp4",
};

/**
 * A screenshot in its device. Served as-is at two widths: the files are already compressed WebP,
 * and the image optimizer would soften the small text in them.
 */
export function Shot({ name, sizes, eager = false }: { name: ShotName; sizes: string; eager?: boolean }) {
  const { lg, sm, alt } = SHOTS[name];
  const clip = CLIPS[name];
  if (clip) {
    return <Clip src={clip} poster={lg.src} width={lg.width} height={lg.height} alt={alt} />;
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element -- see above
    <img
      className="kp-device"
      src={lg.src}
      srcSet={`${sm.src} ${sm.width}w, ${lg.src} ${lg.width}w`}
      sizes={sizes}
      width={lg.width}
      height={lg.height}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      decoding="async"
      alt={alt}
    />
  );
}
