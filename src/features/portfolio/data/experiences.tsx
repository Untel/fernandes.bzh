import { BriefcaseIcon, CodeXmlIcon, RocketIcon } from "lucide-react"

import type { Experience } from "../types/experiences"

export const EXPERIENCES: Experience[] = [
  {
    id: "tandem",
    companyName: "Tandem",
    companyLogo: "/companies/tandem.png",
    companyWebsite: "https://usetandem.ai",
    positions: [
      {
        id: "1",
        title: "Founding Engineer",
        employmentPeriod: { start: "08.2024" },
        employmentType: "Full-time",
        icon: <RocketIcon />,
        description: `- Building Tandem's web product end-to-end as founding engineer.
- Stack: TypeScript, React, Next.js, Node.js.`,
        skills: ["TypeScript", "React", "Next.js", "Node.js", "CI/CD"],
        isExpanded: true,
      },
    ],
    isCurrentEmployer: true,
  },
  {
    id: "qeels",
    companyName: "Qeels",
    companyLogo: "https://github.com/qeels.png?size=200",
    companyWebsite: "https://qeels.io",
    positions: [
      {
        id: "1",
        title: "Co-Founder & CTO",
        employmentPeriod: { start: "09.2022", end: "08.2024" },
        employmentType: "Full-time",
        icon: <RocketIcon />,
        description: `- Co-founded Qeels and led all engineering as CTO.
- Owned the full stack — product architecture, infra, hiring, and delivery.`,
        skills: ["TypeScript", "JavaScript", "Node.js", "React", "CI/CD"],
      },
    ],
  },
  {
    id: "fernandes-bzh",
    companyName: "fernandes.bzh",
    companyLogo: "/brand-mark-square.svg",
    companyWebsite: "https://fernandes.bzh",
    positions: [
      {
        id: "1",
        title: "Freelance Consultant",
        employmentPeriod: { start: "10.2019", end: "08.2024" },
        employmentType: "Self-employed",
        icon: <BriefcaseIcon />,
        description: `- Independent consulting on web and mobile products for startups and agencies.
- Roles spanned full-stack engineering, technical leadership, and DevOps.`,
        skills: ["TypeScript", "JavaScript", "Node.js", "React", "CI/CD"],
      },
    ],
  },
  {
    id: "ubu",
    companyName: "Ubu",
    companyLogo: "/companies/ubu.png",
    companyWebsite: "https://getubu.com",
    positions: [
      {
        id: "1",
        title: "Founding Engineer",
        employmentPeriod: { start: "12.2020", end: "08.2022" },
        icon: <RocketIcon />,
        description: `- First engineering hire; built the product from zero.
- Owned architecture, delivery pipelines, and core feature development.`,
        skills: ["TypeScript", "JavaScript", "Node.js", "React", "CI/CD"],
      },
    ],
  },
  {
    id: "openfly",
    companyName: "Openfly",
    companyLogo: "/companies/openfly.jpg",
    companyWebsite: "https://www.openfly.com",
    positions: [
      {
        id: "1",
        title: "Full-Stack Engineer",
        employmentPeriod: { start: "09.2016", end: "06.2019" },
        employmentType: "Full-time",
        icon: <CodeXmlIcon />,
        description: `- Full-stack engineering on the company's web platform.
- Shipped features across the JavaScript stack with CI/CD-driven delivery.`,
        skills: ["JavaScript", "Node.js", "CI/CD"],
      },
    ],
  },
]
