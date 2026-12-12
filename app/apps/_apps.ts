import type { StaticImageData } from "next/image";
import chessIcon from "@/assets/chess-clock/icon.png";
import chessShot from "@/assets/chess-clock/game.jpg";
import headwaiterIcon from "@/assets/headwaiter/icon.png";
import headwaiterShot from "@/assets/apps/headwaiter-popover.webp";
import keepersIcon from "@/assets/apps/keepers-icon.svg";
import keepersShot from "@/assets/apps/keepers-compare.webp";
import shyshotIcon from "@/assets/apps/shyshot-icon.svg";
import shyshotShot from "@/assets/apps/shyshot-after.webp";

export type App = {
  /** The room's id, its theme class (`ap-t-<slug>`) and, once `page` is true, its address. */
  slug: string;
  name: string;
  /** Short label under the icon in the lineup. */
  device: "iPhone" | "Mac";
  platform: string;
  tagline: string;
  status: string;
  /**
   * Whether the app's own page is live on the site. While false the room has no link, so
   * nobody lands on a 404. Flip it in the change that ships the app's page.
   */
  page: boolean;
  icon: StaticImageData;
  /** Mac icon art carries its own shape and margin; iPhone art is a full square that gets masked. */
  iconKind: "ios" | "mac";
  shot: StaticImageData;
  alt: string;
  /** Rendered width of the picture on wide screens, for the image `sizes` hint. */
  shotWidth: number;
};

/** Display order: the two iPhone apps, then the two Mac apps. */
export const APPS: App[] = [
  {
    slug: "chess-clock",
    name: "Modern Chess Clock",
    device: "iPhone",
    platform: "iPhone and iPad",
    tagline: "A clean, modern chess clock for two players.",
    status: "On the App Store",
    page: true,
    icon: chessIcon,
    iconKind: "ios",
    shot: chessShot,
    alt: "A game in progress: 9:30 on the dark half of the screen, 8:16 on the light half.",
    shotWidth: 280,
  },
  {
    slug: "keepers",
    name: "Keepers",
    device: "iPhone",
    platform: "iPhone and iPad",
    tagline: "Keep the best shot. Let the rest go.",
    status: "Coming soon",
    page: false,
    icon: keepersIcon,
    iconKind: "ios",
    shot: keepersShot,
    alt: "Two nearly identical photos of a dog side by side, one blurry and one sharp.",
    shotWidth: 640,
  },
  {
    slug: "headwaiter",
    name: "Headwaiter",
    device: "Mac",
    platform: "Mac",
    tagline: "Keep track of the servers running on your Mac.",
    status: "Free, in beta",
    page: true,
    icon: headwaiterIcon,
    iconKind: "mac",
    shot: headwaiterShot,
    alt: "The Headwaiter popover, listing running dev servers grouped by project.",
    shotWidth: 360,
  },
  {
    slug: "shyshot",
    name: "Shyshot",
    device: "Mac",
    platform: "Mac",
    tagline: "Screenshots that hide your private info.",
    status: "Coming soon",
    page: false,
    icon: shyshotIcon,
    iconKind: "mac",
    shot: shyshotShot,
    alt: "A help desk window with the customer's name, email, phone and card number blurred.",
    shotWidth: 640,
  },
];
