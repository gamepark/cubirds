import { LocationType } from '@gamepark/cubirds/material/LocationType'
import { MaterialType } from '@gamepark/cubirds/material/MaterialType'
import { PlayerId } from '@gamepark/cubirds/PlayerId'
import { MaterialGameAnimations, ShuffleAnimations } from '@gamepark/react-game'
import { isMoveItem, isMoveItemsAtOnce, ItemMoveType } from '@gamepark/rules-api'
import { startLocator } from '../locators/startLocator'
import { getHomeDuration, getLeaveDuration, getTakeOffDuration } from './flight'
import { HomeLocator, LeaveLocator, TakeOffLocator } from './FlightLocators'
import { countBirds, getFlight, getHomeCss, getLeaveCss, getTakeOffCss } from './flockFlight'

export const gameAnimations = new MaterialGameAnimations<PlayerId, MaterialType, LocationType>()

type Predicate = Parameters<typeof gameAnimations.configure>[0]

type ShuffleAnimation = Parameters<ShuffleAnimations<PlayerId, MaterialType, LocationType>['getItemAnimation']>[1]

const isMoveTo =
  (type: LocationType, from?: LocationType): Predicate =>
  (move, { rules }) => {
    if (!isMoveItem(move) && !isMoveItemsAtOnce(move)) return false
    if (move.location.type !== type) return false
    if (from === undefined) return true

    const index = isMoveItem(move) ? move.itemIndex : move.indexes[0]
    return rules.material(move.itemType).getItem(index)?.location.type === from
  }

const isTakeOff = isMoveTo(LocationType.Flock)
const isGoingHome = isMoveTo(LocationType.Collection, LocationType.Flock)
const isLeaving = isMoveTo(LocationType.DiscardPile, LocationType.Flock)

// The shuffle of the framework, smaller: the draw pile is at the edge of the screen
gameAnimations
  .forMove(ItemMoveType.Shuffle)
  .itemAnimation((context, animation) =>
    new ShuffleAnimations<PlayerId, MaterialType, LocationType>(animation.duration, { spread: 0.3, jitter: 0.05 }).getItemAnimation(
      context,
      animation as ShuffleAnimation
    )
  )

// The flock takes off and flies in a V over the table, for everybody to see it
gameAnimations
  .configure(isTakeOff)
  .duration((move) => getTakeOffDuration(countBirds(move)))
  .trajectory((_, move) => getFlight(TakeOffLocator, move))
  .extraCss(getTakeOffCss)

// The kept birds go to the panel of the player, and vanish into the icon of their species
gameAnimations
  .configure(isGoingHome)
  .duration((move) => getHomeDuration(countBirds(move)))
  .trajectory((_, move) => ({ ...getFlight(HomeLocator, move), fade: { out: 0.25 } }))
  .extraCss(getHomeCss)

// The others leave to the discard pile
gameAnimations
  .configure(isLeaving)
  .duration((move) => getLeaveDuration(countBirds(move)))
  .trajectory((_, move) => getFlight(LeaveLocator, move))
  .extraCss(getLeaveCss)

// The birds are laid, then the ones that they surround fly away: 2 distinct moments
gameAnimations.configure(isMoveTo(LocationType.Row, LocationType.Hand)).duration(700)

gameAnimations
  .configure(isMoveTo(LocationType.Hand, LocationType.Row))
  .duration(1200)
  .trajectory({ waypoints: [{ at: 0.3, locator: startLocator }] })

// The cards are drawn
gameAnimations.configure(isMoveTo(LocationType.Row, LocationType.DrawPile)).duration(700)

gameAnimations.configure(isMoveTo(LocationType.Hand, LocationType.DrawPile)).duration(600)
