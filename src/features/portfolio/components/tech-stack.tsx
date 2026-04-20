import Image from "next/image"

import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/base/ui/tooltip"

import { TECH_STACK } from "../data/tech-stack"
import type { TechStack as TechStackItem } from "../types/tech-stack"
import { Panel, PanelContent, PanelHeader, PanelTitle } from "./panel"

const SIMPLEICONS_BASE = "https://cdn.simpleicons.org"

function iconUrl(tech: TechStackItem, mode: "light" | "dark"): string {
  if (!tech.theme) return `${SIMPLEICONS_BASE}/${tech.key}`
  // Monochrome icons: pin them so they stay visible across themes.
  return `${SIMPLEICONS_BASE}/${tech.key}/${mode === "light" ? "000000" : "ffffff"}`
}

export function TechStack() {
  return (
    <Panel id="stack">
      <PanelHeader>
        <PanelTitle>Stack</PanelTitle>
      </PanelHeader>

      <PanelContent>
        <ul className="flex flex-wrap gap-4 select-none">
          {TECH_STACK.map((tech) => {
            return (
              <li key={tech.key} className="flex">
                <Tooltip>
                  <TooltipTrigger
                    render={
                      <a
                        href={tech.href}
                        target="_blank"
                        rel="noopener"
                        aria-label={tech.title}
                      >
                        {tech.theme ? (
                          <>
                            <Image
                              src={iconUrl(tech, "light")}
                              alt={`${tech.title} light icon`}
                              width={32}
                              height={32}
                              className="hidden [html.light_&]:block"
                              unoptimized
                            />
                            <Image
                              src={iconUrl(tech, "dark")}
                              alt={`${tech.title} dark icon`}
                              width={32}
                              height={32}
                              className="hidden [html.dark_&]:block"
                              unoptimized
                            />
                          </>
                        ) : (
                          <Image
                            src={iconUrl(tech, "light")}
                            alt={`${tech.title} icon`}
                            width={32}
                            height={32}
                            unoptimized
                          />
                        )}
                      </a>
                    }
                  />
                  <TooltipContent>
                    <p>{tech.title}</p>
                  </TooltipContent>
                </Tooltip>
              </li>
            )
          })}
        </ul>
      </PanelContent>
    </Panel>
  )
}
