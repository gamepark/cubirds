import { LocationType } from '@gamepark/cubirds/material/LocationType'
import { MaterialType } from '@gamepark/cubirds/material/MaterialType'
import { Side } from '@gamepark/cubirds/material/Row'
import { Species } from '@gamepark/cubirds/material/Species'
import { PlayerId } from '@gamepark/cubirds/PlayerId'
import { MaterialTutorial, TutorialPopup, TutorialStep } from '@gamepark/react-game'
import { isMoveItemType } from '@gamepark/rules-api'
import { show, showNumbers } from './tutorialFocus'
import { isDeclining, isEndingTurn, isFlock, isGivingCards, isLaying, Move } from './tutorialMoves'
import { me, opponent, TutorialSetup } from './TutorialSetup'
import { TutorialText } from './TutorialText'
import { TutorialTextName } from './tutorialTexts'

type Step = TutorialStep<PlayerId, MaterialType, LocationType>
type Place = Pick<TutorialPopup, 'position' | 'size' | 'portrait'>

/** From the center of the screen, in em: never over what the text is about */
const places = {
  middle: {},
  underPanels: { position: { x: -13, y: 0 }, portrait: { position: { y: 5 } } },
  overRows: { position: { x: -10, y: -24 }, portrait: { position: { y: -20 } } },
  underRows: { position: { x: -10, y: 12 }, portrait: { position: { y: 15 } } },
  besideRows: { position: { x: 39, y: 6 }, size: { width: 52 }, portrait: { position: { y: 25 } } },
  overHand: { position: { x: -10, y: 4 }, portrait: { position: { y: 5 } } }
} satisfies Record<string, Place>

const popup = (name: TutorialTextName, place: keyof typeof places = 'middle'): TutorialPopup => ({
  text: () => <TutorialText name={name} />,
  ...places[place]
})

/** A card of the draw pile that completes a row */
const isRefill = (move: Move) => isMoveItemType(MaterialType.BirdCard)(move) && move.location.type === LocationType.Row

/**
 * My first 3 turns, and the 2 of the opponent, until the second round. Everything is decided: see TutorialSetup.
 * What happens by itself waits for the text that announces it (interrupt), then for its button.
 */
export class Tutorial extends MaterialTutorial<PlayerId, MaterialType, LocationType> {
  version = 1
  options = { players: 2 }
  setup = new TutorialSetup()
  players = [{ id: me }, { id: opponent, name: 'Camille' }]

  steps: Step[] = [
    { popup: popup('welcome') },
    { popup: popup('goal', 'underPanels'), focus: show({ parts: ['myPanel', 'opponentPanel'] }) },
    { popup: popup('collection', 'overHand'), focus: show({ parts: ['myPanel', 'myHand'], hand: 'all' }) },

    // Turn 1: 2 Parrots surround a Toucan, and a small flock
    { popup: popup('lay', 'besideRows'), focus: show({ rows: [1, 2, 3, 4], hand: 'all', parts: ['myHand'] }) },
    { popup: popup('take', 'besideRows'), focus: show({ rows: [1, 2, 3, 4], hand: 'all', parts: ['myHand'] }) },
    {
      popup: popup('lay.parrots', 'underRows'),
      focus: show({ rows: [1], hand: Species.Parrot }),
      move: { filter: isLaying(Species.Parrot, 1, Side.Left) }
    },
    { popup: popup('flock', 'overHand'), focus: show({ hand: Species.Toucan }) },
    { popup: popup('flock.numbers', 'overHand'), focus: showNumbers(Species.Toucan) },
    { popup: popup('flock.toucans', 'overHand'), focus: show({ hand: Species.Toucan }), move: { filter: isFlock } },
    { popup: popup('end', 'underPanels'), focus: show({ parts: ['myPanel', 'discardPile'] }), move: { filter: isEndingTurn } },

    { popup: popup('opponent', 'underRows'), focus: show({ rows: [2], parts: ['opponentPanel'] }) },
    { move: { player: opponent, filter: isLaying(Species.Robin, 2, Side.Left) } },
    { move: { player: opponent, filter: isEndingTurn } },

    // Turn 2: nothing is surrounded, 2 cards are drawn, and a big flock
    {
      popup: popup('lay.magpie', 'overRows'),
      focus: show({ rows: [4], hand: Species.Magpie }),
      move: { filter: isLaying(Species.Magpie, 4, Side.Right) }
    },
    { popup: popup('draw', 'overRows'), focus: show({ rows: [4], drawPile: true, parts: ['drawPile'] }), move: { filter: isGivingCards } },
    { popup: popup('flock.owls', 'overHand'), focus: show({ hand: Species.Owl }), move: { filter: isFlock } },
    { popup: popup('end.owls', 'underPanels'), focus: show({ parts: ['myPanel'] }), move: { filter: isEndingTurn } },

    // A row with a single species is completed
    { popup: popup('opponent.row', 'overRows'), focus: show({ rows: [3], parts: ['opponentPanel'] }) },
    { move: { player: opponent, filter: isLaying(Species.ReedWarbler, 3, Side.Right), interrupt: isRefill } },
    { popup: popup('refill', 'overRows'), focus: show({ rows: [3], drawPile: true, parts: ['drawPile'] }), move: {} },
    { move: { player: opponent, filter: isEndingTurn } },

    // Turn 3: the last card, and the end of the round
    {
      popup: popup('lay.duck', 'underRows'),
      focus: show({ rows: [1], hand: Species.Duck }),
      move: { filter: isLaying(Species.Duck, 1, Side.Right) }
    },
    { popup: popup('decline'), focus: show({ rows: [1], parts: ['opponentPanel', 'myHand'] }), move: { filter: isDeclining, interrupt: isGivingCards } },
    { popup: popup('round', 'besideRows'), focus: show({ rows: [1, 2, 3, 4], parts: ['myPanel', 'opponentPanel'] }), move: {} },

    { popup: popup('help', 'besideRows'), focus: show({ hand: 'all', rows: [1, 2, 3, 4], parts: ['myPanel', 'opponentPanel', 'myHand'] }) },
    { popup: popup('free', 'underPanels'), focus: show({ parts: ['myPanel'] }) }
  ]
}
