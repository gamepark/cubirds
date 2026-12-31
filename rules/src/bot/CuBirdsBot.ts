import { Bot, getEnumValues, isCustomMove, isCustomMoveType, isMoveItemsAtOnce, MaterialGame, MaterialMove, MoveItemsAtOnce } from '@gamepark/rules-api'
import { countBy, maxBy, sample, sumBy } from 'es-toolkit'
import { CuBirdsRules } from '../CuBirdsRules'
import { CollectionHelper, familySize } from '../helpers/CollectionHelper'
import { HandHelper } from '../helpers/HandHelper'
import { RowHelper } from '../helpers/RowHelper'
import { BirdCard, getSpecies } from '../material/BirdCard'
import { LocationType } from '../material/LocationType'
import { MaterialType } from '../material/MaterialType'
import { getFlockGain, Species, SpeciesDescriptions } from '../material/Species'
import { PlayerId } from '../PlayerId'
import { CustomMoveType } from '../rules/CustomMoveType'
import { botError } from './level'

type Game = MaterialGame<PlayerId, MaterialType, LocationType>
type Move = MaterialMove<PlayerId, MaterialType, LocationType>
type GroupMove = MoveItemsAtOnce<PlayerId, MaterialType, LocationType>
type Counts = Partial<Record<Species, number>>

/** Cards that may be drawn when no bird is taken */
const drawValue = 0.2

/** A flock, or 2 cards to draw, are never refused */
const alwaysGood = 10

/** It only looks at what its player sees: the rows, the collections and its own hand */
export class CuBirdsBot extends Bot<Game, Move, PlayerId> {
  /** @param error How wrong it can be about the value of a move: see botError */
  constructor(
    player: PlayerId,
    private readonly error = botError
  ) {
    super(player)
  }

  run(game: Game): Move[] {
    const rules = new CuBirdsRules(game, { player: this.player })
    const legalMoves = rules.getLegalMoves(this.player) as Move[]

    const best = maxBy(legalMoves.filter(isMoveItemsAtOnce) as GroupMove[], (move) => this.evaluate(rules, move) + Math.random() * this.error)
    if (best) return [best]

    const draw = legalMoves.find(isCustomMoveType(CustomMoveType.DrawCards))
    if (draw) return [draw]

    const other = sample(legalMoves.filter(isCustomMove)) as Move | undefined
    return other ? [other] : []
  }

  private evaluate(rules: CuBirdsRules, move: GroupMove): number {
    if (move.location.type === LocationType.Hand) return alwaysGood

    const species = getSpecies(rules.material(MaterialType.BirdCard).getItem<BirdCard>(move.indexes[0]).id)
    if (move.location.type === LocationType.Flock) {
      return alwaysGood + getValue(species, move.indexes.length, new CollectionHelper(rules, this.player).count(species))
    }

    return this.evaluateLaying(rules, move, species)
  }

  /** What the hand is worth once the birds are laid, with the ones that are taken */
  private evaluateLaying(rules: CuBirdsRules, move: GroupMove, species: Species): number {
    const row = new RowHelper(rules, move.location.id as number)
    const surrounded = row.getSurrounded(species, row.getSide(move.location.x!)).getItems<BirdCard>()
    const taken: Counts = countBy(surrounded, (item) => getSpecies(item.id))

    const hand: Counts = { ...new HandHelper(rules, this.player).counts, [species]: 0 }
    for (const taking of getEnumValues(Species)) hand[taking] = (hand[taking] ?? 0) + (taken[taking] ?? 0)

    return this.getHandValue(rules, hand) + (surrounded.length ? 0 : drawValue)
  }

  private getHandValue(rules: CuBirdsRules, hand: Counts): number {
    const collection = new CollectionHelper(rules, this.player)
    return sumBy(getEnumValues(Species), (species) => getValue(species, hand[species] ?? 0, collection.count(species)))
  }
}

/** What birds in hand are worth: how close they are to a flock, and how useful this flock is for the collection */
const getValue = (species: Species, count: number, collected: number) => {
  const need = collected === 0 ? 1.4 : collected < familySize ? 1.2 : 0.4
  return getProgress(species, count) * need
}

const getProgress = (species: Species, count: number) => {
  const { smallFlock, bigFlock } = SpeciesDescriptions[species]
  switch (getFlockGain(species, count)) {
    case 2:
      return 2
    case 1:
      return 1.2 + (0.4 * (count - smallFlock)) / (bigFlock - smallFlock)
    default:
      return 0.9 * (count / smallFlock) ** 2
  }
}

/** The bot as the client asks for it */
export const ai = (game: Game, player: PlayerId) => Promise.resolve(new CuBirdsBot(player).run(game))
