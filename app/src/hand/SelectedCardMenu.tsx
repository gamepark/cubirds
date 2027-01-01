import { css } from '@emotion/react'
import { PlayMoveButton } from '@gamepark/react-game'
import { MaterialMove } from '@gamepark/rules-api'
import { FC } from 'react'
import { useTranslation } from 'react-i18next'
import { useTableLayout } from '../locators/useTableLayout'
import { cardHeight, cardWidth } from '../material/cardSize'
import { cloudButton } from '../theme/buttonCss'
import { landscapePhone } from '../theme/media'

/** Above the selected card, that a click would unselect: the way to its help */
export const SelectedCardMenu: FC<{ move: MaterialMove; card: number }> = ({ move, card }) => {
  const { t } = useTranslation()
  const { isPortrait } = useTableLayout()
  // The button is in the em of the card, that is scaled: it keeps its size on the table
  const size = ((isPortrait ? 2.4 : 2.6) * cardWidth) / card
  const left = Math.max(cardWidth / 2 - size, (2.45 * cardWidth) / card)
  return (
    <PlayMoveButton
      move={move}
      transient
      css={buttonCss}
      style={{ fontSize: `${size}em`, left: `${left / size}em`, top: `${-cardHeight / 2 / size - 1.6}em` }}
      aria-label={t('card.help', 'About this bird')}
    >
      ?
    </PlayMoveButton>
  )
}

const buttonCss = css`
  && {
    ${cloudButton};
    width: 1.5em;
    height: 1.5em;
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
