import { LocationType } from '@gamepark/cubirds/material/LocationType'
import { MaterialType } from '@gamepark/cubirds/material/MaterialType'
import { PlayerId } from '@gamepark/cubirds/PlayerId'
import { LocationDescription, Locator } from '@gamepark/react-game'

/** The cloud with the numbers, as printed: in em of the card for its size, in % for its center */
class FlockNumbersDescription extends LocationDescription<PlayerId, MaterialType, LocationType> {
  width = 3.3
  height = 2.2
  borderRadius = 1.1
}

/** Only a zone for the focus of the tutorial, that darkens the rest of the card */
class FlockNumbersLocator extends Locator<PlayerId, MaterialType, LocationType> {
  parentItemType = MaterialType.BirdCard
  positionOnParent = { x: 81.5, y: 9.5 }
  locationDescription = new FlockNumbersDescription()
}

export const flockNumbersLocator = new FlockNumbersLocator()
