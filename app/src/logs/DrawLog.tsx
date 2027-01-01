import { LocationType } from '@gamepark/cubirds/material/LocationType'
import { MaterialType } from '@gamepark/cubirds/material/MaterialType'
import { PlayerId } from '@gamepark/cubirds/PlayerId'
import { MoveItemsAtOnce } from '@gamepark/rules-api'
import { FC } from 'react'
import { useTranslation } from 'react-i18next'
import { getRevealedCards } from './getMoveSpecies'
import { BirdsBySpecies, LogLine, LogPlayer } from './LogLine'
import { LogProps } from './logTypes'

/** My own cards are shown by species. For the others, only how many */
export const DrawLog: FC<LogProps> = ({ move }) => {
  const { t } = useTranslation()
  const { indexes, location } = move as MoveItemsAtOnce<PlayerId, MaterialType, LocationType>
  const cards = getRevealedCards(move)
  const count = indexes.length
  return (
    <LogLine>
      <LogPlayer player={location.player!} />
      {cards.length ? t('log.draw.birds', 'draws') : t('log.draw', { defaultValue: 'draws {count, plural, one {# card} other {# cards}}', count })}
      <BirdsBySpecies cards={cards} />
    </LogLine>
  )
}
