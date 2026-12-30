import { MaterialMove } from '@gamepark/rules-api'
import { CuBirdsRules } from '../CuBirdsRules'
import { CuBirdsSetup } from '../CuBirdsSetup'
import { BirdCard, birdCards, getBirdCard, getSpecies } from '../material/BirdCard'
import { LocationType } from '../material/LocationType'
import { MaterialType } from '../material/MaterialType'
import { Species } from '../material/Species'
import { PlayerId } from '../PlayerId'
import { RuleId } from '../rules/RuleId'

export type Move = MaterialMove<PlayerId, MaterialType, LocationType>

export const newGame = (players: number) => new CuBirdsRules(new CuBirdsSetup().setup({ players }))

/** The move, then its consequences, in depth as the framework does */
export const play = (rules: CuBirdsRules, move: Move) => {
  const queue: Move[] = [move]
  while (queue.length) queue.unshift(...(rules.play(rules.randomize(queue.shift()!)) as Move[]))
}

type Table = {
  players?: number
  rows?: Species[][]
  hands?: Species[][]
  collections?: Species[][]
  /** From the first card to draw */
  drawPile?: Species[]
  discardPile?: Species[]
  rule?: RuleId
}

/** A game where the cards are where the test needs them. When the draw pile is not given, it takes all the other cards */
export const setTable = ({ players = 2, rows = [], hands = [], collections = [], drawPile, discardPile = [], rule = RuleId.LayBirds }: Table) => {
  const rules = newGame(players)
  const copies: Partial<Record<Species, number>> = {}
  const take = (species: Species): BirdCard => getBirdCard(species, (copies[species] = (copies[species] ?? 0) + 1))
  type Location = { type: LocationType; id?: number; player?: PlayerId; x: number }
  const items: { id: BirdCard; location: Location }[] = []
  const add = (species: Species[], location: Omit<Location, 'x'>) => species.forEach((bird, x) => items.push({ id: take(bird), location: { ...location, x } }))
  rows.forEach((row, index) => add(row, { type: LocationType.Row, id: index + 1 }))
  hands.forEach((hand, index) => add(hand, { type: LocationType.Hand, player: index + 1 }))
  collections.forEach((birds, index) =>
    new Set(birds).forEach((species) => add(birds.filter((bird) => bird === species), { type: LocationType.Collection, player: index + 1, id: species }))
  )
  add(discardPile, { type: LocationType.DiscardPile })
  if (drawPile) add([...drawPile].reverse(), { type: LocationType.DrawPile })
  else {
    const used = items.map((item) => item.id)
    birdCards.filter((id) => !used.includes(id)).forEach((id, x) => items.push({ id, location: { type: LocationType.DrawPile, x } }))
  }
  rules.game.items[MaterialType.BirdCard] = items
  rules.game.rule = { id: rule, player: 1 }
  return rules
}

export const getBirds = (rules: CuBirdsRules, type: LocationType, { id, player }: { id?: number; player?: PlayerId } = {}) => {
  let cards = rules.material(MaterialType.BirdCard).location(type)
  if (id !== undefined) cards = cards.locationId(id)
  if (player !== undefined) cards = cards.player(player)
  return cards
    .sort((item) => item.location.x!)
    .getItems<BirdCard>()
    .map((item) => getSpecies(item.id))
}
