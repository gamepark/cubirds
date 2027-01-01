import { CuBirdsRules } from '@gamepark/cubirds/CuBirdsRules'
import { Side } from '@gamepark/cubirds/material/Row'
import { LastSides, Memory } from '@gamepark/cubirds/rules/Memory'
import { Strip } from '../carousel/strip'
import { getSelectedSpecies } from '../hand/selection'
import { getRowSpecies } from '../locators/rowSpecies'
import { getRowPlaces, getTableLayout } from '../locators/TableLayout'

/** The side where birds were laid last: the pages begin there, so that the row does not move while other birds leave it */
export const getLastSide = (rules: CuBirdsRules, row: number) => rules.remind<LastSides | undefined>(Memory.LastSides)?.[row] ?? Side.Left

/** None when the row is entirely seen */
export const getRowStrip = (rules: CuBirdsRules, row: number): (Strip & { y: number }) | undefined => {
  const layout = getTableLayout()
  const side = getLastSide(rules, row)
  const { places, length, y } = getRowPlaces(row, getRowSpecies(rules, row), layout, side, getSelectedSpecies(rules) !== undefined)
  return length === undefined ? undefined : { places, length, y, screen: layout.table.xMax, isFromLeft: side === Side.Left }
}
