import { CuBirdsRules } from '@gamepark/cubirds/CuBirdsRules'
import { RowHelper } from '@gamepark/cubirds/helpers/RowHelper'
import { rows } from '@gamepark/cubirds/material/Row'
import { Carousel } from '@gamepark/react-game'
import { getStripPages } from '../carousel/strip'
import { layers } from '../locators/layers'
import { createRowArrow } from './RowArrow'
import { getRowStrip } from './rowPages'

const arrows = new Map(rows.map((row) => [row, createRowArrow(row)]))

/** None when the row is entirely seen */
export const getPagedRow = (row: number, rules: CuBirdsRules): Omit<Carousel, 'cssVariable'> | undefined => {
  const strip = getRowStrip(rules, row)
  if (!strip) return undefined
  const { cards } = new RowHelper(rules, row)
  const lastLaid = (strip.isFromLeft ? cards.minBy((item) => item.location.x!) : cards.maxBy((item) => item.location.x!)).getIndex()
  return {
    ...getStripPages(strip),
    // Always the first page. The framework goes back there when the number changes: whenever birds are laid, by anyone
    page: -1 - lastLaid,
    y: strip.y,
    z: layers.label - 2,
    arrowSize: 1,
    showHiddenCount: false,
    Arrow: arrows.get(row)
  }
}
