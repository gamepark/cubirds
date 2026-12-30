import { LocationType } from '@gamepark/cubirds/material/LocationType'
import { MaterialType } from '@gamepark/cubirds/material/MaterialType'
import { PlayerId } from '@gamepark/cubirds/PlayerId'
import { MoveComponentProps, usePlayerId, usePlayerName } from '@gamepark/react-game'
import { MaterialMove, MoveItemsAtOnce } from '@gamepark/rules-api'
import { FC } from 'react'
import { useTranslation } from 'react-i18next'
import { LogLine } from './LogLine'

/** How many cards, never which ones */
export const DrawLog: FC<MoveComponentProps<MaterialMove<PlayerId, MaterialType, LocationType>, PlayerId>> = ({ move }) => {
  const { t } = useTranslation()
  const { indexes, location } = move as MoveItemsAtOnce<PlayerId, MaterialType, LocationType>
  const me = usePlayerId<PlayerId>()
  const player = usePlayerName(location.player)
  const count = indexes.length
  if (location.player === me) {
    return <LogLine>{t('log.draw.you', { defaultValue: 'You draw {count, plural, one {# card} other {# cards}}', count })}</LogLine>
  }
  return <LogLine>{t('log.draw', { defaultValue: '{player} draws {count, plural, one {# card} other {# cards}}', player, count })}</LogLine>
}
