import { BirdCard, getSpecies } from '@gamepark/cubirds/material/BirdCard'
import { CuBirdsRules } from '@gamepark/cubirds/CuBirdsRules'
import { LocationType } from '@gamepark/cubirds/material/LocationType'
import { MaterialType } from '@gamepark/cubirds/material/MaterialType'
import { Species } from '@gamepark/cubirds/material/Species'
import { PlayerId } from '@gamepark/cubirds/PlayerId'
import { MaterialFocus } from '@gamepark/react-game'
import { me, opponent } from './TutorialSetup'
import { Game } from './tutorialMoves'

type BirdFocus = MaterialFocus<PlayerId, MaterialType, LocationType>

/** What is drawn on the table without being a card. The framework only darkens the cards: the rest follows with useDimmed */
export type TablePart = 'myPanel' | 'opponentPanel' | 'myHand' | 'drawPile' | 'discardPile'

type Shown = {
  parts?: TablePart[]
  rows?: number[]
  /** All my hand, or a single species of it */
  hand?: Species | 'all'
  drawPile?: boolean
}

/** The framework gives the focus of the step to the table as it is: the parts go with it */
export type TutorialFocus = Partial<BirdFocus> & { parts: TablePart[] }

export const getLitParts = (focus?: MaterialFocus) => (focus as Partial<TutorialFocus> | undefined)?.parts

/** Under the smallest zoom: the whole table */
const wholeTable = 0.1

/** The cards and the parts that the text is about, on the whole table */
export const show =
  ({ parts = [], rows = [], hand, drawPile }: Shown) =>
  (game: Game): TutorialFocus => {
    const cards = new CuBirdsRules(game).material(MaterialType.BirdCard)
    const myHand = cards.location(LocationType.Hand).player(me)
    return {
      materials: [
        cards.location(LocationType.Row).locationId<number>((row) => rows.includes(row)),
        ...(hand === 'all' ? [myHand] : []),
        ...(typeof hand === 'number' ? [myHand.id<BirdCard>((id) => getSpecies(id) === hand)] : []),
        ...(drawPile ? [cards.location(LocationType.DrawPile)] : [])
      ],
      parts,
      scale: wholeTable
    }
  }

/** The numbers printed on a bird of my hand: on the last one, that no other card covers */
export const showNumbers =
  (species: Species) =>
  (game: Game): TutorialFocus => {
    const birds = new CuBirdsRules(game)
      .material(MaterialType.BirdCard)
      .location(LocationType.Hand)
      .player(me)
      .id<BirdCard>((id) => getSpecies(id) === species)
      .sort((item) => -(item.id as BirdCard))
    return {
      locations: [{ type: LocationType.FlockNumbers, parent: birds.getIndex() }],
      margin: { top: 40, bottom: 8, left: 20, right: 20 },
      parts: []
    }
  }

export const getPanelPart = (player: PlayerId): TablePart => (player === opponent ? 'opponentPanel' : 'myPanel')
