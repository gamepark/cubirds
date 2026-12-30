import { LocationType } from '@gamepark/cubirds/material/LocationType'
import { MaterialType } from '@gamepark/cubirds/material/MaterialType'
import { PlayerId } from '@gamepark/cubirds/PlayerId'
import { MaterialDescription } from '@gamepark/react-game'
import { birdCardDescription } from './BirdCardDescription'

export const Material: Partial<Record<MaterialType, MaterialDescription<PlayerId, MaterialType, LocationType>>> = {
  [MaterialType.BirdCard]: birdCardDescription
}
