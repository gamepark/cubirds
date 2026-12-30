/** Every length is in em of the table */
export type CarouselOptions = {
  /** Different for each carousel of a table */
  name: string
  /** How many entries there are */
  count: number
  /** How many entries are entirely seen at once */
  visible: number
  /** From one entry to the next one */
  pitch: number
  /** The space between 2 entries: there is none after the last one */
  gap?: number
  /** The width of the place where the entries are seen */
  width: number
  /** At the start of the first page, and at the end of the last one */
  margin?: number
}

/**
 * A row that is too wide for the screen, seen page by page. Its entries can be made of several items: their locators add
 * {@link getOffset} and {@link shift} to their usual place, and everything slides with the transitions of the framework.
 * It knows nothing about the game.
 */
export class Carousel {
  constructor(readonly options: CarouselOptions) {}

  get pages() {
    return Math.max(1, Math.ceil(this.options.count / this.options.visible))
  }

  getPageOf(entry: number) {
    return this.limit(Math.floor(entry / this.options.visible))
  }

  limit(page: number) {
    return Math.min(this.pages - 1, Math.max(0, page))
  }

  /** How far the row is moved to show a page. The last one ends at the end of the row: there is no hole after it */
  getOffset(page: number) {
    const { count, visible, pitch, gap = 0, width, margin = 0 } = this.options
    const end = Math.max(0, count * pitch - gap + 2 * margin - width)
    return -Math.min(end, this.limit(page) * visible * pitch)
  }

  /** The place of the start of an entry */
  getStart(entry: number, page: number) {
    return (this.options.margin ?? 0) + entry * this.options.pitch + this.getOffset(page)
  }

  /** Where a piece of a hidden entry enters the screen: just out of the closest edge. Undefined when it is already seen */
  getEntrance(x: number, size: number) {
    const { width } = this.options
    if (x > -size && x < width + size) return undefined
    return x < 0 ? -size : width + size
  }

  /** The variable that follows the finger during a swipe. Nothing is rendered until it ends */
  get variable() {
    return `--carousel-${this.options.name}`
  }

  /** To add to the transforms of the items */
  get shift() {
    return `translateX(var(${this.variable}, 0em))`
  }

  /** The page to show after a swipe. The speed counts: a short and quick swipe is enough. Distance in em, speed in em by millisecond */
  getSwipedPage(page: number, distance: number, speed: number) {
    const reach = distance + speed * swipeInertia
    if (Math.abs(reach) < this.options.width * swipeRatio) return page
    return this.limit(page - Math.sign(reach))
  }

  /** Under the finger, the row resists at both ends */
  getSwipeShift(page: number, distance: number) {
    const isAtEnd = this.limit(page - Math.sign(distance)) === page
    return isAtEnd ? distance * endResistance : distance
  }
}

/** In milliseconds */
const swipeInertia = 150
const swipeRatio = 0.2
const endResistance = 0.25
