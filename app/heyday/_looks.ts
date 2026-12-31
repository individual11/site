import type { StaticImageData } from "next/image";
import lGrandHotel from "@/assets/heyday/looks/grand-hotel-450.webp";
import lScoutCamp from "@/assets/heyday/looks/scout-camp-450.webp";
import lDesertMotel from "@/assets/heyday/looks/desert-motel-450.webp";
import lHarborHouse from "@/assets/heyday/looks/harbor-house-450.webp";
import lGlassPlate1907 from "@/assets/heyday/looks/glass-plate-1907-450.webp";
import lOldReel from "@/assets/heyday/looks/old-reel-450.webp";
import lSlide51 from "@/assets/heyday/looks/slide-51-450.webp";
import lAlbum72 from "@/assets/heyday/looks/album-72-450.webp";
import lChristmas74 from "@/assets/heyday/looks/christmas-74-450.webp";
import lSnowedIn from "@/assets/heyday/looks/snowed-in-450.webp";
import l35mm from "@/assets/heyday/looks/35mm-450.webp";
import lPortrait400 from "@/assets/heyday/looks/portrait-400-450.webp";
import lPressBw from "@/assets/heyday/looks/press-bw-450.webp";
import lToyCamera from "@/assets/heyday/looks/toy-camera-450.webp";
import lCrossProcess from "@/assets/heyday/looks/cross-process-450.webp";
import lInstant84 from "@/assets/heyday/looks/instant-84-450.webp";
import lNeon85 from "@/assets/heyday/looks/neon-85-450.webp";
import lHomeVideo94 from "@/assets/heyday/looks/home-video-94-450.webp";
import lDigicam03 from "@/assets/heyday/looks/digicam-03-450.webp";
import lNightOut09 from "@/assets/heyday/looks/night-out-09-450.webp";
import lCandlelight from "@/assets/heyday/looks/candlelight-450.webp";
import lMidnight800 from "@/assets/heyday/looks/midnight-800-450.webp";
import lStarburst from "@/assets/heyday/looks/starburst-450.webp";
import lAnaglyph from "@/assets/heyday/looks/anaglyph-450.webp";
import lChromaticAberration from "@/assets/heyday/looks/chromatic-aberration-450.webp";
import lDuotone from "@/assets/heyday/looks/duotone-450.webp";
import lBokeh from "@/assets/heyday/looks/bokeh-450.webp";
import lRushHour from "@/assets/heyday/looks/rush-hour-450.webp";
import lOriginal from "@/assets/heyday/looks/original-450.webp";
import lOriginalLg from "@/assets/heyday/looks/original-900.webp";
import lGrandHotelLg from "@/assets/heyday/looks/grand-hotel-900.webp";
import lAlbum72Lg from "@/assets/heyday/looks/album-72-900.webp";
import lPressBwLg from "@/assets/heyday/looks/press-bw-900.webp";
import lToyCameraLg from "@/assets/heyday/looks/toy-camera-900.webp";
import lNeon85Lg from "@/assets/heyday/looks/neon-85-900.webp";
import lHomeVideo94Lg from "@/assets/heyday/looks/home-video-94-900.webp";
import lDuotoneLg from "@/assets/heyday/looks/duotone-900.webp";

// Every picture was rendered by the app from the same photo at the same size, so they line up exactly.
// Don't retouch them. Look names are the app's own: no film, camera or movie names.

export type Look = { name: string; line: string; image: StaticImageData; stamped?: boolean };

/** The 28 looks, grouped as in the app. `stamped` looks carry a date in the bottom corner that a crop must keep. */
export const LOOKS: [string, Look[]][] = [
  [
    "Places",
    [
      { name: "Grand Hotel", line: "Dusty pinks and lilac", image: lGrandHotel },
      { name: "Scout Camp", line: "Mustard, cream and faded teal", image: lScoutCamp },
      { name: "Desert Motel", line: "Turquoise sky over bleached sand", image: lDesertMotel },
      { name: "Harbor House", line: "Pumpkin, slate teal and cream", image: lHarborHouse },
    ],
  ],
  [
    "The family archive",
    [
      { name: "Glass Plate 1907", line: "The first practical color photographs", image: lGlassPlate1907 },
      { name: "Old Reel", line: "Brown, dusty film on a bedroom wall", image: lOldReel },
      { name: "Slide ’51", line: "Cherry reds, minty walls, creamy whites", image: lSlide51 },
      { name: "Album ’72", line: "Fifty years in a sticky photo album", image: lAlbum72 },
      { name: "Christmas ’74", line: "An amber living room, tree lights glowing", image: lChristmas74 },
      { name: "Snowed In", line: "Lamplight inside, snow light at the window", image: lSnowedIn },
    ],
  ],
  [
    "Film and darkroom",
    [
      { name: "35mm", line: "Golden light, rich reds, a little green in the shadows", image: l35mm },
      { name: "Portrait 400", line: "Pastel, airy, creamy skin", image: lPortrait400 },
      { name: "Press B&W", line: "Dark skies, bright faces, gritty grain", image: lPressBw },
      { name: "Toy Camera", line: "Plastic lens, taped-up back", image: lToyCamera },
      { name: "Cross Process", line: "Slide film in the wrong chemicals", image: lCrossProcess },
    ],
  ],
  [
    "You had to be there",
    [
      { name: "Instant ’84", line: "Straight off the fridge door", image: lInstant84 },
      { name: "Neon ’85", line: "Magenta and cyan over blue-black night", image: lNeon85 },
      { name: "Home Video ’94", line: "Camcorder tape, date stamp and all", image: lHomeVideo94, stamped: true },
      { name: "Digicam ’03", line: "Pocket camera, flash on, midnight", image: lDigicam03, stamped: true },
      { name: "Night Out ’09", line: "Party flash and amber walls", image: lNightOut09 },
    ],
  ],
  [
    "After dark",
    [
      { name: "Candlelight", line: "Flames over evergreen and dark wood", image: lCandlelight },
      { name: "Midnight 800", line: "Teal shadows, red halos", image: lMidnight800 },
      { name: "Starburst", line: "Night lights through eyes that need glasses", image: lStarburst },
    ],
  ],
  [
    "Tricks of the light",
    [
      { name: "Anaglyph 3D", line: "For red and cyan glasses, or for having lost them", image: lAnaglyph },
      { name: "Chromatic Aberration", line: "Colors that don’t quite line up", image: lChromaticAberration },
      { name: "Duotone", line: "Red and blue, like a gig poster", image: lDuotone },
      { name: "Bokeh", line: "Sharp subject, soft lights in circles, hexagons, hearts or stars", image: lBokeh },
      { name: "Rush Hour", line: "You stand still, the city doesn’t", image: lRushHour },
    ],
  ],
];

/** The looks offered in the hero, in order. */
export const HERO_LOOKS = [
  { slug: "original", name: "Original", sm: lOriginal.src, lg: lOriginalLg.src },
  { slug: "grand-hotel", name: "Grand Hotel", sm: lGrandHotel.src, lg: lGrandHotelLg.src },
  { slug: "album-72", name: "Album ’72", sm: lAlbum72.src, lg: lAlbum72Lg.src },
  { slug: "press-bw", name: "Press B&W", sm: lPressBw.src, lg: lPressBwLg.src },
  { slug: "toy-camera", name: "Toy Camera", sm: lToyCamera.src, lg: lToyCameraLg.src },
  { slug: "neon-85", name: "Neon ’85", sm: lNeon85.src, lg: lNeon85Lg.src },
  { slug: "home-video-94", name: "Home Video ’94", sm: lHomeVideo94.src, lg: lHomeVideo94Lg.src },
  { slug: "duotone", name: "Duotone", sm: lDuotone.src, lg: lDuotoneLg.src },
];
