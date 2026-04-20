// Brand mark for fernandes.bzh — pixel-art "AF" monogram on a 64px grid.
// Layout: 4-cell A + 1-cell gap + 4-cell F = 9 cells (576×256).
const AF_PATH =
  "M64 0h128v64H64zM0 64h64v192H0zM192 64h64v192H192zM64 128h128v64H64zM384 0h192v64H384zM320 64h64v192H320zM384 128h128v64H384z"

export function BrandMark(props: React.ComponentProps<"svg">) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 576 256"
      aria-hidden
      {...props}
    >
      <path fill="currentColor" d={AF_PATH} />
    </svg>
  )
}

export function getMarkSVG(color: string = "currentColor") {
  return `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 576 256"><path fill="${color}" d="${AF_PATH}"/></svg>`
}
