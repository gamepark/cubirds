import { getGameView, getMoveView, MaterialGame } from '@gamepark/rules-api'
import { sample } from 'es-toolkit'
import { isEqual } from 'es-toolkit/compat'
import { describe, expect, it } from 'vitest'
import { CuBirdsRules } from '../CuBirdsRules'
import { LocationType } from '../material/LocationType'
import { MaterialType } from '../material/MaterialType'
import { getBirds, Move, newGame } from './testGame'

const clone = <T>(o: T): T => JSON.parse(JSON.stringify(o))

const checkTable = (rules: CuBirdsRules) => {
  const cards = rules.material(MaterialType.BirdCard)
  if (cards.length !== 110) throw new Error(`${cards.length} cards`)
  for (const id of [1, 2, 3, 4]) {
    const row = getBirds(rules, LocationType.Row, { id })
    const xs = cards.location(LocationType.Row).locationId(id).getItems().map((item) => item.location.x!).sort((a, b) => a - b)
    if (!isEqual(xs, xs.map((_, i) => i))) throw new Error(`Row ${id} has places ${xs}`)
    // The birds of a species always stay together: the closest one is never ambiguous
    const groups = row.filter((bird, i) => bird !== row[i - 1])
    if (new Set(groups).size !== groups.length) throw new Error(`Row ${id} is split: ${row}`)
  }
}

/** A game at random, as the server and the screen of each player play it: each screen always shows what the server says it sees */
const playGame = (count: number, withScreens: boolean) => {
  const rules = newGame(count)
  const { players } = rules
  const screens = withScreens ? players.map((player) => new CuBirdsRules(clone(getGameView(rules, player)), { player })) : []
  let ply = 0
  for (; !rules.isOver(); ply++) {
    if (ply > 20000) throw new Error('The game does not end')
    const active = players.filter((player) => rules.getLegalMoves(player).length)
    if (active.length !== 1) throw new Error(`${active.length} players can play in rule ${JSON.stringify(rules.game.rule)}`)
    const [player] = active
    const queue: Move[] = [sample(rules.getLegalMoves(player))]
    while (queue.length) {
      const move = rules.randomize(queue.shift()!, player)
      const views = screens.map((_, index) => clone(getMoveView(rules, clone(move), players[index])))
      const consequences = rules.play(clone(move)) as Move[]
      screens.forEach((screen, index) => screen.play(views[index] as Move))
      queue.unshift(...consequences)
    }
    checkTable(rules)
    screens.forEach((screen, index) => {
      const server = clone(getGameView(rules, players[index])) as MaterialGame
      if (!isEqual(server.items, clone(screen.game.items)) || !isEqual(server.memory, clone(screen.game.memory))) {
        throw new Error(`Screen of ${players[index]} differs at ply ${ply}, rule ${JSON.stringify(server.rule)}`)
      }
    })
  }
  return { rules, ply }
}

describe('Games at random', () => {
  it.each([2, 3, 4, 5])('end with %i players', (players) => {
    for (let i = 0; i < 40; i++) expect(playGame(players, false).rules.isOver()).toBe(true)
  }, 120000)

  it.each([2, 5])('are the same on every screen with %i players', (players) => {
    for (let i = 0; i < 4; i++) expect(playGame(players, true).rules.isOver()).toBe(true)
  }, 120000)
})
