import { CuBirdsRules } from '@gamepark/cubirds/CuBirdsRules'
import { PlayerId } from '@gamepark/cubirds/PlayerId'
import { usePlayerId, usePlayerName, useRules } from '@gamepark/react-game'

/** Whose turn it is: never read from the legal moves, that are empty while the pieces move */
export const useTurn = () => {
  const rules = useRules<CuBirdsRules>()
  const me = usePlayerId<PlayerId>()
  const active = rules?.game.rule?.player
  const player = usePlayerName(active)
  return { rules, me, player, isMine: active !== undefined && active === me }
}
