import { isMoveItemType, ItemMove, MaterialMove } from '@gamepark/rules-api'
import { RowHelper } from '../helpers/RowHelper'
import { LocationType } from '../material/LocationType'
import { MaterialType } from '../material/MaterialType'
import { Side } from '../material/Row'
import { PlayerId } from '../PlayerId'
import { BirdRule } from './BirdRule'
import { Memory } from './Memory'
import { RuleId } from './RuleId'

type Move = MaterialMove<PlayerId, MaterialType, LocationType>

/**
 * Cards are added one by one while a single species is left in the row. The rulebook allows both sides:
 * the row has a single species until the last card, so it is the same row, or its reflection. Always on the right here
 */
export class RefillRowRule extends BirdRule {
  onRuleStart(): Move[] {
    return this.refill()
  }

  afterItemMove(move: ItemMove<PlayerId, MaterialType, LocationType>): Move[] {
    if (isMoveItemType(MaterialType.BirdCard)(move) && move.location.type === LocationType.Row) return this.refill()
    return super.afterItemMove(move)
  }

  protected onReshuffled(): Move[] {
    return this.refill()
  }

  private refill(): Move[] {
    const row = new RowHelper(this, this.remind<number>(Memory.Row))
    if (row.species.length < 2) {
      if (this.drawPile.length) return [this.drawPile.deck().dealOne(row.getEnd(Side.Right))]
      if (this.discardPile.length) return this.reshuffle()
    }
    return [this.startRule(RuleId.CompleteFlock)]
  }

  onRuleEnd(): Move[] {
    this.forget(Memory.Row)
    return []
  }
}
