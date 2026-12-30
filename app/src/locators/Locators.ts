import { LocationType } from '@gamepark/cubirds/material/LocationType'
import { MaterialType } from '@gamepark/cubirds/material/MaterialType'
import { PlayerId } from '@gamepark/cubirds/PlayerId'
import { Locator } from '@gamepark/react-game'
import { collectionLocator } from './CollectionLocator'
import { flockLocator } from './FlockLocator'
import { flockNumbersLocator } from './FlockNumbersLocator'
import { handLocator } from './HandLocator'
import { discardPileLocator, drawPileLocator } from './PileLocators'
import { rowLocator } from './RowLocator'

export const Locators: Partial<Record<LocationType, Locator<PlayerId, MaterialType, LocationType>>> = {
  [LocationType.DrawPile]: drawPileLocator,
  [LocationType.DiscardPile]: discardPileLocator,
  [LocationType.Row]: rowLocator,
  [LocationType.Hand]: handLocator,
  [LocationType.Flock]: flockLocator,
  [LocationType.Collection]: collectionLocator,
  [LocationType.FlockNumbers]: flockNumbersLocator
}
