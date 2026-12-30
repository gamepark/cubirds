import { CuBirdsRules } from '@gamepark/cubirds/CuBirdsRules'
import { LocationType } from '@gamepark/cubirds/material/LocationType'
import { MaterialType } from '@gamepark/cubirds/material/MaterialType'
import { getFlockGain } from '@gamepark/cubirds/material/Species'
import { PlayerId } from '@gamepark/cubirds/PlayerId'
import { MoveComponentProps, usePlayerId, usePlayerName } from '@gamepark/react-game'
import { MaterialGame, MaterialMove, MoveItemsAtOnce } from '@gamepark/rules-api'
import { FC } from 'react'
import { useTranslation } from 'react-i18next'
import { getMoveSpecies } from './getMoveSpecies'
import { Birds, LogLine } from './LogLine'

type Props = MoveComponentProps<MaterialMove<PlayerId, MaterialType, LocationType>, PlayerId, MaterialGame<PlayerId, MaterialType, LocationType>>

export const FlockLog: FC<Props> = ({ move, context }) => {
  const { t } = useTranslation()
  const { indexes, location } = move as MoveItemsAtOnce<PlayerId, MaterialType, LocationType>
  const me = usePlayerId<PlayerId>()
  const player = usePlayerName(location.player)
  const isMine = location.player === me
  const species = getMoveSpecies(new CuBirdsRules(context.game), move)
  if (species === undefined) return null
  const gain = getFlockGain(species, indexes.length)
  return (
    <LogLine>
      <b>{isMine ? t('log.flock.you', 'Flock! You reveal') : t('log.flock', { defaultValue: 'Flock! {player} reveals', player })}</b>
      <Birds species={species} count={indexes.length} />
      {isMine
        ? t('log.flock.keep.you', { defaultValue: 'and keep {gain}', gain })
        : t('log.flock.keep', { defaultValue: 'and keeps {gain}', gain })}
    </LogLine>
  )
}
