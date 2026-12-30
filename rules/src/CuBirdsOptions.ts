import { OptionsSpecV2 } from '@gamepark/rules-api'
import { PlayerId } from './PlayerId'

/** The game has neither variant nor expansion, and the players have nothing to choose */
export type CuBirdsOptions = {
  players: number | { id?: PlayerId }[]
}

export const CuBirdsOptionsSpecV2: OptionsSpecV2 = {
  specVersion: 2,
  players: { min: 2, max: 5 }
}
