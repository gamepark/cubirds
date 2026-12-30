import { cardHeight, cardWidth } from '../material/cardSize'
import { getTableLayout, Point } from './TableLayout'

/** Under the pointer, a card always reaches the same width, wherever it lies */
const hoverWidth = 23

/** The card grows around its center, and slides as little as possible to stay whole on the screen */
export const getCardHover = (center: Point, width: number): string[] => {
  const { xMin, xMax, yMin, yMax } = getTableLayout().table
  const height = (hoverWidth * cardHeight) / cardWidth
  const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))
  const x = clamp(center.x, xMin + 1 + hoverWidth / 2, xMax - 1 - hoverWidth / 2) - center.x
  const y = clamp(center.y, yMin + 0.5 + height / 2, yMax - 1 - height / 2) - center.y
  const scale = width / cardWidth
  return [`translate3d(${(x / scale).toFixed(3)}em, ${(y / scale).toFixed(3)}em, 10em)`, `scale(${(hoverWidth / width).toFixed(3)})`]
}
