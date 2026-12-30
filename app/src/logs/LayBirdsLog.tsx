import { CuBirdsRules } from '@gamepark/cubirds/CuBirdsRules'
import { RowHelper } from '@gamepark/cubirds/helpers/RowHelper'
import { BirdCard, getSpecies } from '@gamepark/cubirds/material/BirdCard'
import { LocationType } from '@gamepark/cubirds/material/LocationType'
import { MaterialType } from '@gamepark/cubirds/material/MaterialType'
import { PlayerId } from '@gamepark/cubirds/PlayerId'
import { MoveComponentProps, usePlayerId, usePlayerName } from '@gamepark/react-game'
import { MaterialGame, MaterialMove, MoveItemsAtOnce } from '@gamepark/rules-api'
import { countBy } from 'es-toolkit'
import { FC } from 'react'
import { useTranslation } from 'react-i18next'
import { getMoveSpecies } from './getMoveSpecies'
import { Birds, LogLine } from './LogLine'

type Props = MoveComponentProps<MaterialMove<PlayerId, MaterialType, LocationType>, PlayerId, MaterialGame<PlayerId, MaterialType, LocationType>>

/** What was laid and what was taken. The game is the one before the move */
export const LayBirdsLog: FC<Props> = ({ move, context }) => {
  const { t } = useTranslation()
  const me = usePlayerId<PlayerId>()
  const rules = new CuBirdsRules(context.game)
  const player = usePlayerName(rules.game.rule?.player)
  const { indexes, location } = move as MoveItemsAtOnce<PlayerId, MaterialType, LocationType>
  const species = getMoveSpecies(rules, move)
  if (species === undefined) return null
  const row = new RowHelper(rules, location.id as number)
  const taken = row.getSurrounded(species, row.getSide(location.x!)).getItems<BirdCard>()
  return (
    <LogLine>
      {rules.game.rule?.player === me ? t('log.lay.you', 'You lay') : t('log.lay', { defaultValue: '{player} lays', player })}
      <Birds species={species} count={indexes.length} />
      {taken.length > 0 && (rules.game.rule?.player === me ? t('log.take.you', 'and take') : t('log.take', 'and takes'))}
      {Object.entries(countBy(taken, (item) => getSpecies(item.id))).map(([bird, count]) => (
        <Birds key={bird} species={Number(bird)} count={count} />
      ))}
    </LogLine>
  )
}
