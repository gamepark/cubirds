import { CustomMove, isCustomMoveType, MaterialMove } from '@gamepark/rules-api'
import { LocationType } from '../material/LocationType'
import { MaterialType } from '../material/MaterialType'
import { PlayerId } from '../PlayerId'
import { BirdRule } from './BirdRule'
import { CustomMoveType } from './CustomMoveType'
import { RuleId } from './RuleId'

type Move = MaterialMove<PlayerId, MaterialType, LocationType>

/** After a flock, the player confirms the end of their turn: until then, they can undo it */
export class EndTurnRule extends BirdRule {
  getPlayerMoves(): Move[] {
    return [this.customMove(CustomMoveType.EndTurn)]
  }

  onCustomMove(move: CustomMove): Move[] {
    if (!isCustomMoveType(CustomMoveType.EndTurn)(move)) return []
    return [this.hand.cards.length ? this.startPlayerTurn(RuleId.LayBirds, this.nextPlayer) : this.startRule(RuleId.EndRound)]
  }
}
