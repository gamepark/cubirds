import { DevToolEntry } from '@gamepark/react-game'
import { FC } from 'react'

/** Development only: loads a state of app/test-states, out of the public folder not to be deployed, written by the bots, in place of the local game */
const states = [
  { file: 'p2-lay', label: 'Lay birds, 2 players' },
  { file: 'p3-lay', label: 'Lay birds, 3 players' },
  { file: 'p5-lay', label: 'Lay birds, 5 players' },
  { file: 'p3-draw', label: 'Draw or not' },
  { file: 'p3-flock', label: 'Flock' },
  { file: 'p3-over', label: 'End of the game' }
]

/** The one given to GameProvider */
const gameKey = 'cubirds'

const loadState = async (file: string) => {
  const saved = await (await fetch(`/test-states/${file}.json`)).json()
  localStorage.setItem(gameKey, JSON.stringify(saved))
  window.location.href = `?player=${saved.playerId}`
}

export const TestStates: FC = () => (
  <>
    {states.map(({ file, label }) => (
      <DevToolEntry key={file} icon="▶" label={label} desc={file} onClick={() => loadState(file)} />
    ))}
  </>
)
