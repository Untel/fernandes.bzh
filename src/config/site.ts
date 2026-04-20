import { USER } from "@/features/portfolio/data/user"
import type { NavItem } from "@/types/nav"

export const SITE_INFO = {
  name: USER.displayName,
  url: process.env.APP_URL || "https://fernandes.bzh",
  ogImage: USER.ogImage,
  description: USER.bio,
  keywords: USER.keywords,
}

export const META_THEME_COLORS = {
  light: "#ffffff",
  dark: "#09090b",
}

// TODO: re-enable Components / Blocks / Blog entries once you have
// real content to publish under those sections.
export const MAIN_NAV: NavItem[] = []

export const MOBILE_NAV: NavItem[] = [
  {
    title: "Home",
    href: "/",
  },
  ...MAIN_NAV,
]

export const X_HANDLE = "@adriuntel"
export const GITHUB_USERNAME = "Untel"
export const SOURCE_CODE_GITHUB_REPO = "Untel/fernandes.bzh"
export const SOURCE_CODE_GITHUB_URL = "https://github.com/Untel/fernandes.bzh"

// TODO: set up GitHub Sponsors (or remove SPONSORSHIP_URL usages).
export const SPONSORSHIP_URL = "https://github.com/sponsors/Untel"

export const UTM_PARAMS = {
  utm_source: "fernandes.bzh",
}
