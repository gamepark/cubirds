import { isMoveItemTypeAtOnce, ItemMove, MaterialMove } from '@gamepark/rules-api'
import { RowHelper } from '../helpers/RowHelper'
import { BirdCard, getSpecies } from '../material/BirdCard'
import { LocationType } from '../material/LocationType'
import { MaterialType } from '../material/MaterialType'
import { rows, Side } from '../material/Row'
import { PlayerId } from '../PlayerId'
import { BirdRule } from './BirdRule'
import { LastSides, Memory } from './Memory'
import { RuleId } from './RuleId'

type Move = MaterialMove<PlayerId, MaterialType, LocationType>

/** All the birds of a species, on a side of a row */
export class LayBirdsRule extends BirdRule {
  getPlayerMoves(): Move[] {
    const { hand } = this
    const ends = rows.flatMap((row) => [Side.Left, Side.Right].map((side) => new RowHelper(this, row).getEnd(side)))
    return hand.species.flatMap((species) => {
      // They all enter the row at the same place, each one before the previous one: from the last to the first, they are in the order of the hand
      const birds = hand.getBirds(species).sort((item) => -item.location.x!)
      return ends.map((end) => birds.moveItemsAtOnce(end))
    })
  }

  afterItemMove(move: ItemMove<PlayerId, MaterialType, LocationType>): Move[] {
    if (!isMoveItemTypeAtOnce(MaterialType.BirdCard)(move)) return []
    if (move.location.type === LocationType.Row) {
      const row = new RowHelper(this, move.location.id as number)
      const species = getSpecies(this.material(MaterialType.BirdCard).getItem<BirdCard>(move.indexes[0]).id)
      const side = row.getSide(move.location.x!)
      this.memorize<LastSides | undefined>(Memory.LastSides, (sides) => ({ ...sides, [row.row]: side }))
      const surrounded = row.getSurrounded(species, side, move.indexes)
      if (!surrounded.length) return [this.startRule(RuleId.DrawCards)]
      this.memorize(Memory.Row, row.row)
      // From left to right, as in the row
      return [surrounded.sort((item) => item.location.x!).moveItemsAtOnce({ type: LocationType.Hand, player: this.player })]
    }
    if (move.location.type === LocationType.Hand) return [this.startRule(RuleId.RefillRow)]
    return []
  }
}
