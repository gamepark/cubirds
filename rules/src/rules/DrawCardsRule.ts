import { CustomMove, isCustomMoveType, isMoveItemTypeAtOnce, ItemMove, MaterialMove } from '@gamepark/rules-api'
import { LocationType } from '../material/LocationType'
import { MaterialType } from '../material/MaterialType'
import { PlayerId } from '../PlayerId'
import { BirdRule } from './BirdRule'
import { CustomMoveType } from './CustomMoveType'
import { Memory } from './Memory'
import { RuleId } from './RuleId'

type Move = MaterialMove<PlayerId, MaterialType, LocationType>

export const cardsToDraw = 2

/** The player surrounded nothing: they may take the first 2 cards of the draw pile */
export class DrawCardsRule extends BirdRule {
  onRuleStart(): Move[] {
    return this.drawPile.length || this.discardPile.length ? [] : this.next()
  }

  getPlayerMoves(): Move[] {
    // An empty draw pile is only made again if the player wants cards
    const draw = this.drawPile.length ? this.draw(cardsToDraw) : this.customMove(CustomMoveType.DrawCards)
    return [draw, this.customMove(CustomMoveType.DeclineCards)]
  }

  onCustomMove(move: CustomMove): Move[] {
    if (isCustomMoveType(CustomMoveType.DeclineCards)(move)) return this.next()
    if (isCustomMoveType(CustomMoveType.DrawCards)(move)) {
      this.memorize(Memory.MissingCards, cardsToDraw)
      return this.reshuffle()
    }
    return []
  }

  afterItemMove(move: ItemMove<PlayerId, MaterialType, LocationType>): Move[] {
    if (isMoveItemTypeAtOnce(MaterialType.BirdCard)(move) && move.location.type === LocationType.Hand) {
      const missing = (this.remind<number | undefined>(Memory.MissingCards) ?? cardsToDraw) - move.indexes.length
      if (missing > 0 && this.discardPile.length) {
        this.memorize(Memory.MissingCards, missing)
        return this.reshuffle()
      }
      return this.next()
    }
    return super.afterItemMove(move)
  }

  /** Either before the first card, or between the 2 */
  protected onReshuffled(): Move[] {
    return [this.draw(this.remind<number>(Memory.MissingCards))]
  }

  private draw(quantity: number): Move {
    return this.drawPile.deck().dealAtOnce({ type: LocationType.Hand, player: this.player }, quantity)
  }

  /** Without any card left in hand, the round ends at once */
  private next(): Move[] {
    return [this.startRule(this.hand.cards.length ? RuleId.CompleteFlock : RuleId.EndRound)]
  }

  onRuleEnd(): Move[] {
    this.forget(Memory.MissingCards)
    return []
  }
}
