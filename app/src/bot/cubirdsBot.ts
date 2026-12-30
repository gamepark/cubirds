import { CuBirdsRules } from '@gamepark/cubirds/CuBirdsRules'
import { CollectionHelper, familySize } from '@gamepark/cubirds/helpers/CollectionHelper'
import { HandHelper } from '@gamepark/cubirds/helpers/HandHelper'
import { RowHelper } from '@gamepark/cubirds/helpers/RowHelper'
import { BirdCard, getSpecies } from '@gamepark/cubirds/material/BirdCard'
import { LocationType } from '@gamepark/cubirds/material/LocationType'
import { MaterialType } from '@gamepark/cubirds/material/MaterialType'
import { getFlockGain, Species, SpeciesDescriptions } from '@gamepark/cubirds/material/Species'
import { PlayerId } from '@gamepark/cubirds/PlayerId'
import { getEnumValues, isCustomMove, isMoveItemsAtOnce, MaterialGame, MaterialMove, MoveItemsAtOnce } from '@gamepark/rules-api'
import { countBy, maxBy, sample, sumBy } from 'es-toolkit'
import { getLegalMoves } from './legalMoves'
import { botError } from './level'

type Move = MaterialMove<PlayerId, MaterialType, LocationType>
type GroupMove = MoveItemsAtOnce<PlayerId, MaterialType, LocationType>
type Counts = Partial<Record<Species, number>>

/** What birds in hand are worth: how close they are to a flock, and how useful this flock is for the collection */
const getValue = (species: Species, count: number, collected: number) => {
  const { smallFlock, bigFlock } = SpeciesDescriptions[species]
  const gain = getFlockGain(species, count)
  const progress = gain === 2 ? 2 : gain === 1 ? 1.2 + (0.4 * (count - smallFlock)) / (bigFlock - smallFlock) : 0.9 * (count / smallFlock) ** 2
  const need = collected === 0 ? 1.4 : collected < familySize ? 1.2 : 0.4
  return progress * need
}

/** Cards that may be drawn when no bird is taken */
const drawValue = 0.2

export const createBot =
  (error: number) =>
  (game: MaterialGame<PlayerId, MaterialType, LocationType>, player: PlayerId): Promise<Move[]> => {
    const rules = new CuBirdsRules(game, { player })
    const cards = rules.material(MaterialType.BirdCard)
    const collection = new CollectionHelper(rules, player)
    const hand = new HandHelper(rules, player).counts
    const getHandValue = (counts: Counts) => sumBy(getEnumValues(Species), (species) => getValue(species, counts[species] ?? 0, collection.count(species)))
    const getMoveSpecies = (move: GroupMove) => getSpecies(cards.getItem<BirdCard>(move.indexes[0]).id)

    const evaluate = (move: GroupMove) => {
      const noise = Math.random() * error
      if (move.location.type === LocationType.Hand) return noise + 10
      const species = getMoveSpecies(move)
      if (move.location.type === LocationType.Flock) return noise + 10 + getValue(species, move.indexes.length, collection.count(species))
      const row = new RowHelper(rules, move.location.id as number)
      const taken = countBy(row.getSurrounded(species, row.getSide(move.location.x!)).getItems<BirdCard>(), (item) => getSpecies(item.id))
      const after: Counts = { ...hand, [species]: 0 }
      for (const taking of getEnumValues(Species)) after[taking] = (after[taking] ?? 0) + (taken[taking] ?? 0)
      return noise + getHandValue(after) + (Object.keys(taken).length ? 0 : drawValue)
    }

    const legalMoves = getLegalMoves(rules, player)
    const best = maxBy(legalMoves.filter(isMoveItemsAtOnce) as GroupMove[], evaluate)
    const other = sample(legalMoves.filter(isCustomMove)) as Move | undefined
    return Promise.resolve(best ? [best] : other ? [other] : [])
  }

export const cubirdsBot = createBot(botError)
