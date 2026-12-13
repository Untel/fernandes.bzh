import type { User } from "@/features/portfolio/types/user"

export const USER: User = {
  firstName: "Adrien",
  lastName: "Fernandes",
  displayName: "Adrien Fernandes",
  username: "untel",
  gender: "male",
  pronouns: "he/him",
  bio: "Agentic engineer crafting polished web products with TypeScript and AI tooling.",
  taglines: [
    "Agentic engineer crafting polished web products.",
    "Software Engineer at Vocca.",
    "Full-stack, TypeScript all the way down.",
    "42 Paris alumnus.",
  ],
  address: "Paris, France",
  phoneNumberB64: "KzMzNjMyNzA0Nzgy", // E.164 format, base64 encoded
  emailB64: "YWRyaWVuQGZlcm5hbmRlcy5iemg=", // base64 encoded
  website: "https://fernandes.bzh",
  jobTitle: "Software Engineer",
  jobs: [
    {
      title: "Software Engineer",
      company: "Vocca",
      website: "https://vocca.com",
      experienceId: "vocca",
    },
  ],
  about: `- Breton-born, Paris-based JS/TS engineer. I like products that ship and code that won't make me wince in six months.
- Engineer at [Vocca](https://vocca.com), building the AI platform clinics and hospitals use to talk with their patients — voice, WhatsApp, RCS and SMS.
- Before that: founding engineer at [Tandem](https://usetandem.ai), co-founder & CTO of [Qeels](https://qeels.io) (Station F), and years of freelance work.
- Studied at [42 Paris](https://42.fr) — mostly C, processes, and sockets. Still helps when a Node bug turns out to live a layer below.
- Side experiments and half-finished ideas live at [github.com/Untel](https://github.com/Untel).
`,
  avatar: "/photo.png",
  avatarOutline: "/photo.png",
  avatarMonochrome: "/photo.png",
  ogImage:
    "/og/simple?title=Adrien%20Fernandes&description=Agentic%20engineer%20crafting%20polished%20web%20products%20with%20TypeScript%20and%20AI%20tooling.",
  ogVideo: "",
  namePronunciationUrl: "",
  timeZone: "Europe/Paris",
  keywords: [
    "adrien fernandes",
    "untel",
    "adriuntel",
    "fernandes.bzh",
    "agentic engineer paris",
    "software engineer paris",
    "react developer",
    "next.js developer",
    "react native developer",
    "42 alumni",
    "vocca",
  ],
  dateCreated: "2026-04-20", // YYYY-MM-DD
}
