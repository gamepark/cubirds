import { CuBirdsRules } from '@gamepark/cubirds/CuBirdsRules'
import { BirdCard } from '@gamepark/cubirds/material/BirdCard'
import { LocationType } from '@gamepark/cubirds/material/LocationType'
import { MaterialType } from '@gamepark/cubirds/material/MaterialType'
import { isMoveItemType } from '@gamepark/rules-api'
import { LogContext, Move } from './logTypes'

/** The cards that came from the draw pile to complete a row, one by one, before this moment of the action. They are in the row now, where everybody sees them */
export const getRefill = ({ action, consequenceIndex = 0, game }: LogContext): BirdCard[] => {
  const cards = new CuBirdsRules(game).material(MaterialType.BirdCard)
  return (action.consequences as Move[])
    .slice(0, consequenceIndex)
    .filter(isMoveItemType(MaterialType.BirdCard))
    .filter((move) => move.location.type === LocationType.Row)
    .map((move) => cards.getItem<BirdCard>(move.itemIndex).id)
}
