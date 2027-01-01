import { CuBirdsRules } from '@gamepark/cubirds/CuBirdsRules'
import { PlayerId } from '@gamepark/cubirds/PlayerId'

/** The players that nobody beats: several ones when they have as many birds */
export const getWinners = (rules: CuBirdsRules): PlayerId[] =>
  rules.players.filter((player) => rules.players.every((other) => rules.rankPlayers(player, other) <= 0))
