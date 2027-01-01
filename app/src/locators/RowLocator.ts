import { CuBirdsRules } from '@gamepark/cubirds/CuBirdsRules'
import { RowHelper } from '@gamepark/cubirds/helpers/RowHelper'
import { LocationType } from '@gamepark/cubirds/material/LocationType'
import { MaterialType } from '@gamepark/cubirds/material/MaterialType'
import { rows, Side } from '@gamepark/cubirds/material/Row'
import { PlayerId } from '@gamepark/cubirds/PlayerId'
import { RuleId } from '@gamepark/cubirds/rules/RuleId'
import { CarouselLocator, ItemContext, MaterialContext } from '@gamepark/react-game'
import { Location, MaterialItem } from '@gamepark/rules-api'
import { getSelectedSpecies } from '../hand/selection'
import { cardWidth } from '../material/cardSize'
import { getPagedRow } from '../row/pagedRow'
import { rowEndDescription } from '../row/RowEndDescription'
import { getLastSide } from '../row/rowPages'
import { getCardHover } from './hoverSize'
import { getRowSpecies } from './rowSpecies'
import { getRowPlaces, getTableLayout } from './TableLayout'

type Item = MaterialItem<PlayerId, LocationType>
type Context = MaterialContext<PlayerId, MaterialType, LocationType>

/** A row that is too long for a phone is seen page by page. The gap changes from one bird to the next one: the neighbours of the same species are tightened */
class RowLocator extends CarouselLocator<PlayerId, MaterialType, LocationType> {
  locationDescription = rowEndDescription

  /** Both ends of each row, during my turn to lay birds */
  getLocations({ rules, player }: Context) {
    if (player === undefined || rules.game.rule?.id !== RuleId.LayBirds || rules.game.rule.player !== player) return []
    return rows.flatMap((row) => [Side.Left, Side.Right].map((side) => new RowHelper(rules as CuBirdsRules, row).getEnd(side)))
  }

  getPositionDependencies(location: Location<PlayerId, LocationType>, context: Context) {
    const row = location.id as number
    const rules = context.rules as CuBirdsRules
    return [getRowSpecies(rules, row).join(), getLastSide(rules, row), getSelectedSpecies(rules)]
  }

  private getPlaces(row: number, rules: CuBirdsRules) {
    return getRowPlaces(row, getRowSpecies(rules, row), getTableLayout(), getLastSide(rules, row), getSelectedSpecies(rules) !== undefined)
  }

  /** The area of an end goes up to the middle of the row: the birds do not have to be dropped precisely */
  getLocationCoordinates({ id, x }: Location<PlayerId, LocationType>, { rules }: Context) {
    const layout = getTableLayout()
    const { left, right, center, y } = this.getPlaces(id as number, rules as CuBirdsRules)
    return { x: x === 0 ? (left - layout.rowEnd + center) / 2 : (right + layout.rowEnd + center) / 2, y, z: 0 }
  }

  /** What the framework needs to show the pages: the length of the row, whatever the places of the birds */
  getCarousel(location: Location<PlayerId, LocationType>, { rules }: Context) {
    const paged = getPagedRow(location.id as number, rules as CuBirdsRules)
    return paged && { ...paged, cssVariable: this.getCarouselCssVariable(location) }
  }

  /** The ends of a row stay on the screen, whatever the page */
  getLocationIndex() {
    return undefined
  }

  getItemCoordinates({ location: { id, x = 0 } }: Item, { rules }: ItemContext<PlayerId, MaterialType, LocationType>) {
    const { places, center, y } = this.getPlaces(id as number, rules as CuBirdsRules)
    return { x: places[x] ?? places[places.length - 1] ?? center, y, z: 0.1 + x * 0.03 }
  }

  placeItem(item: Item, context: ItemContext<PlayerId, MaterialType, LocationType>) {
    const { card } = this.getPlaces(item.location.id as number, context.rules as CuBirdsRules)
    return [...super.placeItem(item, context), `scale(${(card / cardWidth).toFixed(3)})`]
  }

  /** Nothing covers the rows while the player chooses one */
  getHoverTransform(item: Item, context: ItemContext<PlayerId, MaterialType, LocationType>) {
    if (getSelectedSpecies(context.rules as CuBirdsRules)) return []
    const { card, center, length } = this.getPlaces(item.location.id as number, context.rules as CuBirdsRules)
    const { x, y } = this.getItemCoordinates(item, context)
    // With pages, only the framework knows where the row is: the card grows where it lies
    return getCardHover({ x: length ? center : x, y }, card)
  }
}

export const rowLocator = new RowLocator()
