import { LocationType } from '@gamepark/cubirds/material/LocationType'
import { MaterialType } from '@gamepark/cubirds/material/MaterialType'
import { PlayerId } from '@gamepark/cubirds/PlayerId'
import { handSize } from '@gamepark/cubirds/rules/NewRoundRule'
import { DeckLocator, ItemContext, LocationDescription } from '@gamepark/react-game'
import { Location, MaterialItem } from '@gamepark/rules-api'
import { DiscardPileHelp } from '../help/DiscardPileHelp'
import { DrawPileHelp } from '../help/DrawPileHelp'
import { cardHeight, cardWidth } from '../material/cardSize'
import { getTableLayout } from './TableLayout'

/** Only the help of the pile: the area is under its cards */
class PileDescription extends LocationDescription<PlayerId, MaterialType, LocationType> {
  getLocationSize() {
    const { pileCard } = getTableLayout()
    return { width: pileCard, height: (pileCard * cardHeight) / cardWidth }
  }
}

class DrawPileDescription extends PileDescription {
  help = DrawPileHelp
}

class DiscardPileDescription extends PileDescription {
  help = DiscardPileHelp
}

class PileLocator extends DeckLocator<PlayerId, MaterialType, LocationType> {
  /** More cards than a hand: the pile is still there while a hand is dealt. It is as thick as 8 cards */
  limit = handSize + 4
  maxCount = 8
  navigationSorts = []

  getCoordinates({ type }: Location<PlayerId, LocationType>) {
    const layout = getTableLayout()
    return type === LocationType.DrawPile ? layout.drawPile : layout.discardPile
  }

  placeItem(item: MaterialItem<PlayerId, LocationType>, context: ItemContext<PlayerId, MaterialType, LocationType>) {
    return [...super.placeItem(item, context), `scale(${(getTableLayout().pileCard / cardWidth).toFixed(3)})`]
  }
}

class DrawPileLocator extends PileLocator {
  locationDescription = new DrawPileDescription()
  location = { type: LocationType.DrawPile }
}

class DiscardPileLocator extends PileLocator {
  locationDescription = new DiscardPileDescription()
  location = { type: LocationType.DiscardPile }
}

export const drawPileLocator = new DrawPileLocator()
export const discardPileLocator = new DiscardPileLocator()
