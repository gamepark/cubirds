import { getGameView, MaterialMove } from '@gamepark/rules-api'
import { sample, sum } from 'es-toolkit'
import { describe, expect, it } from 'vitest'
import { CuBirdsBot } from '../bot/CuBirdsBot'
import { CuBirdsRules } from '../CuBirdsRules'
import { CuBirdsSetup } from '../CuBirdsSetup'
import * as bundle from '../index'
import { playBots, Player } from './playBots'

const copy = (game: CuBirdsRules['game']): CuBirdsRules['game'] => JSON.parse(JSON.stringify(game))

type CreatePlayer = (player: number) => Player

const bot: CreatePlayer = (player) => new CuBirdsBot(player)
const botWithError =
  (error: number): CreatePlayer =>
  (player) =>
    new CuBirdsBot(player, error)
const randomBot: CreatePlayer = (player) => ({ run: (game) => [sample(new CuBirdsRules(game, { player }).getLegalMoves(player))] as ReturnType<Player['run']> })

/** The bot, with something checked around each of its answers */
const watch =
  (check: (game: Parameters<Player['run']>[0], answer: () => ReturnType<Player['run']>) => ReturnType<Player['run']>): CreatePlayer =>
  (player) => ({ run: (game) => check(game, () => bot(player).run(game)) })

const hasWon = (rules: CuBirdsRules, player: number) => rules.players.every((other) => rules.rankPlayers(player, other) <= 0)

/** The share of the games won by the bot, that changes seat */
const measure = (other: CreatePlayer, games: number) => {
  const wins = Array.from({ length: games }, (_, i) => {
    const seat = (i % 2) + 1
    const { rules } = playBots(seat === 1 ? [bot, other] : [other, bot])
    return hasWon(rules, seat) ? 1 : 0
  })
  return sum(wins) / games
}

describe('The bot', () => {
  it('is in the bundle of the rules, as the class that the platform looks for', () => {
    const [name] = Object.keys(bundle).filter((key) => key.endsWith('Bot'))
    expect(name).toBe('CuBirdsBot')
    expect(new bundle.CuBirdsBot(1).run).toBeTypeOf('function')
  })

  it.each([2, 3, 4, 5])(
    'ends a game with %i players, with only what each player sees',
    (players) => {
      for (let i = 0; i < 6; i++) expect(playBots(Array(players).fill(bot)).rules.isOver()).toBe(true)
    },
    60000
  )

  it('never changes the game it is given', () => {
    const checked = watch((game, answer) => {
      const before = JSON.stringify(game)
      const moves = answer()
      expect(JSON.stringify(game)).toBe(before)
      return moves
    })
    playBots([checked, checked])
  }, 60000)

  it('plays the same with the whole state, that the server gives it: what is hidden changes nothing', () => {
    const rules = new CuBirdsRules(new CuBirdsSetup().setup({ players: 3 }))
    for (let i = 0; i < 40 && !rules.isOver(); i++) {
      const player = rules.game.rule!.player!
      const [move] = new CuBirdsBot(player, 0).run(copy(rules.game))
      expect(new CuBirdsBot(player, 0).run(copy(getGameView(rules, player)))).toEqual([move])
      const queue: MaterialMove[] = [move]
      while (queue.length) queue.unshift(...rules.play(rules.randomize(queue.shift()!, player)))
    }
  })

  it('beats a player at random', () => {
    expect(measure(randomBot, 60)).toBeGreaterThan(0.85)
  }, 60000)

  it.each([0, 1])(
    'is as strong as expected against a bot with an error of %d',
    (error) => {
      expect(measure(botWithError(error), 80)).toBeGreaterThan(error ? 0.4 : 0.25)
    },
    60000
  )

  it('answers at once', () => {
    const times: number[] = []
    const timed = watch((_, answer) => {
      const start = performance.now()
      const moves = answer()
      times.push(performance.now() - start)
      return moves
    })
    playBots([timed, timed, timed, timed, timed])
    expect(Math.max(...times)).toBeLessThan(250)
  }, 60000)
})
