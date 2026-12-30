import { CuBirdsRules } from '@gamepark/cubirds/CuBirdsRules'
import { BirdCard, getSpecies } from '@gamepark/cubirds/material/BirdCard'
import { LocationType } from '@gamepark/cubirds/material/LocationType'
import { MaterialType } from '@gamepark/cubirds/material/MaterialType'
import { Species } from '@gamepark/cubirds/material/Species'
import { PlayerId } from '@gamepark/cubirds/PlayerId'
import { isMoveItemsAtOnce, MaterialMove } from '@gamepark/rules-api'

/** The species of birds that move together. The cards of another player are revealed by the move, not by their hand */
export const getMoveSpecies = (rules: CuBirdsRules, move: MaterialMove<PlayerId, MaterialType, LocationType>): Species | undefined => {
  if (!isMoveItemsAtOnce(move)) return undefined
  const revealed = move.reveal ? (Object.values(move.reveal)[0] as { id?: BirdCard } | undefined)?.id : undefined
  const id = revealed ?? rules.material(MaterialType.BirdCard).getItem<BirdCard | undefined>(move.indexes[0])?.id
  return id === undefined ? undefined : getSpecies(id)
}
