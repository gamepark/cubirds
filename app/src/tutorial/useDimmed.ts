import { css } from '@emotion/react'
import { useFocusContext } from '@gamepark/react-game'
import { getLitParts, TablePart } from './tutorialFocus'

/** As dark as the cards that the tutorial does not talk about, unless it talks about this part of the table */
export const useDimmed = (part: TablePart) => {
  const litParts = getLitParts(useFocusContext().focus)
  return litParts && !litParts.includes(part) ? dimmedCss : undefined
}

const dimmedCss = css`
  filter: brightness(0.5);
`
