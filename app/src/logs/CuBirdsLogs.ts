import { LocationType } from '@gamepark/cubirds/material/LocationType'
import { PlayerId } from '@gamepark/cubirds/PlayerId'
import { CustomMoveType } from '@gamepark/cubirds/rules/CustomMoveType'
import { RuleId } from '@gamepark/cubirds/rules/RuleId'
import { LogDescription, MovePlayedLogDescription } from '@gamepark/react-game'
import { isCustomMoveType, isEndGame, isMoveItemsAtOnce, isStartRule } from '@gamepark/rules-api'
import { DeclineLog } from './DeclineLog'
import { DrawLog } from './DrawLog'
import { EndLog } from './EndLog'
import { flockCss, getActionCss, stepCss, titleCss } from './entryCss'
import { FlockLog } from './FlockLog'
import { getRefill } from './getRefill'
import { LayBirdsLog } from './LayBirdsLog'
import { Game, LogContext, Move } from './logTypes'
import { NewRoundLog } from './NewRoundLog'
import { RefillLog } from './RefillLog'

type Entry = MovePlayedLogDescription<Move, PlayerId>

/** What each player does, under it what the game does by itself, and a band when a round or the game ends */
export class CuBirdsLogs implements LogDescription<Move, PlayerId, Game> {
  getMovePlayedLogDescription(move: Move, context: LogContext): Entry | undefined {
    const entry = this.getTitle(move) ?? this.getStep(move, context) ?? this.getAction(move, context)
    return entry && { ...entry, liveCss: true }
  }

  private getTitle(move: Move): Entry | undefined {
    if (isEndGame(move)) return { Component: EndLog, css: titleCss }
    if (isStartRule(move) && move.id === RuleId.EndRound) return { Component: NewRoundLog, css: titleCss }
    return
  }

  private getStep(move: Move, context: LogContext): Entry | undefined {
    const isRefilled = isStartRule(move) && move.id === RuleId.CompleteFlock && context.game.rule?.id === RuleId.RefillRow
    if (isRefilled && getRefill(context).length) return { Component: RefillLog, depth: 1, css: stepCss }
    return
  }

  private getAction(move: Move, { game }: LogContext): Entry | undefined {
    const player = game.rule?.player
    if (player === undefined) return

    const action = { player, css: getActionCss(player) }
    if (isCustomMoveType(CustomMoveType.DeclineCards)(move)) return { Component: DeclineLog, ...action }
    if (!isMoveItemsAtOnce(move)) return

    const { type } = move.location
    if (type === LocationType.Flock) return { Component: FlockLog, player, css: [getActionCss(player), flockCss] }
    if (type === LocationType.Row && game.rule?.id === RuleId.LayBirds) return { Component: LayBirdsLog, ...action }
    if (type === LocationType.Hand && game.rule?.id === RuleId.DrawCards) return { Component: DrawLog, ...action }
    return
  }
}
