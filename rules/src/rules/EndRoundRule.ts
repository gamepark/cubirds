import { MaterialMove } from '@gamepark/rules-api'
import { HandHelper } from '../helpers/HandHelper'
import { LocationType } from '../material/LocationType'
import { MaterialType } from '../material/MaterialType'
import { PlayerId } from '../PlayerId'
import { BirdRule } from './BirdRule'
import { RuleId } from './RuleId'

type Move = MaterialMove<PlayerId, MaterialType, LocationType>

/** A player has no card left: the others discard their hand. The rows and the collections stay in place */
export class EndRoundRule extends BirdRule {
  onRuleStart(): Move[] {
    const hands = this.game.players.map((player) => new HandHelper(this, player).cards).filter((cards) => cards.length > 0)
    return [...hands.map((cards) => cards.moveItemsAtOnce({ type: LocationType.DiscardPile })), this.startRule(RuleId.NewRound)]
  }
}
