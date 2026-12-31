import { LocationType } from '@gamepark/cubirds/material/LocationType'
import { MaterialType } from '@gamepark/cubirds/material/MaterialType'
import { PlayerId } from '@gamepark/cubirds/PlayerId'
import { CustomMoveType } from '@gamepark/cubirds/rules/CustomMoveType'
import { RuleId } from '@gamepark/cubirds/rules/RuleId'
import { useAnimations, useLegalMoves } from '@gamepark/react-game'
import { isCustomMoveType, isMoveItemsAtOnce, MaterialMove } from '@gamepark/rules-api'
import { useTranslation } from 'react-i18next'
import { useTurn } from '../headers/useTurn'

type Move = MaterialMove<PlayerId, MaterialType, LocationType>

export type Action = {
  move: Move
  label: string
  /** What the player is expected to do. The others decline */
  isMain: boolean
  /** In seconds: when it is played alone */
  auto?: number
}

/** In seconds: without any possible flock, or once it is done, there is nothing left to decide. There is still time to undo. In the tutorial, it only starts once the text is closed */
const autoEndDelay = 8

/** The choices of my turn that are not made on a card. None while the birds move: a move could already be on its way */
export const useActions = (): Action[] => {
  const { t } = useTranslation()
  const { rules, isMine } = useTurn()
  const isMoving = useAnimations().length > 0
  const moves = useLegalMoves<Move>()
  if (!rules || !isMine || isMoving) return []
  const birds = moves.find(isMoveItemsAtOnce)
  const end = moves.find(isCustomMoveType(CustomMoveType.EndTurn))
  switch (rules.game.rule?.id) {
    case RuleId.DrawCards: {
      // The draw pile is empty: the discard pile is shuffled first
      const draw = birds ?? moves.find(isCustomMoveType(CustomMoveType.DrawCards))
      const decline = moves.find(isCustomMoveType(CustomMoveType.DeclineCards))
      return [
        ...(draw ? [{ move: draw, label: t('action.draw', 'Draw 2 cards'), isMain: true }] : []),
        ...(decline ? [{ move: decline, label: t('action.decline', 'Do not draw'), isMain: false }] : [])
      ]
    }
    case RuleId.CompleteFlock:
      // The flocks have their own buttons, over the birds of the hand
      return end ? [{ move: end, label: t('action.end', 'End the turn'), isMain: !birds, auto: birds ? undefined : autoEndDelay }] : []
    case RuleId.EndTurn:
      return end ? [{ move: end, label: t('action.end', 'End the turn'), isMain: true, auto: autoEndDelay }] : []
    default:
      return []
  }
}
