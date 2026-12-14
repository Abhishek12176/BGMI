import {
  FaDiscord,
  FaFacebook,
  FaInstagram,
  FaRedditAlien,
  FaYoutube,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

export const NAV_ITEMS = [
  { label: "TRAILER", href: "#trailer" },
  { label: "Events", href: "#about" },
  { label: "Modes", href: "#nexus" },
  { label: "Story", href: "#story" },
  { label: "Squad", href: "#contact" },
] as const;

export const LINKS = {
  sourceCode: "https://github.com/Abhishek12176/BGMI",
} as const;

export const SOCIAL_LINKS = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/battlegroundsmobilein_official?knvt=MWI4dWQ1OTl2NjAzZA==",
    icon: FaInstagram,
  },
  {
    label: "YouTube",
    href: "https://youtube.com/@battlegroundsmobile_in?si=3LDv9GpEvaxmICLX",
    icon: FaYoutube,
  },
  {
    label: "X (Twitter)",
    href: "https://x.com/BattleGroundsmi",
    icon: FaXTwitter,
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/share/1ALQjLZWoi/",
    icon: FaFacebook,
  },
  {
    label: "Discord",
    href: "https://discord.com/invite/battlegroundsmobilein",
    icon: FaDiscord,
  },
  {
    label: "Reddit",
    href: "https://www.reddit.com/r/BGMI/",
    icon: FaRedditAlien,
  },
] as const;

export const VIDEO_LINKS = {
  feature1: "/videos/feature-1.mp4",
  feature2: "/videos/Feature -2.mp4",
  feature3: "/videos/Feature -3.mp4",
  feature4: "/videos/Feature -1.mp4",
  feature5: "/videos/Hero-4.mp4",
  hero1: "/videos/Hero-1.mp4",
  hero2: "/videos/Hero-2.mp4",
  hero3: "/videos/Trailer-1.mp4",
  hero4: "/videos/Hero-4.mp4",
  trailer1: "/videos/Trailer-1.mp4",
  trailer2: "/videos/Trailer-2.webm",
};
