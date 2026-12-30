import { css } from '@emotion/react'
import { LocationType } from '@gamepark/cubirds/material/LocationType'
import { MaterialType } from '@gamepark/cubirds/material/MaterialType'
import { PlayerId } from '@gamepark/cubirds/PlayerId'
import { RuleId } from '@gamepark/cubirds/rules/RuleId'
import { LogDescription, MoveComponentContext, MovePlayedLogDescription } from '@gamepark/react-game'
import { isMoveItemsAtOnce, isStartRule, MaterialGame, MaterialMove } from '@gamepark/rules-api'
import { cloud, getPlayerColor, mist, navy } from '../theme/colors'
import { DrawLog } from './DrawLog'
import { FlockLog } from './FlockLog'
import { LayBirdsLog } from './LayBirdsLog'
import { NewRoundLog } from './NewRoundLog'

type Move = MaterialMove<PlayerId, MaterialType, LocationType>
type Game = MaterialGame<PlayerId, MaterialType, LocationType>

/** A line for the birds that are laid and taken, one for a flock, one for the cards that are drawn, and a title for each round */
export class CuBirdsLogs implements LogDescription<Move, PlayerId, Game> {
  getMovePlayedLogDescription(move: Move, { game }: MoveComponentContext<Move, PlayerId, Game>): MovePlayedLogDescription<Move, PlayerId> | undefined {
    if (isStartRule(move) && move.id === RuleId.EndRound) return { Component: NewRoundLog, css: titleCss, liveCss: true }
    if (!isMoveItemsAtOnce(move)) return
    const player = game.rule?.player
    if (player === undefined) return
    const line = { player, css: getLineCss(player), liveCss: true }
    if (game.rule?.id === RuleId.LayBirds && move.location.type === LocationType.Row) return { Component: LayBirdsLog, ...line }
    if (game.rule?.id === RuleId.DrawCards && move.location.type === LocationType.Hand) return { Component: DrawLog, ...line }
    if (move.location.type === LocationType.Flock) return { Component: FlockLog, ...line }
    return
  }
}

const barCss = css`
  margin: 0 0 0.25em;
  border-radius: 0.6em;
  line-height: 1.25;
`

const getLineCss = (player: PlayerId) => [
  barCss,
  css`
    border-left: 0.3em solid ${getPlayerColor(player)};
    background: ${cloud};
    color: ${navy};
  `
]

const titleCss = [
  barCss,
  css`
    justify-content: center;
    padding: 0.2em 0.8em;
    background: ${mist};
    color: ${navy};
  `
]
