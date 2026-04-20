import type { Metadata } from "next"
import type { ProfilePage as PageSchema, WithContext } from "schema-dts"

import { getAllDocs, getDocsByCategory } from "@/features/doc/data/documents"
import { About } from "@/features/portfolio/components/about"
import { Awards } from "@/features/portfolio/components/awards"
import { Blog } from "@/features/portfolio/components/blog"
import { Bookmarks } from "@/features/portfolio/components/bookmarks"
import { Certifications } from "@/features/portfolio/components/certifications"
import { Components } from "@/features/portfolio/components/components"
import { Education } from "@/features/portfolio/components/education"
import { Experiences } from "@/features/portfolio/components/experiences"
import { GitHubContributions } from "@/features/portfolio/components/github-contributions"
import { Overview } from "@/features/portfolio/components/overview"
import { ProfileCover } from "@/features/portfolio/components/profile-cover"
import { ProfileHeader } from "@/features/portfolio/components/profile-header"
import { Projects } from "@/features/portfolio/components/projects"
import { SocialLinks } from "@/features/portfolio/components/social-links"
import { Sponsors } from "@/features/portfolio/components/sponsors"
import { TechStack } from "@/features/portfolio/components/tech-stack"
import { Testimonials } from "@/features/portfolio/components/testimonials"
import { AWARDS } from "@/features/portfolio/data/awards"
import { BOOKMARKS } from "@/features/portfolio/data/bookmarks"
import { CERTIFICATIONS } from "@/features/portfolio/data/certifications"
import { EDUCATION } from "@/features/portfolio/data/education"
import {
  TESTIMONIALS_1,
  TESTIMONIALS_2,
} from "@/features/portfolio/data/testimonials"
import { USER } from "@/features/portfolio/data/user"
import { SPONSORS } from "@/features/sponsor/data"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
}

type SectionDivider = "full" | "thin"

type Section = {
  key: string
  node: React.ReactNode
  divider: SectionDivider
  show: boolean
}

export default function Page() {
  const hasTestimonials = TESTIMONIALS_1.length > 0 || TESTIMONIALS_2.length > 0
  const hasComponents = getDocsByCategory("components").length > 0
  const hasBlog = getAllDocs().length > 0

  const sections: Section[] = [
    { key: "overview", node: <Overview />, divider: "full", show: true },
    { key: "social", node: <SocialLinks />, divider: "full", show: true },
    { key: "about", node: <About />, divider: "thin", show: true },
    {
      key: "testimonials",
      node: <Testimonials />,
      divider: "thin",
      show: hasTestimonials,
    },
    {
      key: "github",
      node: <GitHubContributions />,
      divider: "full",
      show: true,
    },
    {
      key: "sponsors",
      node: <Sponsors />,
      divider: "full",
      show: SPONSORS.length > 0,
    },
    { key: "stack", node: <TechStack />, divider: "full", show: true },
    {
      key: "components",
      node: <Components />,
      divider: "full",
      show: hasComponents,
    },
    { key: "blog", node: <Blog />, divider: "full", show: hasBlog },
    { key: "experiences", node: <Experiences />, divider: "full", show: true },
    {
      key: "education",
      node: <Education />,
      divider: "full",
      show: EDUCATION.length > 0,
    },
    { key: "projects", node: <Projects />, divider: "full", show: true },
    {
      key: "awards",
      node: <Awards />,
      divider: "full",
      show: AWARDS.length > 0,
    },
    {
      key: "certifications",
      node: <Certifications />,
      divider: "full",
      show: CERTIFICATIONS.length > 0,
    },
    {
      key: "bookmarks",
      node: <Bookmarks />,
      divider: "full",
      show: BOOKMARKS.length > 0,
    },
  ]

  const visibleSections = sections.filter((s) => s.show)

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(getPageJsonLd()).replace(/</g, "\\u003c"),
        }}
      />

      <div className="mx-auto md:max-w-3xl *:[[id]]:scroll-mt-22">
        <ProfileCover />
        <ProfileHeader />
        <Separator />

        {visibleSections.map((section, index) => {
          const next = visibleSections[index + 1]
          const trailingDivider = next?.divider ?? "full"
          return (
            <div key={section.key} className="contents">
              {section.node}
              {trailingDivider === "thin" ? <ThinDivider /> : <Separator />}
            </div>
          )
        })}
      </div>
    </>
  )
}

function getPageJsonLd(): WithContext<PageSchema> {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    dateCreated: new Date(USER.dateCreated).toISOString(),
    dateModified: new Date().toISOString(),
    mainEntity: {
      "@type": "Person",
      name: USER.displayName,
      identifier: USER.username,
      image: USER.avatar,
    },
  }
}

function Separator({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative flex h-8 w-full border-x border-line",
        "before:absolute before:-left-[100vw] before:-z-1 before:h-8 before:w-[200vw]",
        "before:bg-[repeating-linear-gradient(315deg,var(--pattern-foreground)_0,var(--pattern-foreground)_1px,transparent_0,transparent_50%)] before:bg-size-[10px_10px] before:[--pattern-foreground:var(--color-line)]/56",
        className
      )}
    />
  )
}

function ThinDivider() {
  return <div className="flex h-2 w-full border-x border-line" />
}
