import { CuBirdsRules } from '@gamepark/cubirds/CuBirdsRules'
import { LocationType } from '@gamepark/cubirds/material/LocationType'
import { MaterialType } from '@gamepark/cubirds/material/MaterialType'
import { PlayerId } from '@gamepark/cubirds/PlayerId'
import { MaterialMove } from '@gamepark/rules-api'

export const getLegalMoves = (rules: CuBirdsRules, player: PlayerId) => rules.getLegalMoves(player) as MaterialMove<PlayerId, MaterialType, LocationType>[]
