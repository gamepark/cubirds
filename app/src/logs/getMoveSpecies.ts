import { CuBirdsRules } from '@gamepark/cubirds/CuBirdsRules'
import { BirdCard, getSpecies } from '@gamepark/cubirds/material/BirdCard'
import { MaterialType } from '@gamepark/cubirds/material/MaterialType'
import { Species } from '@gamepark/cubirds/material/Species'
import { isMoveItemsAtOnce } from '@gamepark/rules-api'
import { Move } from './logTypes'

/** The cards that a move reveals. The ones that the player must not see are left out */
export const getRevealedCards = (move: Move): BirdCard[] => {
  if (!isMoveItemsAtOnce(move) || !move.reveal) return []
  return Object.values(move.reveal as Record<number, { id?: BirdCard }>)
    .map(({ id }) => id)
    .filter((id) => id !== undefined)
}

/** The species of birds that move together. The cards of another player are revealed by the move, not by their hand */
export const getMoveSpecies = (rules: CuBirdsRules, move: Move): Species | undefined => {
  if (!isMoveItemsAtOnce(move)) return undefined
  const id = getRevealedCards(move)[0] ?? rules.material(MaterialType.BirdCard).getItem<BirdCard | undefined>(move.indexes[0])?.id
  return id === undefined ? undefined : getSpecies(id)
}
