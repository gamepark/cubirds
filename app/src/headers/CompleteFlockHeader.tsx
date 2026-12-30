import { HandHelper } from '@gamepark/cubirds/helpers/HandHelper'
import { LocationType } from '@gamepark/cubirds/material/LocationType'
import { MaterialType } from '@gamepark/cubirds/material/MaterialType'
import { useAnimations } from '@gamepark/react-game'
import { useTranslation } from 'react-i18next'
import { useTurn } from './useTurn'

export const CompleteFlockHeader = () => {
  const { t } = useTranslation()
  const { rules, me, player, isMine } = useTurn()
  const isMoving = useAnimations().length > 0
  if (rules?.material(MaterialType.BirdCard).location(LocationType.Flock).length) return <>{t('header.flock.flying', { defaultValue: 'Flock!' })}</>
  if (!isMine) return <>{t('header.flock.player', { defaultValue: '{player} may complete a flock', player })}</>
  if (isMoving) return <>{t('header.flock.wait', 'Your turn: flock')}</>
  // Not from the legal moves: the tutorial has none while a text is read
  const hasFlock = new HandHelper(rules!, me!).flocks.length > 0
  return <>{hasFlock ? t('header.flock.you', 'Complete a flock?') : t('header.flock.none', 'No flock possible')}</>
}
