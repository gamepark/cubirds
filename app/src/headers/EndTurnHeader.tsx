import { useTranslation } from 'react-i18next'
import { useTurn } from './useTurn'

export const EndTurnHeader = () => {
  const { t } = useTranslation()
  const { player, isMine } = useTurn()
  if (!isMine) return <>{t('header.end.player', { defaultValue: '{player} completed a flock', player })}</>
  return <>{t('header.end.you', 'Flock completed!')}</>
}
