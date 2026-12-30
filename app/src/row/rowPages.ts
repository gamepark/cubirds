import { CuBirdsRules } from '@gamepark/cubirds/CuBirdsRules'
import { rows } from '@gamepark/cubirds/material/Row'

/** The view of the framework is a number: the page of each row, one after the other */
const unit = 64

const readView = ({ game }: CuBirdsRules) => (game.view as number | undefined) ?? 0

/** The page of a row that the player has chosen: it only counts when the row is in a carousel */
export const getRowPage = (rules: CuBirdsRules, row: number) => Math.floor(readView(rules) / unit ** (row - 1)) % unit

/** Another page for a row: the other ones stay as they are */
export const getRowPageView = (rules: CuBirdsRules, row: number, page: number) =>
  rows.reduce<number>((view, other) => view + (other === row ? page : getRowPage(rules, other)) * unit ** (other - 1), 0)
