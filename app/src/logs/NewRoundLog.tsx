import { CuBirdsRules } from '@gamepark/cubirds/CuBirdsRules'
import { Memory } from '@gamepark/cubirds/rules/Memory'
import { usePlayerName } from '@gamepark/react-game'
import { FC } from 'react'
import { useTranslation } from 'react-i18next'
import { LogProps } from './logTypes'

/** The game is the one before the end of the round */
export const NewRoundLog: FC<LogProps> = ({ context }) => {
  const { t } = useTranslation()
  const rules = new CuBirdsRules(context.game)
  const player = usePlayerName(rules.game.rule?.player)
  const round = rules.remind<number>(Memory.Round)
  return <b>{t('log.round', { defaultValue: '{player} has no card left: end of round {round}', player, round })}</b>
}
