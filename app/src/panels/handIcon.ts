import { Rect, TableLayout } from '../locators/TableLayout'
import { cardRatio } from '../material/cardSize'

/** The number next to the icon has room for 2 digits, in em of the table */
export const handCountWidth = 2.3
export const handIconGap = 0.4

/** The icon of a hand in a panel, from its corner: its center and its size. The cards of the player come from it and go to it */
export const getHandIcon = ({ width }: Pick<Rect, 'width'>, { isPortrait }: TableLayout) => {
  const height = isPortrait ? 2.24 : 2.52
  const card = height * cardRatio
  return isPortrait
    ? { x: width - 1.12 - handCountWidth - handIconGap - card / 2, y: 3.92, width: card, height }
    : { x: 8.46 + card / 2, y: 4.95, width: card, height }
}
