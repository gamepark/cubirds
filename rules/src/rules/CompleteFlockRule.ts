import { CustomMove, isCustomMoveType, isMoveItemTypeAtOnce, ItemMove, MaterialMove } from '@gamepark/rules-api'
import { BirdCard, getSpecies } from '../material/BirdCard'
import { LocationType } from '../material/LocationType'
import { MaterialType } from '../material/MaterialType'
import { getFlockGain } from '../material/Species'
import { PlayerId } from '../PlayerId'
import { BirdRule } from './BirdRule'
import { CustomMoveType } from './CustomMoveType'
import { RuleId } from './RuleId'

type Move = MaterialMove<PlayerId, MaterialType, LocationType>

/**
 * The player may reveal all their birds of a species to complete a flock: a single one in their turn.
 * The step is never skipped, even without any possible flock: the others must not know it, and their screens cannot decide it from a hidden hand
 */
export class CompleteFlockRule extends BirdRule {
  getPlayerMoves(): Move[] {
    const { hand } = this
    return [
      ...hand.flocks.map((species) => {
        const birds = hand.getBirds(species)
        // The number of birds, for the ones that remain to keep their place when the first ones leave
        return birds.moveItemsAtOnce({ type: LocationType.Flock, player: this.player, id: birds.length })
      }),
      this.customMove(CustomMoveType.EndTurn)
    ]
  }

  onCustomMove(move: CustomMove): Move[] {
    return isCustomMoveType(CustomMoveType.EndTurn)(move) ? [this.startPlayerTurn(RuleId.LayBirds, this.nextPlayer)] : []
  }

  afterItemMove(move: ItemMove<PlayerId, MaterialType, LocationType>): Move[] {
    if (!isMoveItemTypeAtOnce(MaterialType.BirdCard)(move)) return []
    if (move.location.type === LocationType.Flock) {
      const birds = this.material(MaterialType.BirdCard).index(move.indexes).sort((item) => item.location.x!)
      const species = getSpecies(birds.getItem<BirdCard>()!.id)
      // The ones that lead the flight on the table
      const kept = birds.getIndexes().slice(-getFlockGain(species, birds.length))
      return [
        birds.index(kept).moveItemsAtOnce({ type: LocationType.Collection, player: this.player, id: species }),
        birds.index((index) => !kept.includes(index)).moveItemsAtOnce({ type: LocationType.DiscardPile })
      ]
    }
    if (move.location.type === LocationType.DiscardPile) return [this.collection.hasWon ? this.endGame() : this.startRule(RuleId.EndTurn)]
    return []
  }
}
