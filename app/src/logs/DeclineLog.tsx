import { FC } from 'react'
import { useTranslation } from 'react-i18next'
import { LogLine, LogPlayer } from './LogLine'
import { LogProps } from './logTypes'

/** The player took no bird, and did not want the cards of the draw pile */
export const DeclineLog: FC<LogProps> = ({ context }) => {
  const { t } = useTranslation()
  return (
    <LogLine>
      <LogPlayer player={context.game.rule!.player!} />
      {t('log.decline', 'draws no card')}
    </LogLine>
  )
}
