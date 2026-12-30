import { CuBirdsRules } from '@gamepark/cubirds/CuBirdsRules'
import { useRules } from '@gamepark/react-game'
import { FC } from 'react'
import { PlayerPanel } from './PlayerPanel'

export const Panels: FC = () => {
  const rules = useRules<CuBirdsRules>()
  return rules?.players.map((player) => <PlayerPanel key={player} player={player} />)
}
