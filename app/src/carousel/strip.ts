import { Carousel } from '@gamepark/react-game'

/** Cards in a line that is wider than the screen, whatever the gaps between them. In em */
export type Strip = {
  /** The centers of the cards, on the first page */
  places: number[]
  /** With its margins */
  length: number
  /** The width of the screen */
  screen: number
  /** The first page is the left end of the line, or the right one */
  isFromLeft: boolean
}

/** From one page to the next one, what was on the edge is still seen */
const getPageWidth = (screen: number) => screen * 0.8

/** The framework counts regular items: here an item is 1 em of the line */
export const getStripPages = ({ length, screen, isFromLeft }: Strip): Pick<Carousel, 'count' | 'visible' | 'gap' | 'x'> => {
  const visible = getPageWidth(screen)
  const margin = (screen - visible + 1) / 2
  return { count: visible + length - screen, visible, gap: isFromLeft ? 1 : -1, x: isFromLeft ? margin : screen - margin }
}

/** The ranks of the cards that are out of the screen on a side, when the arrow there shows a page */
export const getHiddenRanks = ({ places, length, screen, isFromLeft }: Strip, side: 'left' | 'right', arrowPage: number) => {
  const page = (side === 'left') === isFromLeft ? arrowPage + 1 : arrowPage - 1
  const offset = Math.min(page * getPageWidth(screen), Math.max(0, length - screen)) * (isFromLeft ? -1 : 1)
  return places.flatMap((x, rank) => ((side === 'left' ? x + offset < 0 : x + offset > screen) ? [rank] : []))
}
