import { isCustomMoveType, isMoveItemsAtOnce } from '@gamepark/rules-api'
import { describe, expect, it } from 'vitest'
import { CuBirdsRules } from '../CuBirdsRules'
import { BirdCard, getSpecies } from '../material/BirdCard'
import { HandHelper } from '../helpers/HandHelper'
import { LocationType } from '../material/LocationType'
import { MaterialType } from '../material/MaterialType'
import { Side } from '../material/Row'
import { Species } from '../material/Species'
import { CustomMoveType } from '../rules/CustomMoveType'
import { Memory } from '../rules/Memory'
import { RuleId } from '../rules/RuleId'
import { getBirds, newGame, play, setTable } from './testGame'

const { PinkFlamingo, Owl, Toucan, Duck, Parrot, Magpie, ReedWarbler, Robin } = Species

const lay = (rules: CuBirdsRules, species: Species, row: number, side: Side) => {
  const move = rules
    .getLegalMoves(1)
    .find(
      (move) =>
        isMoveItemsAtOnce(move) &&
        move.location.type === LocationType.Row &&
        move.location.id === row &&
        (side === Side.Left) === (move.location.x === 0) &&
        getSpecies(rules.material(MaterialType.BirdCard).getItem<BirdCard>(move.indexes[0]).id) === species
    )
  play(rules, move!)
}
const flock = (rules: CuBirdsRules) =>
  play(
    rules,
    rules.getLegalMoves(1).find((move) => isMoveItemsAtOnce(move) && move.location.type === LocationType.Flock)!
  )
const custom = (rules: CuBirdsRules, type: CustomMoveType, player = 1) => play(rules, rules.getLegalMoves(player).find(isCustomMoveType(type))!)
const draw = (rules: CuBirdsRules) =>
  play(
    rules,
    rules.getLegalMoves(1).find((move) => isMoveItemsAtOnce(move))!
  )
const row = (rules: CuBirdsRules, id = 1) => getBirds(rules, LocationType.Row, { id })
const hand = (rules: CuBirdsRules, player = 1) => getBirds(rules, LocationType.Hand, { player })

const otherRows = [
  [Owl, Duck, Robin],
  [Toucan, Magpie, Robin],
  [Duck, Magpie, ReedWarbler]
]

describe('Setup', () => {
  it.each([2, 3, 4, 5])('with %i players: 4 rows of 3 different birds, 8 cards in hand and 1 bird in the collection', (players) => {
    for (let i = 0; i < 20; i++) {
      const rules = newGame(players)
      for (const id of [1, 2, 3, 4]) expect(new Set(row(rules, id)).size).toBe(3)
      expect(getBirds(rules, LocationType.Row)).toHaveLength(12)
      for (const player of rules.players) {
        expect(hand(rules, player)).toHaveLength(8)
        const [bird, ...others] = rules.material(MaterialType.BirdCard).location(LocationType.Collection).player(player).getItems<BirdCard>()
        expect(others).toHaveLength(0)
        expect(bird.location.id).toBe(getSpecies(bird.id))
      }
      expect(rules.material(MaterialType.BirdCard)).toHaveLength(110)
    }
  })
})

describe('Lay birds', () => {
  it('remembers the last side of each row', () => {
    const rules = setTable({ rows: [[Owl, PinkFlamingo, Parrot], ...otherRows], hands: [[Robin, Magpie], [Duck]] })
    lay(rules, Robin, 1, Side.Right)
    expect(rules.remind(Memory.LastSides)).toEqual({ 1: Side.Right })
    rules.game.rule = { id: RuleId.LayBirds, player: 1 }
    lay(rules, Magpie, 2, Side.Left)
    expect(rules.remind(Memory.LastSides)).toEqual({ 1: Side.Right, 2: Side.Left })
  })

  it('lays all the birds of a species on a side of any row', () => {
    const rules = setTable({ rows: [[Owl, PinkFlamingo, Parrot], ...otherRows], hands: [[Robin, Parrot, Parrot, Magpie], [Duck]] })
    const moves = rules.getLegalMoves(1)
    expect(moves).toHaveLength(3 * 8)
    expect(moves.filter((move) => isMoveItemsAtOnce(move) && move.indexes.length === 2)).toHaveLength(8)
    expect(rules.getLegalMoves(2)).toHaveLength(0)
  })

  it.each([Side.Left, Side.Right])('keeps the order of the hand on side %s of the row', (side) => {
    const rules = setTable({ rows: [[Owl, PinkFlamingo, Parrot], ...otherRows], hands: [[Robin, Robin, Robin, Magpie], [Duck]] })
    const inHand = new HandHelper(rules, 1).getBirds(Robin).getItems<BirdCard>()
    const ids = inHand.map((item) => item.id)
    lay(rules, Robin, 1, side)
    const laid = rules
      .material(MaterialType.BirdCard)
      .location(LocationType.Row)
      .locationId(1)
      .sort((item) => item.location.x!)
      .getItems<BirdCard>()
      .map((item) => item.id)
    expect(laid.filter((id) => getSpecies(id) === Robin)).toEqual(ids)
  })

  it('takes the surrounded birds, then refills the row: example of pages 4 and 5', () => {
    const rules = setTable({
      rows: [[Owl, PinkFlamingo, Parrot], ...otherRows],
      hands: [[Robin, Parrot, Parrot, Magpie], [Duck]],
      drawPile: [Parrot, Toucan, Duck, Duck]
    })
    lay(rules, Parrot, 1, Side.Left)
    expect(hand(rules)).toEqual([Robin, Magpie, Owl, PinkFlamingo])
    expect(row(rules)).toEqual([Parrot, Parrot, Parrot, Parrot, Toucan])
    expect(rules.game.rule?.id).toBe(RuleId.CompleteFlock)
  })

  it('stops at the closest bird of the same species, from the right too', () => {
    const rules = setTable({ rows: [[Duck, Parrot, Parrot, Owl, Toucan], ...otherRows], hands: [[Parrot, Robin], [Duck]] })
    lay(rules, Parrot, 1, Side.Right)
    expect(hand(rules)).toEqual([Robin, Owl, Toucan])
    expect(row(rules)).toEqual([Duck, Parrot, Parrot, Parrot])
    expect(rules.game.rule?.id).toBe(RuleId.CompleteFlock)
  })

  it('next to the same species surrounds nothing: the player may draw', () => {
    const rules = setTable({ rows: [[Owl, PinkFlamingo, Parrot], ...otherRows], hands: [[Parrot, Robin], [Duck]] })
    lay(rules, Parrot, 1, Side.Right)
    expect(row(rules)).toEqual([Owl, PinkFlamingo, Parrot, Parrot])
    expect(rules.game.rule?.id).toBe(RuleId.DrawCards)
  })
})

describe('The hand', () => {
  it('keeps the birds that are taken in the order of the row, after the ones already in hand', () => {
    const rules = setTable({ rows: [[Robin, Duck, Robin, Robin, Owl], ...otherRows], hands: [[Owl, Robin, Robin], [Duck]] })
    const cards = rules.material(MaterialType.BirdCard)
    // The illustrations are in no special order in the row
    const [first, second, third] = cards
      .location(LocationType.Row)
      .locationId(1)
      .id<BirdCard>((id) => getSpecies(id) === Robin)
      .getIndexes()
    cards.getItem(first).location.x = 3
    cards.getItem(third).location.x = 0
    const inHand = new HandHelper(rules, 1).getBirds(Robin).getIndexes()

    lay(rules, Owl, 1, Side.Left)

    expect(new HandHelper(rules, 1).getBirds(Robin).getIndexes()).toEqual([...inHand, third, second, first])
  })
})

describe('Draw cards', () => {
  const table = { rows: [[Owl, PinkFlamingo, Parrot], ...otherRows] }

  it('gives the first 2 cards of the draw pile, or none', () => {
    const rules = setTable({ ...table, hands: [[Magpie, Robin], [Duck]], drawPile: [Toucan, Owl, Duck] })
    lay(rules, Magpie, 1, Side.Left)
    draw(rules)
    expect(hand(rules).sort()).toEqual([Owl, Toucan, Robin])
    expect(getBirds(rules, LocationType.DrawPile)).toEqual([Duck])
    const other = setTable({ ...table, hands: [[Magpie, Robin], [Duck]] })
    lay(other, Magpie, 1, Side.Left)
    custom(other, CustomMoveType.DeclineCards)
    expect(hand(other)).toEqual([Robin])
    expect(other.game.rule?.id).toBe(RuleId.CompleteFlock)
  })

  it('shuffles the discard pile between 2 cards when the draw pile is empty', () => {
    const rules = setTable({ ...table, hands: [[Magpie, Robin], [Duck]], drawPile: [Toucan], discardPile: [Owl, Owl, Owl] })
    lay(rules, Magpie, 1, Side.Left)
    draw(rules)
    expect(hand(rules).sort()).toEqual([Owl, Toucan, Robin])
    expect(getBirds(rules, LocationType.DrawPile)).toEqual([Owl, Owl])
    expect(getBirds(rules, LocationType.DiscardPile)).toEqual([])
    expect(rules.remind(Memory.MissingCards)).toBeUndefined()
  })

  it('only shuffles the discard pile for a player who wants cards', () => {
    const rules = setTable({ ...table, hands: [[Magpie, Robin], [Duck]], drawPile: [], discardPile: [Owl, Owl, Owl] })
    lay(rules, Magpie, 1, Side.Left)
    expect(rules.getLegalMoves(1)).toHaveLength(2)
    expect(getBirds(rules, LocationType.DrawPile)).toEqual([])
    custom(rules, CustomMoveType.DrawCards)
    expect(hand(rules)).toHaveLength(3)
    expect(getBirds(rules, LocationType.DrawPile)).toEqual([Owl])
    expect(rules.game.rule?.id).toBe(RuleId.CompleteFlock)
  })

  it('leaves the piles as they are for a player who declines', () => {
    const rules = setTable({ ...table, hands: [[Magpie, Robin], [Duck]], drawPile: [], discardPile: [Owl, Owl, Owl] })
    lay(rules, Magpie, 1, Side.Left)
    custom(rules, CustomMoveType.DeclineCards)
    expect(hand(rules)).toEqual([Robin])
    expect(getBirds(rules, LocationType.DiscardPile)).toEqual([Owl, Owl, Owl])
    expect(rules.game.rule?.id).toBe(RuleId.CompleteFlock)
  })

  it('gives the only card there is', () => {
    const rules = setTable({ ...table, hands: [[Magpie, Robin], [Duck]], drawPile: [], discardPile: [Owl] })
    lay(rules, Magpie, 1, Side.Left)
    custom(rules, CustomMoveType.DrawCards)
    expect(hand(rules).sort()).toEqual([Owl, Robin])
    expect(rules.game.rule?.id).toBe(RuleId.CompleteFlock)
  })

  it('is skipped without any card to draw', () => {
    const rules = setTable({ ...table, hands: [[Magpie, Robin], [Duck]], drawPile: [] })
    lay(rules, Magpie, 1, Side.Left)
    expect(rules.game.rule?.id).toBe(RuleId.CompleteFlock)
  })
})

describe('Refill a row', () => {
  it('shuffles the discard pile when the draw pile is empty', () => {
    const rules = setTable({ rows: [[Owl, Parrot], ...otherRows], hands: [[Parrot, Robin], [Duck]], drawPile: [Parrot], discardPile: [Toucan, Toucan] })
    lay(rules, Parrot, 1, Side.Left)
    expect(row(rules)).toEqual([Parrot, Parrot, Parrot, Toucan])
    expect(getBirds(rules, LocationType.DrawPile)).toEqual([Toucan])
  })

  it('stops when there is no card anywhere', () => {
    const rules = setTable({ rows: [[Owl, Parrot], ...otherRows], hands: [[Parrot, Robin], [Duck]], drawPile: [Parrot] })
    lay(rules, Parrot, 1, Side.Left)
    expect(row(rules)).toEqual([Parrot, Parrot, Parrot])
    expect(rules.game.rule?.id).toBe(RuleId.CompleteFlock)
  })
})

describe('Complete a flock', () => {
  const table = { rows: [[Owl, PinkFlamingo, Parrot], ...otherRows], rule: RuleId.CompleteFlock }

  it('small: 1 bird joins the collection, example of page 7', () => {
    const rules = setTable({
      ...table,
      hands: [[Magpie, Magpie, Magpie, Magpie, Magpie, Magpie, Robin], [Duck]],
      collections: [[ReedWarbler, PinkFlamingo, PinkFlamingo], []]
    })
    expect(rules.getLegalMoves(1)).toHaveLength(2)
    flock(rules)
    expect(getBirds(rules, LocationType.Collection, { player: 1, id: Magpie })).toHaveLength(1)
    expect(getBirds(rules, LocationType.DiscardPile)).toEqual([Magpie, Magpie, Magpie, Magpie, Magpie])
    expect(hand(rules)).toEqual([Robin])
    expect(rules.game.rule?.id).toBe(RuleId.EndTurn)
    // A single flock in a turn
    expect(rules.getLegalMoves(1)).toHaveLength(1)
    custom(rules, CustomMoveType.EndTurn)
    expect(rules.game.rule).toMatchObject({ id: RuleId.LayBirds, player: 2 })
  })

  it('big: 2 birds join the collection', () => {
    const rules = setTable({ ...table, hands: [[PinkFlamingo, PinkFlamingo, PinkFlamingo, Robin], [Duck]] })
    flock(rules)
    expect(getBirds(rules, LocationType.Collection, { player: 1 })).toEqual([PinkFlamingo, PinkFlamingo])
    expect(getBirds(rules, LocationType.DiscardPile)).toEqual([PinkFlamingo])
  })

  it('is never forced, and impossible without enough birds', () => {
    const rules = setTable({ ...table, hands: [[Robin, Robin, Robin, Robin, Robin], [Duck]] })
    expect(rules.getLegalMoves(1)).toHaveLength(1)
    custom(rules, CustomMoveType.EndTurn)
    expect(rules.game.rule?.player).toBe(2)
  })

  it('wins with 2 species of 3 birds: example of page 8', () => {
    const rules = setTable({
      ...table,
      players: 3,
      hands: [[Toucan, Toucan, Toucan, Robin], [Duck], [Duck]],
      collections: [[Robin, Owl, Toucan, Toucan, PinkFlamingo, PinkFlamingo, PinkFlamingo], [Duck], [Duck, Robin]]
    })
    flock(rules)
    expect(rules.isOver()).toBe(true)
    expect(rules.winner).toBe(1)
    expect([3, 2, 1].sort((a, b) => rules.rankPlayers(a, b))).toEqual([1, 3, 2])
  })

  it('wins with 7 different species, not with 6', () => {
    const collection = [Robin, Owl, Toucan, Duck, Parrot]
    const six = setTable({ ...table, hands: [[PinkFlamingo, PinkFlamingo, Robin], [Duck]], collections: [collection, []] })
    flock(six)
    expect(six.isOver()).toBe(false)
    const seven = setTable({ ...table, hands: [[PinkFlamingo, PinkFlamingo, Robin], [Duck]], collections: [[...collection, Magpie], []] })
    flock(seven)
    expect(seven.winner).toBe(1)
    expect(seven.isOver()).toBe(true)
  })

  it('wins even when it leaves the hand empty', () => {
    const rules = setTable({ ...table, hands: [[PinkFlamingo, PinkFlamingo], [Duck]], collections: [[Robin, Owl, Toucan, Duck, Parrot, Magpie], []] })
    flock(rules)
    expect(rules.isOver()).toBe(true)
  })
})

describe('End of a round', () => {
  it('when the last cards are laid: the others discard, the player deals and plays first. The rows and the collections stay', () => {
    const rules = setTable({
      players: 3,
      rows: [[Owl, PinkFlamingo, Parrot], ...otherRows],
      hands: [[Magpie], [Duck, Duck], [Owl]],
      collections: [[Robin], [Robin], [Robin]]
    })
    lay(rules, Magpie, 1, Side.Left)
    custom(rules, CustomMoveType.DeclineCards)
    expect(rules.game.rule).toMatchObject({ id: RuleId.LayBirds, player: 1 })
    for (const player of [1, 2, 3]) expect(hand(rules, player)).toHaveLength(8)
    expect(getBirds(rules, LocationType.DiscardPile)).toEqual([Duck, Duck, Owl])
    expect(row(rules)).toEqual([Magpie, Owl, PinkFlamingo, Parrot])
    expect(getBirds(rules, LocationType.Collection)).toHaveLength(3)
    expect(rules.remind(Memory.Round)).toBe(2)
    expect(rules.remind(Memory.Dealer)).toBe(1)
  })

  it('does not end when the player draws', () => {
    const rules = setTable({ rows: [[Owl, PinkFlamingo, Parrot], ...otherRows], hands: [[Magpie], [Duck, Duck]] })
    lay(rules, Magpie, 1, Side.Left)
    draw(rules)
    expect(rules.game.rule?.id).toBe(RuleId.CompleteFlock)
    expect(rules.remind(Memory.Round)).toBe(1)
  })

  it('after a flock that empties the hand', () => {
    const rules = setTable({
      rule: RuleId.CompleteFlock,
      hands: [
        [Owl, Owl, Owl],
        [Duck, Duck]
      ]
    })
    flock(rules)
    custom(rules, CustomMoveType.EndTurn)
    expect(rules.remind(Memory.Round)).toBe(2)
    expect(hand(rules, 2)).toHaveLength(8)
  })

  it('shuffles the discard pile while the cards are dealt', () => {
    const rules = setTable({
      rule: RuleId.CompleteFlock,
      hands: [
        [Owl, Owl, Owl],
        [Duck, Duck]
      ],
      drawPile: [Robin, Robin, Robin],
      discardPile: [...Array(6).fill(ReedWarbler), ...Array(6).fill(Magpie)]
    })
    flock(rules)
    custom(rules, CustomMoveType.EndTurn)
    // 3 + 12 + 2 + 2 = 19 cards
    expect(hand(rules)).toHaveLength(8)
    expect(hand(rules).filter((bird) => bird === Robin)).toHaveLength(3)
    expect(hand(rules, 2)).toHaveLength(8)
    expect(getBirds(rules, LocationType.DrawPile)).toHaveLength(3)
  })

  it('ends the game without 8 cards for each player: the most birds win, or share the victory', () => {
    const rules = setTable({
      players: 3,
      rule: RuleId.CompleteFlock,
      hands: [[Owl, Owl, Owl], [Duck], [Duck]],
      collections: [[Robin], [Robin, Parrot], [Robin]],
      drawPile: Array(10).fill(ReedWarbler),
      discardPile: Array(9).fill(Magpie)
    })
    flock(rules)
    custom(rules, CustomMoveType.EndTurn)
    // 10 + 9 + 2 + 2 = 23 cards
    expect(rules.isOver()).toBe(true)
    expect(rules.winner).toBeUndefined()
    expect(rules.rankPlayers(1, 2)).toBe(0)
    expect(rules.rankPlayers(1, 3)).toBeLessThan(0)
  })
})
