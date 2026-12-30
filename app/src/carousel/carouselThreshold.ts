/** When a row turns into a carousel. Until then it is a usual row, entirely seen */
export type CarouselThreshold = {
  /** The entries would be smaller than this, in em of the table */
  minSize?: number
  /** There are more entries than this */
  maxCount?: number
}

export const isCarouselNeeded = ({ minSize = 0, maxCount = Infinity }: CarouselThreshold, count: number, size: number) => size < minSize || count > maxCount
