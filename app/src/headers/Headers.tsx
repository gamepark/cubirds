import { RuleId } from '@gamepark/cubirds/rules/RuleId'
import { ComponentType } from 'react'
import { EndRoundHeader, NewRoundHeader, RefillRowHeader } from './AutomaticHeaders'
import { CompleteFlockHeader } from './CompleteFlockHeader'
import { DrawCardsHeader } from './DrawCardsHeader'
import { EndTurnHeader } from './EndTurnHeader'
import { LayBirdsHeader } from './LayBirdsHeader'

export const Headers: Record<RuleId, ComponentType> = {
  [RuleId.LayBirds]: LayBirdsHeader,
  [RuleId.RefillRow]: RefillRowHeader,
  [RuleId.DrawCards]: DrawCardsHeader,
  [RuleId.CompleteFlock]: CompleteFlockHeader,
  [RuleId.EndTurn]: EndTurnHeader,
  [RuleId.EndRound]: EndRoundHeader,
  [RuleId.NewRound]: NewRoundHeader
}
