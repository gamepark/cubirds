import { LocationType } from '@gamepark/cubirds/material/LocationType'
import { MaterialType } from '@gamepark/cubirds/material/MaterialType'
import { PlayerId } from '@gamepark/cubirds/PlayerId'
import { usePlayerId } from '@gamepark/react-game'
import { MoveItemsAtOnce } from '@gamepark/rules-api'
import { FC } from 'react'
import { useTranslation } from 'react-i18next'
import { getRevealedCards } from './getMoveSpecies'
import { BirdsBySpecies, LogLine, LogPlayer } from './LogLine'
import { LogProps } from './logTypes'

/** The cards that I draw. For the others, only how many */
export const DrawLog: FC<LogProps> = ({ move }) => {
  const { t } = useTranslation()
  const { indexes, location } = move as MoveItemsAtOnce<PlayerId, MaterialType, LocationType>
  const me = usePlayerId<PlayerId>()
  const count = indexes.length

  if (location.player === me) {
    const cards = getRevealedCards(move)
    return (
      <LogLine>
        <b>{t('log.draw.you', 'You draw')}</b>
        {cards.length ? <BirdsBySpecies cards={cards} /> : t('log.cards', { defaultValue: '{count, plural, one {# card} other {# cards}}', count })}
      </LogLine>
    )
  }

  return (
    <LogLine>
      <LogPlayer player={location.player!} />
      {t('log.draw', { defaultValue: 'draws {count, plural, one {# card} other {# cards}}', count })}
    </LogLine>
  )
}
