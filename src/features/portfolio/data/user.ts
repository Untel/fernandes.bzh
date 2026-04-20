import type { User } from "@/features/portfolio/types/user"

export const USER: User = {
  firstName: "Adrien",
  lastName: "Fernandes",
  displayName: "Adrien Fernandes",
  username: "untel",
  gender: "male",
  pronouns: "he/him",
  bio: "Agentic engineer crafting polished web products with TypeScript and AI tooling.",
  flipSentences: [
    "Agentic Engineer",
    "Full-Stack Developer",
    "React & Node Specialist",
    "42 Alumnus",
  ],
  address: "Paris, France",
  // +33632704782, base64 encoded
  phoneNumber: "KzMzNjMyNzA0Nzgy",
  // adrien@fernandes.bzh, base64 encoded
  email: "YWRyaWVuQGZlcm5hbmRlcy5iemg=",
  website: "https://fernandes.bzh",
  jobTitle: "Agentic Engineer",
  jobs: [
    {
      title: "Agentic Engineer",
      company: "Tandem",
      website: "https://usetandem.ai",
      experienceId: "tandem",
    },
  ],
  about: `
- Breton-born, Paris-based JS/TS engineer. I like products that ship and code that won't make me wince in six months.
- Founding engineer at [Tandem](https://usetandem.ai), building the web product. Before that, co-founded [Qeels](https://qeels.com) and ran engineering for two years.
- Studied at [42 Paris](https://42.fr) — mostly C, processes, and sockets. Still helps when a Node bug turns out to live a layer below.
- Stack I reach for: TypeScript, React, Next.js, React Native/Expo, Node, Bun, NestJS, Postgres, Docker.
- Side experiments and half-finished ideas live at [github.com/Untel](https://github.com/Untel).
`,
  avatar: "/photo.png",
  // TODO: generate a custom OG image and host it (see scripts/capture.mts)
  ogImage: "",
  // TODO: optional — record a name pronunciation audio clip and host it
  namePronunciationUrl: "",
  timeZone: "Europe/Paris",
  keywords: [
    "adrien fernandes",
    "untel",
    "adriuntel",
    "fernandes.bzh",
    "agentic engineer paris",
    "react developer",
    "next.js developer",
    "react native developer",
    "42 alumni",
    "tandem",
  ],
  dateCreated: "2026-04-20",
}
