import { css, Interpolation, Theme } from '@emotion/react'
import { LocationType } from '@gamepark/cubirds/material/LocationType'
import { MaterialType } from '@gamepark/cubirds/material/MaterialType'
import { PlayerId } from '@gamepark/cubirds/PlayerId'
import { getItemFromContext, ItemContext, Locator } from '@gamepark/react-game'
import { isMoveItemsAtOnce, MaterialMove } from '@gamepark/rules-api'
import { getHomeDuration, getTakeOffDuration } from './flight'
import { getLandingWings, getTakeOffWings } from './wings'

type Move = MaterialMove<PlayerId, MaterialType, LocationType>
type Context = ItemContext<PlayerId, MaterialType, LocationType>
type FlightLocator = new (time: number, birds: number[]) => Locator<PlayerId, MaterialType, LocationType>

const getBirds = (move: Move) => (isMoveItemsAtOnce(move) ? move.indexes : [])

export const countBirds = (move: Move) => getBirds(move).length

/** Every moment of a flight, in parts of its duration. Both ends are included: the framework would draw them without the angles */
const moments = Array.from({ length: 26 }, (_, index) => index / 25)

/** The place of a bird in a flight depends on the birds that move with it */
export const getFlight = (FlightLocator: FlightLocator, move: Move) => ({
  elevation: false as const,
  easing: 'linear',
  waypoints: moments.map((at) => ({
    at,
    locator: new FlightLocator(at, getBirds(move))
  }))
})

type FlightCss = (context: Context, animation: { move: Move }) => Interpolation<Theme>

export const getTakeOffCss: FlightCss = (context, { move }) => {
  const rank = getBirds(move).indexOf(context.index)
  if (rank < 0) return undefined

  const { location } = getItemFromContext(context)
  const isMine = location.player === context.player

  return getTakeOffWings(rank, countBirds(move), isMine)
}

export const getHomeCss: FlightCss = (context, { move }) => {
  if (!getBirds(move).includes(context.index)) return undefined

  const { x: rank = 0, id } = getItemFromContext(context).location
  const count = id as number

  return getLandingWings(rank, count, getTakeOffDuration(count))
}

export const getLeaveCss: FlightCss = (context, { move }) => {
  if (!getBirds(move).includes(context.index)) return stillPileCss

  const { x: rank = 0, id } = getItemFromContext(context).location
  const count = id as number
  const kept = count - countBirds(move)

  return getLandingWings(rank, count, getTakeOffDuration(count) + getHomeDuration(kept))
}

/**
 * The discard pile stays still under the birds that land on it. Its cards go down all at once when it is covered, while the birds are still over it:
 * any later, the former top card would go down from the very height of the new one, and hide it for a moment
 */
const stillPileCss = css`
  > * {
    animation-timing-function: step-end;
  }
`
