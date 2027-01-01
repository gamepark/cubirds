import { CuBirdsRules } from '@gamepark/cubirds/CuBirdsRules'
import { RowHelper } from '@gamepark/cubirds/helpers/RowHelper'
import { BirdCard } from '@gamepark/cubirds/material/BirdCard'
import { LocationType } from '@gamepark/cubirds/material/LocationType'
import { MaterialType } from '@gamepark/cubirds/material/MaterialType'
import { PlayerId } from '@gamepark/cubirds/PlayerId'
import { MoveItemsAtOnce } from '@gamepark/rules-api'
import { FC } from 'react'
import { useTranslation } from 'react-i18next'
import { getMoveSpecies } from './getMoveSpecies'
import { Birds, BirdsBySpecies, LogLine, LogPlayer } from './LogLine'
import { LogProps } from './logTypes'

/** What was laid and what was taken. The game is the one before the move */
export const LayBirdsLog: FC<LogProps> = ({ move, context }) => {
  const { t } = useTranslation()
  const rules = new CuBirdsRules(context.game)
  const player = rules.game.rule!.player!
  const { indexes, location } = move as MoveItemsAtOnce<PlayerId, MaterialType, LocationType>
  const species = getMoveSpecies(rules, move)
  if (species === undefined) return null

  const row = new RowHelper(rules, location.id as number)
  const taken = row
    .getSurrounded(species, row.getSide(location.x!))
    .getItems<BirdCard>()
    .map((item) => item.id)

  return (
    <LogLine>
      <LogPlayer player={player} />
      {t('log.lay', 'lays')}
      <Birds species={species} count={indexes.length} />
      {taken.length > 0 && t('log.take', 'and takes')}
      <BirdsBySpecies cards={taken} />
    </LogLine>
  )
}
