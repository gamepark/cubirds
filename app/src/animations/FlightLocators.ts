import { BirdCard, getSpecies } from '@gamepark/cubirds/material/BirdCard'
import { LocationType } from '@gamepark/cubirds/material/LocationType'
import { MaterialType } from '@gamepark/cubirds/material/MaterialType'
import { PlayerId } from '@gamepark/cubirds/PlayerId'
import { getItemFromContext, ItemContext, Locator } from '@gamepark/react-game'
import { MaterialItem } from '@gamepark/rules-api'
import { collectionLocator } from '../locators/CollectionLocator'
import { getFlockPose } from '../locators/FlockLocator'
import { handLocator } from '../locators/HandLocator'
import { discardPileLocator } from '../locators/PileLocators'
import { startLocator } from '../locators/startLocator'
import { getTableLayout } from '../locators/TableLayout'
import { getFlightPlace, getHomeProgress, getLeaveProgress, getPose, getTakeOffProgress } from './flight'
import { readPose, writePose } from './pose'

type Item = MaterialItem<PlayerId, LocationType>
type Context = ItemContext<PlayerId, MaterialType, LocationType>

/** The hand can show another page than the first one: the bird leaves from where it is seen */
const getPageShift = (item: Item, t: number) =>
  item.location.type === LocationType.Hand ? [`translateX(calc(var(${handLocator.getCarouselCssVariable(item.location)}, 0em) * ${1 - t}))`] : []

/** The place of a bird at a moment of its flight. The flights are drawn from many of them. Its wings beat apart */
abstract class FlightLocator extends Locator<PlayerId, MaterialType, LocationType> {
  constructor(
    protected time: number,
    /** The birds that move together */
    private readonly birds: number[]
  ) {
    super()
  }

  placeItem(_item: Item, context: Context) {
    const item = getItemFromContext(context) as Item
    const rank = Math.max(0, this.birds.indexOf(context.index))

    return this.fly(item, rank, this.birds.length, context)
  }

  protected abstract fly(item: Item, rank: number, count: number, context: Context): string[]
}

/** From a hand to the V: the birds take off one after the other */
export class TakeOffLocator extends FlightLocator {
  protected fly(item: Item, rank: number, count: number, context: Context) {
    const isMine = item.location.player === context.player
    // The others are face down until they take off
    const from = { ...readPose(startLocator.placeItem(item, context)), turn: isMine ? 0 : 180 }
    const to = getFlightPlace(rank, count, getTableLayout())
    const bend = { x: to.x + (from.x - to.x) * 0.9, y: (from.y + to.y) / 2 }

    const t = getTakeOffProgress(this.time, rank, count)
    const pose = getPose(from, to, bend, t)
    // At its height as soon as it leaves
    pose.z = from.z + (to.z - from.z) * Math.min(1, t * 8)

    return [...getPageShift(item, t), ...writePose(pose)]
  }
}

/** From the V to the panel of the player */
export class HomeLocator extends FlightLocator {
  protected fly(item: Item, rank: number, count: number, context: Context) {
    const from = getFlockPose(item)
    const location = { type: LocationType.Collection, player: item.location.player, id: getSpecies(item.id as BirdCard) }
    const to = { ...readPose(collectionLocator.placeItem({ ...item, location }, context)), z: from.z }
    const bend = { x: (from.x + to.x) / 2, y: Math.min(from.y, to.y) - 4 }

    return writePose(getPose(from, to, bend, getHomeProgress(this.time, rank, count)))
  }
}

/** From the V to the top of the discard pile, one after the other. The highest birds leave last: each one lands on the ones before */
export class LeaveLocator extends FlightLocator {
  protected fly(item: Item, rank: number, count: number, context: Context) {
    const location = { type: LocationType.DiscardPile }
    const birds = context.rules.material(MaterialType.BirdCard).location(LocationType.DiscardPile).length
    // Right on the top of the pile, that only shows its last cards. It stays over them until the end
    const index = Math.min(birds + rank, discardPileLocator.limit - 1)
    const { x = 0, y = 0 } = discardPileLocator.getLocationCoordinates(location, context, index)

    const from = getFlockPose(item)
    const to = { x, y, z: from.z, width: getTableLayout().pileCard, tilt: 0, turn: 0 }
    const bend = { x: from.x, y: from.y + (to.y - from.y) * 0.6 }

    return writePose(getPose(from, to, bend, getLeaveProgress(this.time, rank, count)))
  }
}
