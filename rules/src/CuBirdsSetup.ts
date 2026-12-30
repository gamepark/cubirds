import { MaterialGameSetup } from '@gamepark/rules-api'
import { CuBirdsOptions } from './CuBirdsOptions'
import { CuBirdsRules } from './CuBirdsRules'
import { RowHelper } from './helpers/RowHelper'
import { BirdCard, birdCards, getSpecies } from './material/BirdCard'
import { LocationType } from './material/LocationType'
import { MaterialType } from './material/MaterialType'
import { rows, Side } from './material/Row'
import { PlayerId } from './PlayerId'
import { Memory } from './rules/Memory'
import { handSize } from './rules/NewRoundRule'
import { RuleId } from './rules/RuleId'

const rowLength = 3

/**
 * This class creates a new Game based on the game options
 */
export class CuBirdsSetup extends MaterialGameSetup<PlayerId, MaterialType, LocationType, CuBirdsOptions> {
  Rules = CuBirdsRules

  setupMaterial() {
    this.material(MaterialType.BirdCard).createItemsAtOnce(birdCards.map((id) => ({ id, location: { type: LocationType.DrawPile } })))
    this.material(MaterialType.BirdCard).shuffle()
    this.setupRows()
    this.setupHands()
    this.setupCollections()
  }

  /** 3 different birds in each row: the extra ones are discarded */
  setupRows() {
    for (const row of rows) {
      const helper = new RowHelper(this, row)
      while (helper.cards.length < rowLength) {
        const { drawPile } = this
        const isExtra = helper.species.includes(getSpecies(drawPile.getItem<BirdCard>()!.id))
        drawPile.dealOne(isExtra ? { type: LocationType.DiscardPile } : helper.getEnd(Side.Right))
      }
    }
  }

  setupHands() {
    for (const player of this.players) this.drawPile.dealAtOnce({ type: LocationType.Hand, player }, handSize)
  }

  setupCollections() {
    for (const player of this.players) {
      this.drawPile.dealOne((item) => ({ type: LocationType.Collection, player, id: getSpecies(item.id as BirdCard) }))
    }
  }

  get drawPile() {
    return this.material(MaterialType.BirdCard).location(LocationType.DrawPile).deck()
  }

  start() {
    this.memorize(Memory.Round, 1)
    this.memorize(Memory.Dealer, this.players[0])
    this.startPlayerTurn(RuleId.LayBirds, this.players[0])
  }
}
