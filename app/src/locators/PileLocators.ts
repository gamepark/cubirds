import { LocationType } from '@gamepark/cubirds/material/LocationType'
import { MaterialType } from '@gamepark/cubirds/material/MaterialType'
import { PlayerId } from '@gamepark/cubirds/PlayerId'
import { DeckLocator, ItemContext, LocationDescription } from '@gamepark/react-game'
import { Location, MaterialItem } from '@gamepark/rules-api'
import { DiscardPileHelp } from '../help/DiscardPileHelp'
import { cardHeight, cardWidth } from '../material/cardSize'
import { getTableLayout } from './TableLayout'

/** Only the help of the pile: the area is under its cards */
class DiscardPileDescription extends LocationDescription<PlayerId, MaterialType, LocationType> {
  help = DiscardPileHelp

  getLocationSize() {
    const { pileCard } = getTableLayout()
    return { width: pileCard, height: (pileCard * cardHeight) / cardWidth }
  }
}

class PileLocator extends DeckLocator<PlayerId, MaterialType, LocationType> {
  limit = 8
  navigationSorts = []

  getCoordinates({ type }: Location<PlayerId, LocationType>) {
    const layout = getTableLayout()
    return type === LocationType.DrawPile ? layout.drawPile : layout.discardPile
  }

  placeItem(item: MaterialItem<PlayerId, LocationType>, context: ItemContext<PlayerId, MaterialType, LocationType>) {
    return [...super.placeItem(item, context), `scale(${(getTableLayout().pileCard / cardWidth).toFixed(3)})`]
  }
}

class DiscardPileLocator extends PileLocator {
  locationDescription = new DiscardPileDescription()
  location = { type: LocationType.DiscardPile }
}

export const drawPileLocator = new PileLocator()
export const discardPileLocator = new DiscardPileLocator()
