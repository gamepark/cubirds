import { CuBirdsRules } from '@gamepark/cubirds/CuBirdsRules'
import { usePlayerName } from '@gamepark/react-game'
import { FC } from 'react'
import { useTranslation } from 'react-i18next'
import { LogProps } from './logTypes'

/** Why the game stops */
export const EndLog: FC<LogProps> = ({ context }) => {
  const { t } = useTranslation()
  const { winner } = new CuBirdsRules(context.game)
  const player = usePlayerName(winner)
  if (winner === undefined) return <b>{t('log.end.cards', 'Not enough cards for a new round')}</b>
  return <b>{t('log.end', { defaultValue: '{player} completes their collection!', player })}</b>
}
