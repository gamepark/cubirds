import { getEnumValues } from '@gamepark/rules-api'
import { LocationType } from '../material/LocationType'
import { MaterialType } from '../material/MaterialType'
import { Species } from '../material/Species'
import { PlayerId } from '../PlayerId'
import { MaterialProvider } from './MaterialProvider'

/** Either 7 different species... */
export const speciesToWin = 7
/** ...or 2 species of at least 3 birds */
export const familiesToWin = 2
export const familySize = 3

export class CollectionHelper {
  constructor(
    private readonly rules: MaterialProvider,
    private readonly player: PlayerId
  ) {}

  get cards() {
    return this.rules.material(MaterialType.BirdCard).location(LocationType.Collection).player(this.player)
  }

  get birds(): number {
    return this.cards.length
  }

  count(species: Species): number {
    return this.cards.locationId(species).length
  }

  get species(): Species[] {
    return getEnumValues(Species).filter((species) => this.count(species) > 0)
  }

  /** The species of at least 3 birds */
  get families(): Species[] {
    return this.species.filter((species) => this.count(species) >= familySize)
  }

  get hasAllSpecies(): boolean {
    return this.species.length >= speciesToWin
  }

  get hasFamilies(): boolean {
    return this.families.length >= familiesToWin
  }

  get hasWon(): boolean {
    return this.hasAllSpecies || this.hasFamilies
  }
}
