// @vitest-environment node
import { CuBirdsRules } from '@gamepark/cubirds/CuBirdsRules'
import { CollectionHelper } from '@gamepark/cubirds/helpers/CollectionHelper'
import { HandHelper } from '@gamepark/cubirds/helpers/HandHelper'
import { RowHelper } from '@gamepark/cubirds/helpers/RowHelper'
import { LocationType } from '@gamepark/cubirds/material/LocationType'
import { MaterialType } from '@gamepark/cubirds/material/MaterialType'
import { Species } from '@gamepark/cubirds/material/Species'
import { RuleId } from '@gamepark/cubirds/rules/RuleId'
import { wrapRulesWithTutorial } from '@gamepark/react-game/dist/components/tutorial/TutorialRulesWrapper'
import { applyAutomaticMoves, MoveKind, playAction } from '@gamepark/rules-api'
import { describe, expect, it, vi } from 'vitest'
import { Tutorial } from './Tutorial'
import { me, opponent } from './TutorialSetup'

// The whole framework reads the browser when it is imported: only the tutorial is needed here
vi.mock('@gamepark/react-game', () => import('@gamepark/react-game/dist/components/tutorial/MaterialTutorial'))
vi.mock('./TutorialText', () => ({ TutorialText: () => null }))

const { Owl, Toucan, Duck, ReedWarbler, Robin } = Species

const tutorial = new Tutorial()
wrapRulesWithTutorial(tutorial, CuBirdsRules)

const newTutorial = () => {
  const [game] = tutorial.setupTutorial()
  const rules = new CuBirdsRules(game)
  applyAutomaticMoves(rules)
  return rules
}

/** The name of a text, from the popup of its step */
const getTextName = (rules: CuBirdsRules) => {
  const text = tutorial.steps[rules.game.tutorial!.step].popup?.text((() => '') as never, rules.game)
  return (text as { props: { name: string } } | undefined)?.props.name
}

/** Plays the whole script as the player and the opponent do, and calls back with the name of each text when it is on screen */
const playScript = (onText: (name: string, rules: CuBirdsRules) => void = () => {}) => {
  const rules = newTutorial()
  for (let count = 0; rules.game.tutorial!.step < tutorial.steps.length; count++) {
    expect(count, 'the script never ends').toBeLessThan(100)
    const step = rules.game.tutorial!.step
    const name = getTextName(rules)
    if (name) onText(name, rules)

    const player = tutorial.steps[step].move?.player ?? me
    const moves = rules.getLegalMoves(player)
    const gameMoves = moves.filter((move) => move.kind !== MoveKind.LocalMove)
    expect(moves.length, `nothing to play at step ${step}`).toBeGreaterThan(0)
    expect(gameMoves.length, `more than one move at step ${step}`).toBeLessThanOrEqual(1)
    playAction(rules, gameMoves[0] ?? moves[0], player)
  }
  return rules
}

const getHand = (rules: CuBirdsRules, player = me) => new HandHelper(rules, player)
const getCollection = (rules: CuBirdsRules) => new CollectionHelper(rules, me)

describe('Tutorial', () => {
  it('has all the cards of the game, wherever they are', () => {
    const cards = newTutorial().material(MaterialType.BirdCard)
    expect(new Set(cards.getItems().map((item) => item.id)).size).toBe(110)
    expect(cards.location(LocationType.DrawPile)).toHaveLength(110 - 12 - 16 - 2)
  })

  it('shows the numbers of the Toucan that no other card covers', () => {
    for (let i = 0; i < 40; i++) {
      playScript((name, rules) => {
        if (name !== 'flock.numbers') return
        const focus = tutorial.steps[rules.game.tutorial!.step].focus!(rules.game, {} as never)
        expect(focus.locations![0].parent).toBe(getHand(rules).getBirds(Toucan).getIndexes().at(-1))
      })
    }
  })

  it('is played to its end whatever the draw pile, then the game goes on', () => {
    for (let i = 0; i < 40; i++) {
      const rules = playScript()
      expect(rules.game.rule).toMatchObject({ id: RuleId.LayBirds, player: me })
      expect(getHand(rules).cards).toHaveLength(8)
      expect(getHand(rules, opponent).cards).toHaveLength(8)
      expect(rules.getLegalMoves(me).length).toBeGreaterThan(1)
    }
  })

  it('says what is on the table', () => {
    const texts: string[] = []
    const checks: Record<string, (rules: CuBirdsRules) => void> = {
      flock: (rules) => expect(getHand(rules).counts[Toucan]).toBe(3),
      end: (rules) => expect(getCollection(rules).count(Toucan)).toBe(1),
      draw: (rules) => expect(rules.game.rule?.id).toBe(RuleId.DrawCards),
      'flock.owls': (rules) => expect(getHand(rules).counts[Owl]).toBe(4),
      'end.owls': (rules) => {
        expect(getCollection(rules).species).toEqual([Owl, Toucan, Robin])
        expect(getCollection(rules).count(Owl)).toBe(2)
      },
      refill: (rules) => {
        expect(rules.game.rule?.id).toBe(RuleId.RefillRow)
        expect(new RowHelper(rules, 3).species).toEqual([ReedWarbler])
      },
      'lay.duck': (rules) => {
        expect(getHand(rules).counts).toEqual({ [Duck]: 1 })
        expect(new RowHelper(rules, 3).species).toEqual([ReedWarbler, Robin])
      },
      decline: (rules) => expect(getHand(rules).cards).toHaveLength(0),
      round: (rules) => {
        expect(rules.game.rule?.id).toBe(RuleId.NewRound)
        expect(getHand(rules, opponent).cards).toHaveLength(0)
      },
      free: (rules) => expect(getHand(rules).cards).toHaveLength(8)
    }
    playScript((name, rules) => {
      texts.push(name)
      checks[name]?.(rules)
    })
    expect(texts).toHaveLength(22)
    expect(new Set(texts).size).toBe(22)
    expect(Object.keys(checks).filter((name) => !texts.includes(name))).toEqual([])
  })
})
