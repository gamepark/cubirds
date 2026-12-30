import { CuBirdsRules } from '@gamepark/cubirds/CuBirdsRules'
import { LocationType } from '@gamepark/cubirds/material/LocationType'
import { MaterialType } from '@gamepark/cubirds/material/MaterialType'
import { useRules } from '@gamepark/react-game'
import { FC } from 'react'
import { useTranslation } from 'react-i18next'
import { HelpPage } from './HelpPage'

/** What is left to draw, and what it is for */
export const DrawPileHelp: FC = () => {
  const { t } = useTranslation()
  const rules = useRules<CuBirdsRules>()
  if (!rules) return null
  const count = rules.material(MaterialType.BirdCard).location(LocationType.DrawPile).length
  return (
    <HelpPage title={t('pile.draw.title', 'Draw pile')}>
      <p>
        <b>{t('pile.draw.count', { defaultValue: '{count, plural, one {# card left} other {# cards left}}', count })}</b>
      </p>
      <p>
        {t(
          'pile.draw.text',
          'The 8 cards of each player for a new round come from it, as well as the 2 cards that may be drawn when no bird is taken, and the birds that complete a row.'
        )}
      </p>
      <p>{t('pile.draw.empty', 'When it is empty, the discard pile is shuffled to form a new one.')}</p>
    </HelpPage>
  )
}
