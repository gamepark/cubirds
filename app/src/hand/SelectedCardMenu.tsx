import { css } from '@emotion/react'
import { PlayMoveButton } from '@gamepark/react-game'
import { MaterialMove } from '@gamepark/rules-api'
import { FC } from 'react'
import { useTranslation } from 'react-i18next'
import { useTableLayout } from '../locators/useTableLayout'
import { cardHeight, cardWidth } from '../material/cardSize'
import { cloudButton } from '../theme/buttonCss'
import { landscapePhone } from '../theme/media'

type Props = {
  move: MaterialMove
  /** The width of the card, in em of the table */
  card: number
  /** From the center of the card to the number of birds, that is over the middle of the species */
  count: number
  /** From the center of the card to the edge of the screen */
  room: number
}

/** Above the selected card, that a click would unselect: the way to its help */
export const SelectedCardMenu: FC<Props> = ({ move, card, count, room }) => {
  const { t } = useTranslation()
  const { isPortrait } = useTableLayout()
  const fontSize = isPortrait ? 2.4 : 2.6
  const width = fontSize * buttonWidth
  // Next to the number of birds: on its right, or on its left when the edge of the screen is too close
  const afterCount = count + countHalfWidth
  const isOnRight = afterCount + width <= room
  const x = isOnRight ? Math.max(afterCount, Math.min(card / 2 - fontSize, room - width)) : count - countHalfWidth - width
  // The button is in the em of the card, that is scaled: it keeps its size on the table
  const size = (fontSize * cardWidth) / card
  return (
    <PlayMoveButton
      move={move}
      transient
      css={buttonCss}
      style={{ fontSize: `${size}em`, left: `${x / fontSize}em`, top: `${-cardHeight / 2 / size - 1.6}em` }}
      aria-label={t('card.help', 'About this bird')}
    >
      ?
    </PlayMoveButton>
  )
}

const countHalfWidth = 2.45

/** In em of the button */
const buttonWidth = 1.5

const buttonCss = css`
  && {
    ${cloudButton};
    width: ${buttonWidth}em;
    height: ${buttonWidth}em;
    padding: 0;

    /* Between the numbers of 2 species there is little room: the finger has a wider target */
    &::after {
      content: '';
      position: absolute;
      inset: -0.53em;
      border-radius: 50%;

      ${landscapePhone} {
        inset: -1.5em -1.4em -0.5em;
      }
    }
  }
`
