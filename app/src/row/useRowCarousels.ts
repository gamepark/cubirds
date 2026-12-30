import { CuBirdsRules } from '@gamepark/cubirds/CuBirdsRules'
import { rows } from '@gamepark/cubirds/material/Row'
import { useRules } from '@gamepark/react-game'
import { MaterialMoveBuilder } from '@gamepark/rules-api'
import { getRowSpecies } from '../locators/rowSpecies'
import { getRowPlaces } from '../locators/TableLayout'
import { useTableLayout } from '../locators/useTableLayout'
import { getRowPage, getRowPageView } from './rowPages'

/** The rows that are too long for the screen, and what is seen of them */
export const useRowCarousels = () => {
  const rules = useRules<CuBirdsRules>()
  const layout = useTableLayout()
  if (!rules) return []
  return rows.flatMap((row) => {
    const { carousel, ...places } = getRowPlaces(row, getRowSpecies(rules, row), layout, getRowPage(rules, row))
    if (!carousel) return []
    return [{ row, carousel, ...places, getPageMove: (page: number) => MaterialMoveBuilder.changeView(getRowPageView(rules, row, page)) }]
  })
}
