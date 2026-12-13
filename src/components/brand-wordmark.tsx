// Wordmark for fernandes.bzh — bold geometric logotype with a leading
// AI-themed sparkle glyph rendered in a warm-to-cool gradient.
const WORDMARK_FONT =
  "ui-sans-serif, -apple-system, BlinkMacSystemFont, 'Segoe UI', Inter, sans-serif"
const SPARKLE_PATH =
  "M128 16 Q144 112 240 128 Q144 144 128 240 Q112 144 16 128 Q112 112 128 16 Z"

export function BrandWordmark(props: React.ComponentProps<"svg">) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 2048 256"
      {...props}
    >
      <defs>
        <linearGradient
          id="brand-wordmark-gradient"
          x1="0"
          y1="256"
          x2="256"
          y2="0"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#fb923c" />
          <stop offset="0.5" stopColor="#e879f9" />
          <stop offset="1" stopColor="#818cf8" />
        </linearGradient>
      </defs>
      <path d={SPARKLE_PATH} fill="url(#brand-wordmark-gradient)" />
      <text
        x="296"
        y="50%"
        dominantBaseline="central"
        fontFamily={WORDMARK_FONT}
        fontWeight={800}
        fontSize={200}
        letterSpacing={-8}
        fill="currentColor"
      >
        fernandes.bzh
      </text>
    </svg>
  )
}

export function getWordmarkSVG(color: string = "currentColor") {
  return `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 2048 256"><defs><linearGradient id="brand-wordmark-gradient" x1="0" y1="256" x2="256" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fb923c"/><stop offset="0.5" stop-color="#e879f9"/><stop offset="1" stop-color="#818cf8"/></linearGradient></defs><path d="${SPARKLE_PATH}" fill="url(#brand-wordmark-gradient)"/><text x="296" y="50%" dominant-baseline="central" font-family="${WORDMARK_FONT}" font-weight="800" font-size="200" letter-spacing="-8" fill="${color}">fernandes.bzh</text></svg>`
}
