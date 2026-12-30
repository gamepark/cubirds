import { PlayerId } from '@gamepark/cubirds/PlayerId'
import { usePlayerId } from '@gamepark/react-game'
import { FC } from 'react'
import { useTranslation } from 'react-i18next'
import { LogLine, LogPlayer } from './LogLine'
import { LogProps } from './logTypes'

/** The player took no bird, and did not want the cards of the draw pile */
export const DeclineLog: FC<LogProps> = ({ context }) => {
  const { t } = useTranslation()
  const me = usePlayerId<PlayerId>()
  const player = context.game.rule!.player!
  return (
    <LogLine>
      {player === me ? <b>{t('log.decline.you', 'You draw no card')}</b> : <LogPlayer player={player} />}
      {player !== me && t('log.decline', 'draws no card')}
    </LogLine>
  )
}
