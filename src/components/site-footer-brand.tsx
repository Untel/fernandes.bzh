"use client"

import { useCallback, useState } from "react"
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react"

import {
  Dimension,
  DimensionExtensionLine,
  DimensionLine,
} from "@/components/dimension"

const VIEWBOX_WIDTH = 1698

export function SiteFooterInteractiveLogotype() {
  const shouldReduceMotion = useReducedMotion()

  const gradientX1Raw = useMotionValue(0.5)
  const gradientX1 = useSpring(
    useTransform(gradientX1Raw, [0, 1], [0, VIEWBOX_WIDTH]),
    {
      stiffness: 150,
      damping: 25,
    }
  )

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion) return

    const containerRect = event.currentTarget.getBoundingClientRect()
    gradientX1Raw.set(
      (event.clientX - containerRect.left) / containerRect.width
    )
  }

  const handleMouseLeave = () => {
    if (shouldReduceMotion) return
    gradientX1Raw.set(0.5)
  }

  return (
    <>
      <div className="screen-line-top screen-line-bottom after:z-1 after:bg-foreground/15">
        <div
          className="overflow-hidden"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          <div className="flex w-full translate-y-[37.5%] items-center justify-center">
            <svg
              className="container size-full"
              viewBox="0 0 1698 258"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <use href="#logotype-glyphs" fill="url(#logotype-hatch)" />
              {/* Clears the hatch under the translucent outline, below the
                  gradient so it still paints solid on hover. */}
              <use href="#logotype-outline" className="stroke-background" />
              <use href="#logotype-glyphs" fill="url(#logotype-gradient)" />
              <use href="#logotype-outline" className="stroke-foreground/10" />
              <defs>
                <path
                  id="logotype-glyphs"
                  d="M1 65h32v32h-32ZM33 33h32v32h-32ZM33 65h32v32h-32ZM33 97h32v32h-32ZM33 129h32v32h-32ZM33 161h32v32h-32ZM33 193h32v32h-32ZM33 225h32v32h-32ZM65 1h32v32h-32ZM65 65h32v32h-32ZM97 1h32v32h-32ZM97 65h32v32h-32ZM129 1h32v32h-32ZM193 97h32v32h-32ZM193 129h32v32h-32ZM193 161h32v32h-32ZM193 193h32v32h-32ZM225 65h32v32h-32ZM225 129h32v32h-32ZM225 225h32v32h-32ZM257 65h32v32h-32ZM257 129h32v32h-32ZM257 225h32v32h-32ZM289 65h32v32h-32ZM289 129h32v32h-32ZM289 225h32v32h-32ZM321 97h32v32h-32ZM321 129h32v32h-32ZM321 225h32v32h-32ZM385 65h32v32h-32ZM385 97h32v32h-32ZM385 129h32v32h-32ZM385 161h32v32h-32ZM385 193h32v32h-32ZM385 225h32v32h-32ZM417 65h32v32h-32ZM449 65h32v32h-32ZM481 65h32v32h-32ZM513 97h32v32h-32ZM577 65h32v32h-32ZM577 97h32v32h-32ZM577 129h32v32h-32ZM577 161h32v32h-32ZM577 193h32v32h-32ZM577 225h32v32h-32ZM609 65h32v32h-32ZM641 65h32v32h-32ZM673 65h32v32h-32ZM705 97h32v32h-32ZM705 129h32v32h-32ZM705 161h32v32h-32ZM705 193h32v32h-32ZM705 225h32v32h-32ZM769 97h32v32h-32ZM769 129h32v32h-32ZM769 161h32v32h-32ZM769 193h32v32h-32ZM801 65h32v32h-32ZM801 225h32v32h-32ZM833 65h32v32h-32ZM833 225h32v32h-32ZM865 65h32v32h-32ZM865 193h32v32h-32ZM897 65h32v32h-32ZM897 97h32v32h-32ZM897 129h32v32h-32ZM897 161h32v32h-32ZM897 193h32v32h-32ZM897 225h32v32h-32ZM961 65h32v32h-32ZM961 97h32v32h-32ZM961 129h32v32h-32ZM961 161h32v32h-32ZM961 193h32v32h-32ZM961 225h32v32h-32ZM993 65h32v32h-32ZM1025 65h32v32h-32ZM1057 65h32v32h-32ZM1089 97h32v32h-32ZM1089 129h32v32h-32ZM1089 161h32v32h-32ZM1089 193h32v32h-32ZM1089 225h32v32h-32ZM1153 97h32v32h-32ZM1153 129h32v32h-32ZM1153 161h32v32h-32ZM1153 193h32v32h-32ZM1185 65h32v32h-32ZM1185 225h32v32h-32ZM1217 65h32v32h-32ZM1217 225h32v32h-32ZM1249 65h32v32h-32ZM1249 193h32v32h-32ZM1281 1h32v32h-32ZM1281 33h32v32h-32ZM1281 65h32v32h-32ZM1281 97h32v32h-32ZM1281 129h32v32h-32ZM1281 161h32v32h-32ZM1281 193h32v32h-32ZM1281 225h32v32h-32ZM1345 97h32v32h-32ZM1345 129h32v32h-32ZM1345 161h32v32h-32ZM1345 193h32v32h-32ZM1377 65h32v32h-32ZM1377 129h32v32h-32ZM1377 225h32v32h-32ZM1409 65h32v32h-32ZM1409 129h32v32h-32ZM1409 225h32v32h-32ZM1441 65h32v32h-32ZM1441 129h32v32h-32ZM1441 225h32v32h-32ZM1473 97h32v32h-32ZM1473 129h32v32h-32ZM1473 225h32v32h-32ZM1537 97h32v32h-32ZM1537 225h32v32h-32ZM1569 65h32v32h-32ZM1569 129h32v32h-32ZM1569 225h32v32h-32ZM1601 65h32v32h-32ZM1601 129h32v32h-32ZM1601 225h32v32h-32ZM1633 65h32v32h-32ZM1633 129h32v32h-32ZM1633 225h32v32h-32ZM1665 65h32v32h-32ZM1665 161h32v32h-32ZM1665 193h32v32h-32Z"
                />

                <path
                  id="logotype-outline"
                  d="M65 1H161M1281 1H1313M33 33H161M193 225H353M769 225H897M1153 225H1281M1345 225H1505M1537 225H1697M33 257H65M225 257H353M385 257H417M577 257H609M705 257H737M801 257H865M897 257H929M961 257H993M1089 257H1121M1185 257H1249M1281 257H1313M1377 257H1505M1537 257H1665M1 65H33M65 65H129M225 65H321M385 65H513M577 65H705M801 65H929M961 65H1089M1185 65H1281M1377 65H1473M1569 65H1697M1 97H33M65 97H129M193 97H353M417 97H545M609 97H737M769 97H897M993 97H1121M1153 97H1281M1345 97H1505M1537 97H1697M865 193H897M1249 193H1281M225 161H353M1377 161H1505M1569 161H1697M225 129H321M513 129H545M1377 129H1473M1537 129H1665M385 65V257M417 97V257M161 1V33M897 97V193M897 225V257M929 65V257M1665 129V257M1249 193V257M1281 1V65M1281 97V193M1281 225V257M1313 1V257M1089 65V257M1121 97V257M865 193V257M961 65V257M1345 97V225M1505 97V161M1505 225V257M193 97V225M577 65V257M609 97V257M705 65V257M737 97V257M993 97V257M1377 65V129M1377 161V257M769 97V225M801 65V257M1569 65V161M225 65V129M225 161V257M1153 97V225M1185 65V257M1 65V97M33 33V65M33 97V257M65 1V65M65 97V257M513 65V129M1697 65V97M1697 161V225M545 97V129M1473 65V129M1537 97V129M1537 225V257M321 65V129M353 97V161M353 225V257M129 65V97"
                  strokeWidth="2"
                />

                {/* Offset to the 32-unit glyph grid so the hatch meets every
                    corner the same way. */}
                <pattern
                  id="logotype-hatch"
                  x="1"
                  y="1"
                  width="8"
                  height="8"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    className="stroke-line"
                    d="M-1 1l2-2M0 8l8-8M7 9l2-2"
                    strokeWidth="1"
                  />
                </pattern>

                <motion.linearGradient
                  id="logotype-gradient"
                  x1={gradientX1}
                  y1="1"
                  x2="849"
                  y2="257"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop
                    offset="0.625"
                    stopColor="var(--foreground)"
                    stopOpacity="0"
                  />
                  <stop offset="1" stopColor="var(--foreground)" />
                </motion.linearGradient>
              </defs>
            </svg>
          </div>
        </div>

        <div
          className="pointer-events-none absolute bottom-0 left-1/2 hidden h-px w-[50%] max-w-full -translate-x-1/2 dark:block"
          style={{
            background:
              "linear-gradient(90deg, rgba(0, 0, 0, 0) 0%, rgba(255, 255, 255, 0) 0%, rgba(228, 228, 231, 0.3) 50%, rgba(0, 0, 0, 0) 100%)",
          }}
          aria-hidden
        />
      </div>

      <LogotypeWidthDimension />
    </>
  )
}

function LogotypeWidthDimension() {
  const [width, setWidth] = useState(VIEWBOX_WIDTH)

  const measureRef = useCallback((node: HTMLDivElement | null) => {
    if (!node) return

    const observer = new ResizeObserver(([entry]) => {
      setWidth(Math.round(entry.borderBoxSize[0].inlineSize))
    })
    observer.observe(node)

    return () => observer.disconnect()
  }, [])

  return (
    <Dimension ref={measureRef} className="relative container mx-auto h-8">
      <DimensionExtensionLine className="top-1 bottom-0 left-0" />
      <DimensionExtensionLine className="top-1 right-0 bottom-0" />

      <DimensionLine className="absolute inset-x-0 bottom-0">
        {width}
      </DimensionLine>
    </Dimension>
  )
}
