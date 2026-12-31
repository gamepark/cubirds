import { CuBirdsRules } from '@gamepark/cubirds/CuBirdsRules'
import { LocationType } from '@gamepark/cubirds/material/LocationType'
import { MaterialType } from '@gamepark/cubirds/material/MaterialType'
import { PlayerId } from '@gamepark/cubirds/PlayerId'
import { MaterialGameAnimations, ShuffleAnimations } from '@gamepark/react-game'
import { isMoveItem, isMoveItemsAtOnce, ItemMoveType, MaterialMove, MaterialRules } from '@gamepark/rules-api'
import { startLocator } from '../locators/startLocator'
import { getHomeDuration, getLeaveDuration, getTakeOffDuration } from './flight'
import { HomeLocator, LeaveLocator, TakeOffLocator } from './FlightLocators'
import { countBirds, getFlight, getHomeCss, getLeaveCss, getTakeOffCss } from './flockFlight'

type Move = MaterialMove<PlayerId, MaterialType, LocationType>

type ShuffleAnimation = Parameters<ShuffleAnimations<PlayerId, MaterialType, LocationType>['getItemAnimation']>[1]

const isMoveTo =
  (type: LocationType, from?: LocationType) =>
  (move: Move, { rules }: { rules: MaterialRules<PlayerId, MaterialType, LocationType> }) => {
    if (!isMoveItem(move) && !isMoveItemsAtOnce(move)) return false
    if (move.location.type !== type) return false
    if (from === undefined) return true

    const index = isMoveItem(move) ? move.itemIndex : move.indexes[0]
    return rules.material(move.itemType).getItem(index)?.location.type === from
  }

const isTakeOff = isMoveTo(LocationType.Flock)
const isGoingHome = isMoveTo(LocationType.Collection, LocationType.Flock)
const isLeaving = isMoveTo(LocationType.DiscardPile, LocationType.Flock)

const flockSteps = [
  { matches: isTakeOff, getDuration: getTakeOffDuration, getCss: getTakeOffCss },
  { matches: isGoingHome, getDuration: getHomeDuration, getCss: getHomeCss },
  { matches: isLeaving, getDuration: getLeaveDuration, getCss: getLeaveCss }
]

const getFlockStep = (move: Move, rules: CuBirdsRules) => flockSteps.find(({ matches }) => matches(move, { rules }))

type Animations = MaterialGameAnimations<PlayerId, MaterialType, LocationType>

/** To remove once react-game is published with extraCss, and with a duration that depends on the move: see docs/essai/pr179 */
class GameAnimations extends MaterialGameAnimations<PlayerId, MaterialType, LocationType> {
  getDuration(...[move, context]: Parameters<Animations['getDuration']>) {
    const duration = super.getDuration(move, context)
    if (!duration) return duration

    const rules = new context.Rules(context.game) as CuBirdsRules
    const step = getFlockStep(move, rules)

    return step ? step.getDuration(countBirds(move)) / 1000 : duration
  }

  getItemAnimation(...[context, animation, ...others]: Parameters<Animations['getItemAnimation']>) {
    const itemAnimation = super.getItemAnimation(context, animation, ...others)
    if (!itemAnimation) return itemAnimation

    const step = getFlockStep(animation.move, context.rules as CuBirdsRules)
    const extraCss = step?.getCss(context, animation)

    return extraCss ? [itemAnimation, extraCss] : itemAnimation
  }
}

export const gameAnimations = new GameAnimations()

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
gameAnimations.configure(isTakeOff).trajectory((_, move) => getFlight(TakeOffLocator, move))

// The kept birds go to the panel of the player, and vanish into the icon of their species
gameAnimations.configure(isGoingHome).trajectory((_, move) => ({ ...getFlight(HomeLocator, move), fade: { out: 0.25 } }))

// The others leave to the discard pile
gameAnimations.configure(isLeaving).trajectory((_, move) => getFlight(LeaveLocator, move))

// The birds are laid, then the ones that they surround fly away: 2 distinct moments
gameAnimations.configure(isMoveTo(LocationType.Row, LocationType.Hand)).duration(700)

gameAnimations
  .configure(isMoveTo(LocationType.Hand, LocationType.Row))
  .duration(1200)
  .trajectory({ waypoints: [{ at: 0.3, locator: startLocator }] })

// The cards are drawn
gameAnimations.configure(isMoveTo(LocationType.Row, LocationType.DrawPile)).duration(700)

gameAnimations.configure(isMoveTo(LocationType.Hand, LocationType.DrawPile)).duration(600)
