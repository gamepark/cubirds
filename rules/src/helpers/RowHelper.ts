import { Location, Material } from '@gamepark/rules-api'
import { uniq } from 'es-toolkit'
import { BirdCard, getSpecies } from '../material/BirdCard'
import { LocationType } from '../material/LocationType'
import { MaterialType } from '../material/MaterialType'
import { Side } from '../material/Row'
import { Species } from '../material/Species'
import { PlayerId } from '../PlayerId'
import { MaterialProvider } from './MaterialProvider'

type BirdCards = Material<PlayerId, MaterialType, LocationType>

export class RowHelper {
  constructor(
    private readonly rules: MaterialProvider,
    readonly row: number
  ) {}

  get cards(): BirdCards {
    return this.rules.material(MaterialType.BirdCard).location(LocationType.Row).locationId(this.row)
  }

  get species(): Species[] {
    return uniq(this.cards.getItems<BirdCard>().map((item) => getSpecies(item.id)))
  }

  /** Where birds land when they are laid on a side of the row */
  getEnd(side: Side): Location<PlayerId, LocationType> {
    return { type: LocationType.Row, id: this.row, x: side === Side.Left ? 0 : this.cards.length }
  }

  getSide(x: number): Side {
    return x === 0 ? Side.Left : Side.Right
  }

  /**
   * The birds that some birds of a species surround from a side of the row: everything up to the closest bird of the same species.
   * @param species The species that is laid
   * @param side The side of the row where it is laid
   * @param laid The indexes of the birds that are already laid, if they are
   */
  getSurrounded(species: Species, side: Side, laid: number[] = []): BirdCards {
    const others = this.cards.filter((_, index) => !laid.includes(index))
    const same = others.id<BirdCard>((id) => getSpecies(id) === species).getItems().map((item) => item.location.x!)
    if (!same.length) return others.filter(() => false)
    return side === Side.Left ? others.filter((item) => item.location.x! < Math.min(...same)) : others.filter((item) => item.location.x! > Math.max(...same))
  }
}
