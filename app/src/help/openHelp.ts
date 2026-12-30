import { MaterialType } from '@gamepark/cubirds/material/MaterialType'
import { PlayerId } from '@gamepark/cubirds/PlayerId'
import { HelpHistory, MaterialMoveBuilder } from '@gamepark/rules-api'

const { displayHelp, displayMaterialHelp, displayRulesHelp } = MaterialMoveBuilder

/** Far from the values of RuleId: the header shows a help button for a rule that has a page */
const collectionTopic = 100
export const getCollectionTopic = (player: PlayerId) => collectionTopic + player

/** From another help, the player can go back to it */
export const openCollectionHelp = (player: PlayerId) => displayHelp(displayRulesHelp(getCollectionTopic(player)).helpDisplay, HelpHistory.Keep)
export const openCardHelp = (id: number, index?: number) => displayHelp(displayMaterialHelp(MaterialType.BirdCard, { id }, index).helpDisplay, HelpHistory.Keep)
