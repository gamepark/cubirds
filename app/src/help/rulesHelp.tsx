import { RuleId } from '@gamepark/cubirds/rules/RuleId'
import { ComponentType } from 'react'
import { CollectionHelp } from './CollectionHelp'
import { getCollectionTopic } from './openHelp'
import { TurnHelp } from './TurnHelp'

/** The rules of a turn, behind the button of the header, and the collection of each player, behind their panel */
export const rulesHelp: Record<number, ComponentType<{ close: () => void }>> = {
  [RuleId.LayBirds]: TurnHelp,
  [RuleId.DrawCards]: TurnHelp,
  [RuleId.CompleteFlock]: TurnHelp,
  [RuleId.EndTurn]: TurnHelp,
  ...Object.fromEntries([1, 2, 3, 4, 5].map((player) => [getCollectionTopic(player), () => <CollectionHelp player={player} />]))
}
