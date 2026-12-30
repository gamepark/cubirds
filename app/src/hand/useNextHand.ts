import { CuBirdsRules } from '@gamepark/cubirds/CuBirdsRules'
import { LocationType } from '@gamepark/cubirds/material/LocationType'
import { MaterialType } from '@gamepark/cubirds/material/MaterialType'
import { PlayerId } from '@gamepark/cubirds/PlayerId'
import { useAnimations } from '@gamepark/react-game'
import { isMoveItemsAtOnce, MaterialMove } from '@gamepark/rules-api'
import { useMemo } from 'react'

type Move = MaterialMove<PlayerId, MaterialType, LocationType>

/** While birds come in my hand or leave it, the others already move to their next place: the rules after the move, and how long it lasts in seconds */
export const useNextHand = (rules: CuBirdsRules | undefined, me: PlayerId | undefined) => {
  const animation = useAnimations<Move>().find(({ move }) => {
    if (!rules || me === undefined || !isMoveItemsAtOnce(move)) return false
    if (move.location.type === LocationType.Hand) return move.location.player === me
    const location = rules.material(move.itemType).getItem(move.indexes[0])?.location
    return location?.type === LocationType.Hand && location.player === me
  })
  return useMemo(() => {
    if (!rules || !animation) return undefined
    const nextRules = new CuBirdsRules(JSON.parse(JSON.stringify(rules.game)), { player: me })
    nextRules.play(JSON.parse(JSON.stringify(animation.move)))
    return { rules: nextRules, duration: animation.duration }
    // The state does not change during an animation
    // oxlint-disable-next-line react/exhaustive-deps
  }, [animation])
}
