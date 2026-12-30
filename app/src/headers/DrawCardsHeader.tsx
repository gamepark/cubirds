import { useTranslation } from 'react-i18next'
import { useTurn } from './useTurn'

export const DrawCardsHeader = () => {
  const { t } = useTranslation()
  const { player, isMine } = useTurn()
  if (!isMine) return <>{t('header.draw.player', { defaultValue: '{player} took no bird and may draw 2 cards', player })}</>
  return <>{t('header.draw.you', 'No bird taken')}</>
}
