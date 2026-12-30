import { countBy } from 'es-toolkit'
import { BirdCard, getSpecies } from '../material/BirdCard'
import { LocationType } from '../material/LocationType'
import { MaterialType } from '../material/MaterialType'
import { getFlockGain, Species } from '../material/Species'
import { PlayerId } from '../PlayerId'
import { MaterialProvider } from './MaterialProvider'

/** The hand of a player. The other players do not know the ids of the cards: for them, it has no species */
export class HandHelper {
  constructor(
    private readonly rules: MaterialProvider,
    private readonly player: PlayerId
  ) {}

  get cards() {
    return this.rules.material(MaterialType.BirdCard).location(LocationType.Hand).player(this.player)
  }

  /** How many birds of each species */
  get counts(): Partial<Record<Species, number>> {
    return countBy(this.knownIds, getSpecies)
  }

  get species(): Species[] {
    return Object.keys(this.counts).map(Number)
  }

  /** The species that are numerous enough to complete a flock */
  get flocks(): Species[] {
    return this.species.filter((species) => getFlockGain(species, this.counts[species]!) > 0)
  }

  /** Always in the same order, by illustration: the birds of a species do not all look the same way, and the ones that come must not mix up the others */
  getBirds(species: Species) {
    return this.cards.id<BirdCard | undefined>((id) => id !== undefined && getSpecies(id) === species).sort((item) => item.id as BirdCard)
  }

  private get knownIds(): BirdCard[] {
    return this.cards
      .getItems<BirdCard | undefined>()
      .map((item) => item.id)
      .filter((id) => id !== undefined)
  }
}
