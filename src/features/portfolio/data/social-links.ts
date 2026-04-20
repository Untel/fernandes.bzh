import type { SocialLink } from "../types/social-links"

// TODO: drop self-hosted icons under /public/link-icons or keep using
// chanhdai's CDN until you build your own. The remote URLs work as-is.
export const SOCIAL_LINKS: SocialLink[] = [
  {
    icon: "https://assets.chanhdai.com/images/link-icons/github.webp?v=2",
    title: "GitHub",
    subtitle: "Untel",
    href: "https://github.com/Untel",
  },
  {
    icon: "https://assets.chanhdai.com/images/link-icons/linkedin.webp?v=2",
    title: "LinkedIn",
    subtitle: "adrienfernandes",
    href: "https://www.linkedin.com/in/adrienfernandes/",
  },
  {
    icon: "https://assets.chanhdai.com/images/link-icons/x.webp?v=2",
    title: "X",
    subtitle: "@adriuntel",
    href: "https://x.com/adriuntel",
  },
]
