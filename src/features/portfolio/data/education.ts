import type { Education } from "@/features/portfolio/types/education"

export const EDUCATION: Education[] = [
  {
    id: "school-42",
    school: "42 Paris",
    fieldOfStudy: "Computer Science Cursus — Level 18.5",
    period: {
      start: "2019",
    },
    description: `- Self-directed C/C++ and systems-programming cursus at [42 Paris](https://42.fr).
- Project highlights: minishell, philosophers, ft_containers, webserv, inception (Docker/k8s), cub3d, polypong (final project).
- No-instructor peer-learning model; sharpened low-level fundamentals (memory, processes, networking).`,
    skills: ["C", "C++", "Docker", "Kubernetes", "Networking"],
    isExpanded: true,
  },
  {
    id: "school-ipssi",
    school: "IPSSI",
    degree: "Master’s degree",
    fieldOfStudy: "IT & Information Systems Expert",
    period: {
      start: "2018",
      end: "2019",
    },
  },
  {
    id: "school-cesi",
    school: "CESI",
    degree: "Bachelor’s degree",
    fieldOfStudy: "Software Engineering",
    period: {
      start: "2016",
      end: "2018",
    },
  },
]
