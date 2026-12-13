"use client"

import { useEffect, useId, useRef, useState } from "react"
import {
  motion,
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react"

import { metalClickSound } from "@/lib/soundcn/metal-click"
import { useSound } from "@/hooks/soundcn/use-sound"

/**
 * The AF pixel mark (same grid as `BrandMark`: 9 × 4 cells), laid flat and
 * extruded in isometric projection. Geometry is computed, not hand-drawn, so
 * the mark stays in sync with the 2D logo.
 */
const MARK_ROWS = [
  ".##...###", //
  "#..#.#...",
  "####.###.",
  "#..#.#...",
]

const CELL = 40
const DEPTH = 24
const PRESSED_DEPTH = 12
const COS = Math.cos(Math.PI / 6)
const SIN = Math.sin(Math.PI / 6)

const COLS = MARK_ROWS[0].length
const ROWS = MARK_ROWS.length

const filled = (u: number, v: number) => MARK_ROWS[v]?.[u] === "#"

const CELLS = MARK_ROWS.flatMap((row, v) =>
  [...row].flatMap((char, u) => (char === "#" ? [{ u, v }] : []))
).sort((a, b) => a.v - a.u - (b.v - b.u))

// Bounds of the drawing, used to place the origin and size the viewBox.
const MIN_Y = -COLS * SIN * CELL - DEPTH
const MAX_Y = ROWS * SIN * CELL
const WIDTH = (COLS + ROWS) * COS * CELL
const PAD = 1
const VIEW_W = Math.ceil(WIDTH + PAD * 2)
const VIEW_H = Math.ceil(MAX_Y - MIN_Y + PAD * 2)

function project(u: number, v: number, h: number) {
  return {
    x: PAD + (u + v) * COS * CELL,
    y: PAD - MIN_Y + (v - u) * SIN * CELL - h,
  }
}

const fmt = (n: number) => Math.round(n * 100) / 100

function poly(points: [number, number, number][]) {
  return (
    points
      .map(([u, v, h], i) => {
        const p = project(u, v, h)
        return `${i === 0 ? "M" : "L"}${fmt(p.x)} ${fmt(p.y)}`
      })
      .join("") + "Z"
  )
}

function line(a: [number, number, number], b: [number, number, number]) {
  const p = project(...a)
  const q = project(...b)
  return `M${fmt(p.x)} ${fmt(p.y)}L${fmt(q.x)} ${fmt(q.y)}`
}

type CellShape = {
  key: string
  faces: string
  sideEdges: string
  top: string
  topEdges: string
}

function buildCells(h: number): CellShape[] {
  return CELLS.map(({ u, v }) => {
    const hasLeft = !filled(u - 1, v)
    const hasFront = !filled(u, v + 1)

    const faces: string[] = []
    const edges: string[] = []
    const topEdges: string[] = []

    if (hasLeft) {
      faces.push(
        poly([
          [u, v, 0],
          [u, v + 1, 0],
          [u, v + 1, h],
          [u, v, h],
        ])
      )
      edges.push(line([u, v, 0], [u, v + 1, 0]))
      const continuesUp = filled(u, v - 1) && !filled(u - 1, v - 1)
      if (!continuesUp) edges.push(line([u, v, 0], [u, v, h]))
    }

    if (hasFront) {
      faces.push(
        poly([
          [u, v + 1, 0],
          [u + 1, v + 1, 0],
          [u + 1, v + 1, h],
          [u, v + 1, h],
        ])
      )
      edges.push(line([u, v + 1, 0], [u + 1, v + 1, 0]))
      const continuesLeft = filled(u - 1, v) && !filled(u - 1, v + 1)
      if (!continuesLeft) edges.push(line([u, v + 1, 0], [u, v + 1, h]))
      const continuesRight = filled(u + 1, v) && !filled(u + 1, v + 1)
      if (!continuesRight)
        edges.push(line([u + 1, v + 1, 0], [u + 1, v + 1, h]))
    }

    // Top outline: only where the neighbouring cell is empty.
    if (!filled(u, v - 1)) topEdges.push(line([u, v, h], [u + 1, v, h]))
    if (!filled(u + 1, v)) topEdges.push(line([u + 1, v, h], [u + 1, v + 1, h]))
    if (!filled(u, v + 1)) topEdges.push(line([u, v + 1, h], [u + 1, v + 1, h]))
    if (!filled(u - 1, v)) topEdges.push(line([u, v, h], [u, v + 1, h]))

    return {
      key: `${u}-${v}`,
      faces: faces.join(""),
      top: poly([
        [u, v, h],
        [u + 1, v, h],
        [u + 1, v + 1, h],
        [u, v + 1, h],
      ]),
      sideEdges: edges.join(""),
      topEdges: topEdges.join(""),
    }
  })
}

// Construction lines through key vertices, like an isometric drafting grid.
const GUIDE_LENGTH = 40
const GUIDES = [
  line([COLS, -GUIDE_LENGTH, DEPTH], [COLS, GUIDE_LENGTH, DEPTH]),
  line([-GUIDE_LENGTH, ROWS, 0], [GUIDE_LENGTH, ROWS, 0]),
  line([0, -GUIDE_LENGTH, 0], [0, GUIDE_LENGTH, 0]),
]

// 30° annotation at the mark's top corner, where the wedge to the horizontal
// is empty.
const ISOMETRIC_ANGLE = Math.PI / 6
const ANGLE_RADIUS = 64
const ANGLE_VERTEX = project(COLS, 0, DEPTH)
const ANGLE_START = { x: ANGLE_VERTEX.x + ANGLE_RADIUS, y: ANGLE_VERTEX.y }
const ANGLE_END = {
  x: ANGLE_VERTEX.x + ANGLE_RADIUS * Math.cos(ISOMETRIC_ANGLE),
  y: ANGLE_VERTEX.y + ANGLE_RADIUS * Math.sin(ISOMETRIC_ANGLE),
}
const ANGLE_LABEL = {
  x: ANGLE_VERTEX.x + (ANGLE_RADIUS + 16) * Math.cos(ISOMETRIC_ANGLE / 2),
  y: ANGLE_VERTEX.y + (ANGLE_RADIUS + 16) * Math.sin(ISOMETRIC_ANGLE / 2),
}
const ANGLE_ARROW = "M0 0 8-3v6Z"

export function BrandMarkIsometric() {
  const id = useId()
  const ids = {
    facePattern: `af-face-pattern-${id}`,
    radialGradient: `af-radial-gradient-${id}`,
  }

  const ref = useRef<SVGSVGElement>(null)
  const [play] = useSound(metalClickSound)

  const shouldReduceMotion = useReducedMotion()
  const isInView = useInView(ref, { margin: "80px" })

  const depth = useSpring(DEPTH, { mass: 0.5, damping: 18, stiffness: 200 })
  const [currentDepth, setCurrentDepth] = useState(DEPTH)
  useMotionValueEvent(depth, "change", setCurrentDepth)

  const mouseX = useMotionValue(0.5)
  const mouseY = useMotionValue(0.5)

  const cx = useSpring(useTransform(mouseX, [0, 1], [0, VIEW_W]), {
    stiffness: 300,
    damping: 30,
    mass: 0.1,
  })
  const cy = useSpring(useTransform(mouseY, [0, 1], [0, VIEW_H]), {
    stiffness: 300,
    damping: 30,
    mass: 0.1,
  })

  useEffect(() => {
    if (shouldReduceMotion || !isInView) return
    if (window.matchMedia("(hover: none)").matches) return

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX / window.innerWidth)
      mouseY.set(e.clientY / window.innerHeight)
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [shouldReduceMotion, isInView, mouseX, mouseY])

  const cells = buildCells(currentDepth)
  const tops = cells.map((cell) => cell.top).join("")
  const topEdges = cells.map((cell) => cell.topEdges).join("")

  return (
    <motion.svg
      ref={ref}
      className="h-auto w-full touch-manipulation overflow-visible [--pattern:color-mix(in_oklab,var(--foreground)_12%,var(--background))] [--stroke:color-mix(in_oklab,var(--foreground)_16%,var(--background))]"
      viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
      onTapStart={() => depth.set(PRESSED_DEPTH)}
      onTap={() => {
        depth.set(DEPTH)
        play()
      }}
      onTapCancel={() => depth.set(DEPTH)}
    >
      <defs>
        <pattern
          id={ids.facePattern}
          x="0"
          y="0"
          width="10"
          height="10"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M-1 1l2 -2M0 10l10 -10M9 11l2 -2"
            stroke="var(--pattern)"
            strokeWidth="1"
          />
        </pattern>

        <motion.radialGradient
          id={ids.radialGradient}
          cx={cx}
          cy={cy}
          r="180"
          gradientUnits="userSpaceOnUse"
        >
          <stop
            className="dark:[stop-color:#fff]"
            stopColor="var(--color-zinc-700)"
          />
          <stop
            className="dark:[stop-color:var(--color-zinc-600)]"
            offset="1"
            stopColor="var(--color-zinc-400)"
            stopOpacity="0"
          />
        </motion.radialGradient>
      </defs>

      <g className="stroke-line" strokeWidth="1" strokeDasharray="4 2">
        {GUIDES.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>

      {cells.map((cell) => (
        <g key={cell.key}>
          <path className="fill-background" d={cell.faces} />
          <path
            d={cell.sideEdges}
            stroke="var(--stroke)"
            strokeLinecap="square"
          />
          <path
            d={cell.sideEdges}
            stroke={`url(#${ids.radialGradient})`}
            strokeLinecap="square"
          />
        </g>
      ))}

      <path className="fill-background" d={tops} />
      <path fill={`url(#${ids.facePattern})`} d={tops} />
      <path d={topEdges} stroke="var(--stroke)" strokeLinecap="square" />
      <path
        d={topEdges}
        stroke={`url(#${ids.radialGradient})`}
        strokeLinecap="square"
      />

      <g
        className="pointer-events-none text-dimension max-sm:hidden"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinejoin="round"
      >
        <path
          d={`M${ANGLE_VERTEX.x} ${ANGLE_VERTEX.y}H${ANGLE_START.x + 12}`}
        />
        <path
          d={`M${ANGLE_START.x} ${ANGLE_START.y}A${ANGLE_RADIUS} ${ANGLE_RADIUS} 0 0 1 ${ANGLE_END.x} ${ANGLE_END.y}`}
        />
        <path
          className="fill-background"
          d={ANGLE_ARROW}
          transform={`translate(${ANGLE_START.x} ${ANGLE_START.y}) rotate(90)`}
        />
        <path
          className="fill-background"
          d={ANGLE_ARROW}
          transform={`translate(${ANGLE_END.x} ${ANGLE_END.y}) rotate(-60)`}
        />
        <text
          className="fill-dimension-foreground font-mono select-none"
          x={ANGLE_LABEL.x}
          y={ANGLE_LABEL.y}
          stroke="none"
          fontSize="12"
          textAnchor="middle"
          dominantBaseline="central"
        >
          30°
        </text>
      </g>
    </motion.svg>
  )
}
