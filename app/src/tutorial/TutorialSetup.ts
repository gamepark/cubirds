import { CuBirdsSetup } from '@gamepark/cubirds/CuBirdsSetup'
import { BirdCard, getSpecies } from '@gamepark/cubirds/material/BirdCard'
import { LocationType } from '@gamepark/cubirds/material/LocationType'
import { MaterialType } from '@gamepark/cubirds/material/MaterialType'
import { Species } from '@gamepark/cubirds/material/Species'
import { PlayerId } from '@gamepark/cubirds/PlayerId'
import { Location } from '@gamepark/rules-api'

const { PinkFlamingo, Owl, Toucan, Duck, Parrot, Magpie, ReedWarbler, Robin } = Species

export const me: PlayerId = 1
export const opponent: PlayerId = 2

const rows = [
  [Toucan, Parrot, Robin],
  [Magpie, Robin, Duck],
  [ReedWarbler, Magpie, PinkFlamingo],
  [Toucan, PinkFlamingo, Owl]
]

const hands: Record<PlayerId, Species[]> = {
  [me]: [Parrot, Parrot, Toucan, Toucan, Owl, Owl, Duck, Magpie],
  [opponent]: [Robin, Robin, ReedWarbler, ReedWarbler, Magpie, Duck, Parrot, Toucan]
}

const collections: Record<PlayerId, Species> = {
  [me]: Robin,
  [opponent]: Duck
}

/** From the first card to draw: 2 for me, then the one that completes a row */
const firstCards = [Owl, Owl, Robin]

/** The species are the ones of the scenario. Which card of the species, and the rest of the draw pile, are random */
export class TutorialSetup extends CuBirdsSetup {
  setupMaterial() {
    super.setupMaterial()
    const top = this.drawPile.length - 1
    for (const species of [...firstCards].reverse()) this.moveBird(species, { type: LocationType.DrawPile, x: top })
  }

  setupRows() {
    rows.forEach((birds, index) => birds.forEach((species) => this.moveBird(species, { type: LocationType.Row, id: index + 1 })))
  }

  setupHands() {
    for (const player of this.players) {
      for (const species of hands[player]) this.moveBird(species, { type: LocationType.Hand, player })
    }
  }

  setupCollections() {
    for (const player of this.players) {
      this.moveBird(collections[player], { type: LocationType.Collection, player, id: collections[player] })
    }
  }

  /** The deepest one of the draw pile: never a card already placed on top */
  private moveBird(species: Species, location: Location<PlayerId, LocationType>) {
    this.material(MaterialType.BirdCard)
      .location(LocationType.DrawPile)
      .id<BirdCard>((id) => getSpecies(id) === species)
      .sort((item) => item.location.x!)
      .limit(1)
      .moveItem(location)
  }
}
