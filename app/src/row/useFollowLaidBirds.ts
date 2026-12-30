import { CuBirdsRules } from '@gamepark/cubirds/CuBirdsRules'
import { LocationType } from '@gamepark/cubirds/material/LocationType'
import { MaterialType } from '@gamepark/cubirds/material/MaterialType'
import { rows } from '@gamepark/cubirds/material/Row'
import { usePlay, useRules } from '@gamepark/react-game'
import { useEffect, useRef } from 'react'
import { useRowCarousels } from './useRowCarousels'

/** The cards at both ends of a row */
const getEnds = (rules: CuBirdsRules, row: number) => {
  const cards = rules.material(MaterialType.BirdCard).location(LocationType.Row).locationId(row)
  return [cards.minBy((item) => item.location.x!).getIndex(), cards.maxBy((item) => item.location.x!).getIndex()]
}

/** When birds are laid at an end of a row that is not entirely seen, the row slides to show them, whoever lays them */
export const useFollowLaidBirds = () => {
  const rules = useRules<CuBirdsRules>()
  const carousels = useRowCarousels()
  const play = usePlay()
  const seen = useRef<number[][]>(undefined)
  const ends = rules && rows.map((row) => getEnds(rules, row))
  useEffect(() => {
    const before = seen.current
    seen.current = ends
    if (!before || !ends) return
    for (const { row, carousel, page, getPageMove } of carousels) {
      const [left, right] = ends[rows.indexOf(row)].map((index, side) => index !== before[rows.indexOf(row)][side])
      if (left === right) continue
      const next = left ? 0 : carousel.pages - 1
      if (next !== page) play(getPageMove(next), { transient: true })
      return
    }
  })
}
