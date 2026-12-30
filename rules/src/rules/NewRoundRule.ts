import { isMoveItemTypeAtOnce, ItemMove, MaterialMove } from '@gamepark/rules-api'
import { HandHelper } from '../helpers/HandHelper'
import { LocationType } from '../material/LocationType'
import { MaterialType } from '../material/MaterialType'
import { PlayerId } from '../PlayerId'
import { BirdRule } from './BirdRule'
import { Memory } from './Memory'
import { RuleId } from './RuleId'

type Move = MaterialMove<PlayerId, MaterialType, LocationType>

export const handSize = 8

/** The player who ended the round becomes the dealer: they give 8 cards to each player, then they play first */
export class NewRoundRule extends BirdRule {
  onRuleStart(): Move[] {
    // The game stops when there are not enough cards for everybody
    if (this.drawPile.length + this.discardPile.length < handSize * this.game.players.length) return [this.endGame()]
    this.memorize(Memory.Dealer, this.player)
    this.memorize<number>(Memory.Round, (round) => round + 1)
    return this.deal()
  }

  afterItemMove(move: ItemMove<PlayerId, MaterialType, LocationType>): Move[] {
    if (isMoveItemTypeAtOnce(MaterialType.BirdCard)(move) && move.location.type === LocationType.Hand) return this.deal()
    return super.afterItemMove(move)
  }

  protected onReshuffled(): Move[] {
    return this.deal()
  }

  /** One player after the other. The hand that empties the draw pile is completed after the shuffle */
  private deal(): Move[] {
    const { players } = this.game
    const first = players.indexOf(this.player)
    const player = [...players.slice(first), ...players.slice(0, first)].find((player) => this.countCards(player) < handSize)
    if (player === undefined) return [this.startRule(RuleId.LayBirds)]
    if (!this.drawPile.length) return this.reshuffle()
    return [this.drawPile.deck().dealAtOnce({ type: LocationType.Hand, player }, handSize - this.countCards(player))]
  }

  private countCards(player: PlayerId) {
    return new HandHelper(this, player).cards.length
  }
}
