import { PlayerId } from '@gamepark/cubirds/PlayerId'
import { getPanelRect, getTableLayout } from './TableLayout'

/** The place of the panel of a player: mine is the first, then the ones who play after me */
export const getPlayerPanel = (players: PlayerId[], player: PlayerId, me?: PlayerId) => {
  const first = me === undefined ? 0 : Math.max(0, players.indexOf(me))
  return getPanelRect((players.indexOf(player) - first + players.length) % players.length, players.length, getTableLayout())
}
