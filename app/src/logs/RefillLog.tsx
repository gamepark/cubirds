import { FC } from 'react'
import { useTranslation } from 'react-i18next'
import { getRefill } from './getRefill'
import { BirdsBySpecies, LogLine } from './LogLine'
import { LogProps } from './logTypes'

/** The row had a single species left: all the cards that completed it, in a single line */
export const RefillLog: FC<LogProps> = ({ context }) => {
  const { t } = useTranslation()
  return (
    <LogLine>
      {t('log.refill', 'Row completed with')}
      <BirdsBySpecies cards={getRefill(context)} />
    </LogLine>
  )
}
