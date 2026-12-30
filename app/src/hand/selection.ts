import { CuBirdsRules } from '@gamepark/cubirds/CuBirdsRules'
import { BirdCard, getSpecies } from '@gamepark/cubirds/material/BirdCard'
import { LocationType } from '@gamepark/cubirds/material/LocationType'
import { MaterialType } from '@gamepark/cubirds/material/MaterialType'
import { Species } from '@gamepark/cubirds/material/Species'
import { useDraggedItem, useRules } from '@gamepark/react-game'

/** The species that the player has touched in their hand: a selected card stands for all the birds of its species */
export const getSelectedSpecies = (rules: CuBirdsRules): Species | undefined => {
  const id = rules.material(MaterialType.BirdCard).location(LocationType.Hand).selected().getItem<BirdCard | undefined>()?.id
  return id === undefined ? undefined : getSpecies(id)
}

/** The species that the player is about to lay: dragged or selected */
export const useSpeciesToLay = (): Species | undefined => {
  const rules = useRules<CuBirdsRules>()
  const dragged = useDraggedItem()
  if (!rules) return undefined
  if (!dragged) return getSelectedSpecies(rules)
  const item = rules.material(dragged.type).getItem<BirdCard | undefined>(dragged.index)
  return item?.id === undefined || item.location.type !== LocationType.Hand ? undefined : getSpecies(item.id)
}
