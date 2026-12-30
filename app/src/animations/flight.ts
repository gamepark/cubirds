import { TableLayout } from '../locators/TableLayout'
import { layers } from '../locators/layers'
import { cardRatio } from '../material/cardSize'
import { Pose } from './pose'

/** In milliseconds: a bird flies at the same speed whatever the flock, and the next one leaves a moment later. A large flock leaves faster, for nobody to wait */
const takeOff = { bird: 900, next: 100, queue: 600 }
const home = { bird: 850, next: 170, queue: 170 }
const leave = { bird: 800, next: 60, queue: 300 }

/** How long the whole flock stays in the air */
const hover = 600

/** A beat of the wings */
export const beatDuration = 850

const getFlight = ({ bird, next, queue }: typeof takeOff, count: number) => bird + Math.min(queue, (count - 1) * next)

export const getTakeOffDuration = (count: number) => getFlight(takeOff, count) + hover

export const getHomeDuration = (count: number) => getFlight(home, count)

export const getLeaveDuration = (count: number) => getFlight(leave, count)

/** The leader is the last bird of the flock: the one that is entirely seen in a hand, and that is kept */
const getOrder = (rank: number, count: number) => count - 1 - rank

/** The place of a bird in the flight: a V, with its leader ahead. A large flock is tighter, with smaller cards */
export const getFlightPlace = (rank: number, count: number, { isPortrait, stage, rows, table }: TableLayout): Pose => {
  const order = getOrder(rank, count)
  const lines = Math.ceil((count - 1) / 2)
  const line = Math.ceil(order / 2)
  const side = !order ? 0 : rank % 2 ? -1 : 1
  const width = (isPortrait ? 11 : 14) * Math.max(0.6, Math.min(1, 5 / (lines + 1)))
  const height = width / cardRatio
  const space = { width: Math.min(isPortrait ? table.xMax - 2 : rows[0].width, 110), height: rows[3].y + rows[3].height - rows[0].y }
  const stepX = lines ? Math.min(width * 0.64, (space.width - width) / 2 / lines) : 0
  const stepY = lines ? Math.min(width * 0.58, (space.height - height) / lines) : 0
  return {
    x: stage.x + side * line * stepX,
    y: stage.y + (line - lines / 2) * stepY,
    // Its own height, that never changes in the air: the birds never go through each other
    z: layers.stage + (rank + 1) * 0.1,
    width,
    tilt: side * line * Math.min(7, 24 / Math.max(1, lines)),
    turn: 0
  }
}

/** When each bird leaves and how long its flight lasts, in parts of the whole animation: one after the other, the leader first */
export const getProgress = (time: number, rank: number, count: number, flight: number) => {
  const start = count > 1 ? (getOrder(rank, count) / (count - 1)) * (1 - flight) : 0
  const t = Math.min(1, Math.max(0, (time - start) / flight))
  return t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2
}

/** On a curve that bends towards a point */
export const getPose = (from: Pose, to: Pose, bend: { x: number; y: number }, t: number): Pose => {
  const mix = (a: number, b: number) => a + (b - a) * t
  const curve = (a: number, middle: number, b: number) => (1 - t) ** 2 * a + 2 * t * (1 - t) * middle + t ** 2 * b
  return {
    x: curve(from.x, bend.x, to.x),
    y: curve(from.y, bend.y, to.y),
    z: mix(from.z, to.z),
    width: mix(from.width, to.width),
    tilt: mix(from.tilt, to.tilt),
    turn: mix(from.turn, to.turn)
  }
}

/** How far a bird is on its way to its place in the V. The time is a part of the take-off */
export const getTakeOffProgress = (time: number, rank: number, count: number) => {
  const flight = getFlight(takeOff, count)
  return getProgress((time * getTakeOffDuration(count)) / flight, rank, count, takeOff.bird / flight)
}

/** How far a kept bird is on its way to the panel of the player */
export const getHomeProgress = (time: number, rank: number, count: number) => getProgress(time, rank, count, home.bird / getFlight(home, count))

/** How far a bird is on its way to the discard pile: the first ones of the flock are the last ones to leave */
export const getLeaveProgress = (time: number, rank: number, count: number) => getProgress(time, count - 1 - rank, count, leave.bird / getFlight(leave, count))

/** When the wings of a bird beat fully, in milliseconds from the take-off: once it is in the V, and not all together */
export const getWingsStart = (rank: number, count: number) => getFlight(takeOff, count) + ((rank * 0.175) % 0.5) * beatDuration

/**
 * How many beats a bird that leaves the V still has, counted from the first one: it ends flat, after 0.4 beat at least.
 * The game may have lost some time between 2 moves: without this margin, the wings would close at once
 */
export const getLastBeat = (rank: number, count: number, time: number) => Math.ceil(((time - getWingsStart(rank, count)) / beatDuration + 0.4) * 2) / 2
