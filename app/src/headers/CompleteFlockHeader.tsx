import { LocationType } from '@gamepark/cubirds/material/LocationType'
import { MaterialType } from '@gamepark/cubirds/material/MaterialType'
import { useAnimations, useLegalMoves } from '@gamepark/react-game'
import { isMoveItemsAtOnce } from '@gamepark/rules-api'
import { useTranslation } from 'react-i18next'
import { useTurn } from './useTurn'

export const CompleteFlockHeader = () => {
  const { t } = useTranslation()
  const { rules, player, isMine } = useTurn()
  const isMoving = useAnimations().length > 0
  const flocks = useLegalMoves(isMoveItemsAtOnce)
  if (rules?.material(MaterialType.BirdCard).location(LocationType.Flock).length) return <>{t('header.flock.flying', { defaultValue: 'Flock!' })}</>
  if (!isMine) return <>{t('header.flock.player', { defaultValue: '{player} may complete a flock', player })}</>
  // Until the birds have landed, the legal moves are not known
  if (isMoving) return <>{t('header.flock.wait', 'Your turn: flock')}</>
  return <>{flocks.length ? t('header.flock.you', 'Complete a flock?') : t('header.flock.none', 'No flock possible')}</>
}
