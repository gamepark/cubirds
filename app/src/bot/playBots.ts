import { CuBirdsRules } from '@gamepark/cubirds/CuBirdsRules'
import { CuBirdsSetup } from '@gamepark/cubirds/CuBirdsSetup'
import { getGameView, MaterialMove } from '@gamepark/rules-api'
import { createBot } from './cubirdsBot'

type Bot = ReturnType<typeof createBot>

/** For the tests: a whole game between bots, one per seat, each one with only what its player sees */
export const playBots = async (bots: Bot[], onTurn?: (rules: CuBirdsRules, player: number, moves: number) => void) => {
  const rules = new CuBirdsRules(new CuBirdsSetup().setup({ players: bots.length }))
  let moves = 0
  while (!rules.isOver()) {
    const player = rules.game.rule!.player!
    onTurn?.(rules, player, moves)
    moves++
    const [choice] = await bots[player - 1](JSON.parse(JSON.stringify(getGameView(rules, player))), player)
    if (!choice || moves > 5000) throw new Error(`Player ${player} is stuck in ${JSON.stringify(rules.game.rule)}`)
    const queue: MaterialMove[] = [choice]
    while (queue.length) queue.unshift(...rules.play(rules.randomize(queue.shift()!, player)))
  }
  return { rules, moves }
}
