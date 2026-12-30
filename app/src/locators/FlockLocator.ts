import { LocationType } from '@gamepark/cubirds/material/LocationType'
import { MaterialType } from '@gamepark/cubirds/material/MaterialType'
import { PlayerId } from '@gamepark/cubirds/PlayerId'
import { Locator } from '@gamepark/react-game'
import { MaterialItem } from '@gamepark/rules-api'
import { getFlightPlace } from '../animations/flight'
import { writePose } from '../animations/pose'
import { getTableLayout } from './TableLayout'

type Item = MaterialItem<PlayerId, LocationType>

/** Where a bird of the flock is in the air */
export const getFlockPose = ({ location: { id, x = 0 } }: Item) => getFlightPlace(x, id as number, getTableLayout())

/** The signature moment of the game: the whole flock flies over the table, in a V */
class FlockLocator extends Locator<PlayerId, MaterialType, LocationType> {
  getPositionDependencies() {
    return getTableLayout()
  }

  /** Each bird keeps its place when the others leave */
  placeItem(item: Item) {
    return writePose(getFlockPose(item))
  }
}

export const flockLocator = new FlockLocator()
