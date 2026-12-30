import { LocationType } from '@gamepark/cubirds/material/LocationType'
import { MaterialType } from '@gamepark/cubirds/material/MaterialType'
import { PlayerId } from '@gamepark/cubirds/PlayerId'
import { MoveComponentContext, MoveComponentProps } from '@gamepark/react-game'
import { MaterialGame, MaterialMove } from '@gamepark/rules-api'

export type Move = MaterialMove<PlayerId, MaterialType, LocationType>
export type Game = MaterialGame<PlayerId, MaterialType, LocationType>
export type LogContext = MoveComponentContext<Move, PlayerId, Game>
export type LogProps = MoveComponentProps<Move, PlayerId, Game>
