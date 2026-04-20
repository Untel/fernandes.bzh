import { GraduationCapIcon } from "lucide-react"

import type { Experience } from "../types/experiences"

// Education uses the same `Experience` shape as work history: each school is
// one entry with one or more "positions" (degrees/programs).
export const EDUCATION: Experience[] = [
  {
    id: "school-42",
    companyName: "42 Paris",
    companyLogo: "/companies/42.png",
    companyWebsite: "https://42.fr",
    positions: [
      {
        id: "1",
        title: "Computer Science Cursus — Niveau 18.5",
        employmentPeriod: { start: "2019" },
        icon: <GraduationCapIcon />,
        description: `- Self-directed C/C++ and systems-programming cursus at 42, Paris.
- Project highlights: minishell, philosophers, ft_containers, webserv, inception (Docker/k8s), cub3d, polypong (final project).
- No-instructor peer-learning model; sharpened low-level fundamentals (memory, processes, networking).`,
        skills: ["C", "Docker"],
      },
    ],
  },
  {
    id: "school-ipssi",
    companyName: "IPSSI",
    companyLogo: "/companies/ipssi.png",
    companyWebsite: "https://www.ipssi.fr",
    positions: [
      {
        id: "1",
        title: "Master's — IT & Information Systems Expert",
        employmentPeriod: { start: "2018", end: "2019" },
        icon: <GraduationCapIcon />,
      },
    ],
  },
  {
    id: "school-cesi",
    companyName: "CESI",
    companyLogo: "/companies/cesi.png",
    companyWebsite: "https://www.cesi.fr",
    positions: [
      {
        id: "1",
        title: "Bachelor's — Software Engineering",
        employmentPeriod: { start: "2016", end: "2018" },
        icon: <GraduationCapIcon />,
      },
    ],
  },
]
