import { css } from '@emotion/react'
import { CuBirdsRules } from '@gamepark/cubirds/CuBirdsRules'
import { LocationType } from '@gamepark/cubirds/material/LocationType'
import { MaterialType } from '@gamepark/cubirds/material/MaterialType'
import { getFlockGain } from '@gamepark/cubirds/material/Species'
import { PlayerId } from '@gamepark/cubirds/PlayerId'
import { usePlayerId } from '@gamepark/react-game'
import { MoveItemsAtOnce } from '@gamepark/rules-api'
import { FC } from 'react'
import { useTranslation } from 'react-i18next'
import { displayFont, orangeEdge } from '../theme/colors'
import { getMoveSpecies } from './getMoveSpecies'
import { Birds, LogLine, LogPlayer } from './LogLine'
import { LogProps } from './logTypes'

/** The great moment of a turn: the birds that are revealed, and the ones that stay in the collection */
export const FlockLog: FC<LogProps> = ({ move, context }) => {
  const { t } = useTranslation()
  const { indexes, location } = move as MoveItemsAtOnce<PlayerId, MaterialType, LocationType>
  const me = usePlayerId<PlayerId>()
  const isMine = location.player === me
  const species = getMoveSpecies(new CuBirdsRules(context.game), move)
  if (species === undefined) return null

  const gain = getFlockGain(species, indexes.length)
  const title = gain > 1 ? t('log.flock.big', 'Big flock!') : t('log.flock.small', 'Small flock!')

  return (
    <LogLine>
      <span css={titleCss}>{title}</span>
      {isMine ? <b>{t('log.flock.you', 'You reveal')}</b> : <LogPlayer player={location.player!} />}
      {!isMine && t('log.flock', 'reveals')}
      <Birds species={species} count={indexes.length} />
      {isMine ? t('log.flock.keep.you', { defaultValue: 'and keep {gain}', gain }) : t('log.flock.keep', { defaultValue: 'and keeps {gain}', gain })}
    </LogLine>
  )
}

const titleCss = css`
  color: ${orangeEdge};
  font: ${displayFont};
  font-size: 1.1em;
`
