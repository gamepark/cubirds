import { fitTableHeight, getScreen } from '@gamepark/react-game'
import { Carousel } from '../carousel/Carousel'
import { CarouselThreshold, isCarouselNeeded } from '../carousel/carouselThreshold'
import { cardRatio } from '../material/cardSize'

/** Every coordinate is in em, from the top left corner of the screen: the header is over the table */
export type Rect = { x: number; y: number; width: number; height: number }
export type Point = { x: number; y: number }

export type TableLayout = {
  isPortrait: boolean
  table: { xMin: number; yMin: number; xMax: number; yMax: number }
  /** The size of the texts */
  text: number
  panels: Rect
  /** The 4 rows, with the places at both ends where birds can be laid */
  rows: Rect[]
  /** The width of a card in a row, while they all fit */
  rowCard: number
  /** The width of the place at an end of a row */
  rowEnd: number
  /** When a row turns into a carousel, and the width of its cards there. None when the rows are always wide enough */
  rowCarousel?: { threshold: CarouselThreshold; card: number }
  hand: Rect
  /** The width of a card in my hand, while they all fit */
  handCard: number
  /** How high the selected birds rise: nothing of the table is covered */
  handRise: number
  drawPile: Point
  discardPile: Point
  pileCard: number
  /** From the center of a pile to its number: next to the card, never on it */
  pileCount: Point
  /** Where the birds of a flock are shown */
  stage: Point
  log: Rect
  /** The buttons of my turn: they take the place of the last actions */
  actions: Rect
}

const yMin = 7
const portraitWidth = 56

/** The 4 rows are 4 fences, one under the other */
const getRowRects = (area: Rect, gap: number): Rect[] => {
  const height = (area.height - gap * 3) / 4
  return [0, 1, 2, 3].map((row) => ({ x: area.x, y: area.y + row * (height + gap), width: area.width, height }))
}

const getCenter = ({ x, y, width, height }: Rect): Point => ({ x: x + width / 2, y: y + height / 2 })

/** The width of the table follows the screen: the panels reach its edges */
const getLandscape = (width: number): TableLayout => {
  const panels = { x: width - 35, y: 8.6, width: 34, height: 90 }
  const area = { x: 15.5, y: 8.4, width: panels.x - 17, height: 65 }
  const rows = getRowRects(area, 0.8)
  const handCard = 14.4
  // Under the rows, on the same axis: it stops before the buttons
  const { x: axis } = getCenter(area)
  const handWidth = 2 * (panels.x - 2 - axis)
  const pileCard = 11
  return {
    isPortrait: false,
    table: { xMin: 0, yMin, xMax: width, yMax: 100 },
    text: 2.4,
    panels,
    rows,
    rowCard: rows[0].height * cardRatio,
    rowEnd: 9,
    hand: { x: axis - handWidth / 2, y: 79.3, width: handWidth, height: handCard / cardRatio },
    handCard,
    handRise: 2.2,
    drawPile: { x: 8, y: 21 },
    discardPile: { x: 8, y: 43 },
    pileCard,
    pileCount: { x: 0, y: pileCard / cardRatio / 2 + 2 },
    stage: getCenter(area),
    log: { ...panels, y: 81.5, height: 17.5 },
    actions: { ...panels, y: 81.5, height: 17.5 }
  }
}

export const getPortrait = (height: number): TableLayout => {
  const yMax = yMin + height
  const panels = { x: 1, y: 8.4, width: portraitWidth - 2, height: 12.4 }
  // On a tablet, short for its width, the hand leaves more room to the rows
  const isShort = height < 90
  const handCard = isShort ? 11 : 13
  const handHeight = handCard / cardRatio
  const hand = { x: 1, y: yMax - handHeight - 1, width: portraitWidth - 2, height: handHeight }
  const stripHeight = isShort ? 7.5 : 10.4
  const strip = { y: hand.y - stripHeight - 5, height: stripHeight }
  const area = { x: 0.6, y: panels.y + panels.height + 1, width: portraitWidth - 1.2, height: strip.y - panels.y - panels.height - 1.8 }
  const rows = getRowRects(area, 0.7)
  const pileCard = strip.height * cardRatio
  const pileY = strip.y + strip.height / 2
  return {
    isPortrait: true,
    table: { xMin: 0, yMin, xMax: portraitWidth, yMax },
    text: 1.9,
    panels,
    rows,
    rowCard: Math.min(13, rows[0].height * cardRatio),
    rowEnd: 7,
    rowCarousel: { threshold: { minSize: 8 }, card: Math.min(10.5, rows[0].height * cardRatio) },
    hand,
    handCard,
    handRise: 2,
    drawPile: { x: 1 + pileCard / 2, y: pileY },
    discardPile: { x: 7.2 + pileCard * 1.5, y: pileY },
    pileCard,
    pileCount: { x: pileCard / 2 + 2.9, y: 0 },
    stage: getCenter(area),
    log: { x: 28, y: strip.y, width: 27, height: strip.height },
    actions: { x: 28, y: strip.y - 0.4, width: 27, height: strip.height + 1 }
  }
}

/** Kept: the same screen gives the same object, that can be a dependency of an effect */
const layouts = new Map<string, TableLayout>()

/** The width of a horizontal table that is 100 em high */
const getLandscapeWidth = () => Math.floor(Math.min(2.3, Math.max(1.4, window.innerWidth / window.innerHeight)) * 50) * 2

/** The layout for the screen as it is held now */
export const getTableLayout = (): TableLayout => {
  const screen = getScreen()
  const isPortrait = screen.orientation === 'portrait'
  const size = isPortrait ? fitTableHeight(screen, portraitWidth, { min: 74, max: 124 }) : getLandscapeWidth()
  const key = `${isPortrait}-${size}`
  const layout = layouts.get(key) ?? (isPortrait ? getPortrait(size) : getLandscape(size))
  layouts.set(key, layout)
  return layout
}

export const getPanelRect = (index: number, players: number, { isPortrait, panels: { x, y, width, height } }: TableLayout): Rect => {
  if (isPortrait) {
    const gap = 0.7
    const panelWidth = (width - gap * (players - 1)) / players
    return { x: x + index * (panelWidth + gap), y, width: panelWidth, height }
  }
  // With 5 players, the last actions still have their place under the panels
  const panelHeight = players > 4 ? 13.2 : 16
  return { x, y: y + index * (panelHeight + 1.3), width, height: panelHeight }
}

/** In width of a card, between 2 birds of the same species when they are tightened: the cloud with the species stays whole */
export const minBirdStep = 0.25

/** The same, in a carousel: there is more room */
const carouselBirdStep = 0.4

/** A page is the width of the screen, less what is still seen from one page to the next one */
const getRowCarousel = (row: number, length: number, width: number) => {
  const pitch = width * 0.8
  return new Carousel({ name: `row-${row}`, count: 1 + (length - width) / pitch, visible: 1, pitch, width, margin: (width - pitch) / 2 })
}

/** On a low screen the cards of every row are small: a row is only too long when its own cards are smaller than the others */
const minRowShrink = 0.8

/** The centers of cards that are edge to edge, but the neighbours of the same species that are tightened */
const getPlaces = (species: number[], left: number, card: number, step: number) => {
  let x = left + card / 2
  return species.map((bird, index) => {
    if (index > 0) x += bird === species[index - 1] ? card * step : card
    return x
  })
}

/**
 * The places of the cards of a row, from their species. They are edge to edge and form a single fence.
 * In a long row, the neighbours of the same species are tightened, then the cards are smaller: a species never covers another one.
 * When they would be too small, the row is wider than the screen and seen page by page.
 */
export const getRowPlaces = (row: number, species: number[], layout: TableLayout, chosenPage = 0) => {
  const { rows, rowCard, rowEnd, rowCarousel, table } = layout
  const rect = rows[row - 1]
  const room = rect.width - 2 * rowEnd
  const same = species.filter((bird, index) => index > 0 && bird === species[index - 1]).length
  const others = Math.max(1, species.length - same)
  const step = same ? Math.min(1, Math.max(minBirdStep, (room / rowCard - others) / same)) : 1
  const card = Math.min(rowCard, room / (others + same * step))
  const center = getCenter(rect)
  if (rowCarousel && card < rowCard * minRowShrink && isCarouselNeeded(rowCarousel.threshold, species.length, card)) {
    const width = rowCarousel.card * (others + same * carouselBirdStep)
    const carousel = getRowCarousel(row, width + 2 * rowEnd, table.xMax)
    const page = carousel.limit(chosenPage)
    // The places at both ends are always on the screen, over the cards
    return {
      places: getPlaces(species, rowEnd + carousel.getOffset(page), rowCarousel.card, carouselBirdStep),
      card: rowCarousel.card,
      y: center.y,
      left: rowEnd,
      right: table.xMax - rowEnd,
      center: table.xMax / 2,
      carousel,
      page
    }
  }
  const width = card * (others + same * step)
  const left = center.x - width / 2
  return { places: getPlaces(species, left, card, step), card, y: center.y, left, right: left + width, center: center.x, page: 0 }
}
