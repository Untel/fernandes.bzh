import { BrandMark } from "@/components/brand-mark"

import type { Project } from "../types/projects"

// Pinned set, mirrored from https://github.com/Untel.
export const PROJECTS: Project[] = [
  {
    id: "fernandes-bzh",
    title: "fernandes.bzh",
    period: {
      start: "04.2026",
    },
    link: "https://github.com/Untel/fernandes.bzh",
    skills: [
      "Open Source",
      "Next.js 16",
      "Tailwind CSS v4",
      "Base UI",
      "Motion",
      "Vercel",
    ],
    description: `This website — a fork of [chanhdai.com](https://github.com/ncdai/chanhdai.com), rebranded with my own pixel-art AF mark and content.`,
    icon: <BrandMark />,
  },
  {
    id: "polypong",
    title: "PolyPong",
    period: {
      start: "01.2022",
      end: "06.2022",
    },
    link: "https://github.com/Untel/polypong",
    skills: [
      "Open Source",
      "TypeScript",
      "NestJS",
      "Vue 3",
      "WebSocket",
      "Three.js",
      "Real-time",
    ],
    description:
      "Multiplayer 42-school Pong reimagined: real-time multiplayer with arbitrary polygon arenas, matchmaking, chat, and 3D rendering. Final project of the 42 cursus.",
    isExpanded: true,
  },
  {
    id: "sardwords",
    title: "SardWords",
    period: {
      start: "05.2019",
    },
    link: "https://github.com/Untel/sardwords",
    skills: ["JavaScript", "Vue", "Game", "Typing"],
    description:
      "Browser-based typing/word game. Live demo: [untel.github.io/sardwords](https://untel.github.io/sardwords/#/type).",
  },
  {
    id: "42pingwin_valentine",
    title: "42 Pingwin — Valentine",
    period: {
      start: "01.2021",
    },
    link: "https://github.com/Untel/42pingwin_valentine",
    skills: ["Vue", "JavaScript", "42 Community"],
    description:
      "Vue app built for the 42 Paris Valentine's Day event — playful matchmaking experience for the 42 community.",
  },
  {
    id: "cub3d",
    title: "Cub3D",
    period: {
      start: "11.2019",
    },
    link: "https://github.com/Untel/cub3d",
    skills: ["C", "miniLibX", "Raycasting", "42"],
    description:
      "42 cursus project — Wolfenstein-style raycasting engine written in pure C with miniLibX.",
  },
  {
    id: "libasm",
    title: "libasm",
    period: {
      start: "01.2020",
    },
    link: "https://github.com/Untel/libasm",
    skills: ["Assembly", "x86_64", "Systems", "42"],
    description:
      "42 cursus project — reimplementation of core libc functions (strlen, strcpy, strcmp, write, read, strdup) in x86_64 assembly.",
  },
  {
    id: "parallax_flatlandscape_moonwolf",
    title: "Moonwolf Parallax",
    period: {
      start: "10.2018",
    },
    link: "https://github.com/Untel/parallax_flatlandscape_moonwolf",
    skills: ["CSS", "HTML", "Creative Coding"],
    description:
      "Pure-CSS parallax landscape — flat moonlit scene with a wolf silhouette. Early creative-coding experiment.",
  },
]
