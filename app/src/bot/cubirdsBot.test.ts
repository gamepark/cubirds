import { CuBirdsRules } from '@gamepark/cubirds/CuBirdsRules'
import { Memory } from '@gamepark/cubirds/rules/Memory'
import { getLegalMoves } from './legalMoves'
import { sample, sum } from 'es-toolkit'
import { describe, expect, it } from 'vitest'
import { createBot, cubirdsBot } from './cubirdsBot'
import { playBots } from './playBots'

const hasWon = (rules: CuBirdsRules, player: number) => rules.players.every((other) => rules.rankPlayers(player, other) <= 0)
const randomBot: typeof cubirdsBot = (game, player) => Promise.resolve([sample(getLegalMoves(new CuBirdsRules(game, { player }), player))])

/** The share of the games won by the bot, that changes seat, and the length of the games */
const measure = async (bot: typeof cubirdsBot, other: typeof cubirdsBot, games: number) => {
  const wins: number[] = []
  const lengths: number[] = []
  const rounds: number[] = []
  for (let i = 0; i < games; i++) {
    const seat = (i % 2) + 1
    const { rules, moves } = await playBots(seat === 1 ? [bot, other] : [other, bot])
    wins.push(hasWon(rules, seat) ? 1 : 0)
    lengths.push(moves)
    rounds.push(rules.remind<number>(Memory.Round))
  }
  return { wins: sum(wins) / games, moves: sum(lengths) / games, rounds: sum(rounds) / games }
}

describe('The bot', () => {
  it.each([2, 3, 4, 5])('ends a game with %i players, with only what each player sees', async (players) => {
    for (let i = 0; i < 6; i++) {
      const { rules } = await playBots(Array(players).fill(cubirdsBot))
      expect(rules.isOver()).toBe(true)
    }
  }, 60000)

  it('never changes the game it is given', async () => {
    const checked: typeof cubirdsBot = async (game, player) => {
      const before = JSON.stringify(game)
      const moves = await cubirdsBot(game, player)
      expect(JSON.stringify(game)).toBe(before)
      return moves
    }
    await playBots([checked, checked])
  }, 60000)

  it('beats a player at random', async () => {
    const result = await measure(cubirdsBot, randomBot, 60)
    console.log('against random', result)
    expect(result.wins).toBeGreaterThan(0.85)
  }, 60000)

  it.each([0, 1])('is as strong as expected against a bot with an error of %d', async (error) => {
    const result = await measure(cubirdsBot, createBot(error), 80)
    console.log(`against an error of ${error}`, result)
    expect(result.wins).toBeGreaterThan(error ? 0.4 : 0.25)
  }, 60000)

  it('answers at once', async () => {
    const times: number[] = []
    const timed: typeof cubirdsBot = async (game, player) => {
      const start = performance.now()
      const moves = await cubirdsBot(game, player)
      times.push(performance.now() - start)
      return moves
    }
    await playBots([timed, timed, timed, timed, timed])
    console.log('slowest answer', Math.max(...times).toFixed(1), 'ms')
    expect(Math.max(...times)).toBeLessThan(250)
  }, 60000)
})
