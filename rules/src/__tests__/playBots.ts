import { getGameView, MaterialMove } from '@gamepark/rules-api'
import { CuBirdsBot } from '../bot/CuBirdsBot'
import { CuBirdsRules } from '../CuBirdsRules'
import { CuBirdsSetup } from '../CuBirdsSetup'

export type Player = Pick<CuBirdsBot, 'run'>

/** A whole game between bots, one per seat, each one with only what its player sees */
export const playBots = (createPlayers: ((player: number) => Player)[]) => {
  const rules = new CuBirdsRules(new CuBirdsSetup().setup({ players: createPlayers.length }))
  const players = createPlayers.map((create, index) => create(index + 1))
  let moves = 0
  while (!rules.isOver()) {
    const player = rules.game.rule!.player!
    moves++
    const [choice] = players[player - 1].run(JSON.parse(JSON.stringify(getGameView(rules, player))))
    if (!choice || moves > 5000) throw new Error(`Player ${player} is stuck in ${JSON.stringify(rules.game.rule)}`)
    const queue: MaterialMove[] = [choice]
    while (queue.length) queue.unshift(...rules.play(rules.randomize(queue.shift()!, player)))
  }
  return { rules, moves }
}
