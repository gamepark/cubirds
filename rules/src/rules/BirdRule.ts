import { isMoveItemTypeAtOnce, isShuffleItemType, ItemMove, MaterialMove, PlayerTurnRule } from '@gamepark/rules-api'
import { CollectionHelper } from '../helpers/CollectionHelper'
import { HandHelper } from '../helpers/HandHelper'
import { LocationType } from '../material/LocationType'
import { MaterialType } from '../material/MaterialType'
import { PlayerId } from '../PlayerId'

type Move = MaterialMove<PlayerId, MaterialType, LocationType>

/** What the steps of a turn share: the piles, and the shuffle of the discard pile when the draw pile is empty */
export abstract class BirdRule extends PlayerTurnRule<PlayerId, MaterialType, LocationType> {
  get hand() {
    return new HandHelper(this, this.player)
  }

  get collection() {
    return new CollectionHelper(this, this.player)
  }

  get drawPile() {
    return this.material(MaterialType.BirdCard).location(LocationType.DrawPile)
  }

  get discardPile() {
    return this.material(MaterialType.BirdCard).location(LocationType.DiscardPile)
  }

  /** The discard pile becomes the draw pile, then it is shuffled there, where nobody sees the cards. onReshuffled is called after that */
  protected reshuffle(): Move[] {
    return [this.discardPile.moveItemsAtOnce({ type: LocationType.DrawPile })]
  }

  protected onReshuffled(): Move[] {
    return []
  }

  afterItemMove(move: ItemMove<PlayerId, MaterialType, LocationType>): Move[] {
    if (isMoveItemTypeAtOnce(MaterialType.BirdCard)(move) && move.location.type === LocationType.DrawPile) return [this.drawPile.shuffle()]
    if (isShuffleItemType(MaterialType.BirdCard)(move)) return this.onReshuffled()
    return []
  }
}
