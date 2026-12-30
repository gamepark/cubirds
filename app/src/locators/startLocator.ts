import { LocationType } from '@gamepark/cubirds/material/LocationType'
import { MaterialType } from '@gamepark/cubirds/material/MaterialType'
import { PlayerId } from '@gamepark/cubirds/PlayerId'
import { getItemFromContext, ItemContext, Locator } from '@gamepark/react-game'
import { MaterialItem } from '@gamepark/rules-api'

/** Where a card is before its trip: it can wait there before it leaves */
class StartLocator extends Locator<PlayerId, MaterialType, LocationType> {
  placeItem(_item: MaterialItem<PlayerId, LocationType>, context: ItemContext<PlayerId, MaterialType, LocationType>) {
    const [, ...transforms] = context.material[context.type]!.getItemTransform(getItemFromContext(context), context)
    return transforms
  }
}

export const startLocator = new StartLocator()
