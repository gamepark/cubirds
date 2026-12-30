import { CuBirdsRules } from '@gamepark/cubirds/CuBirdsRules'
import { RowHelper } from '@gamepark/cubirds/helpers/RowHelper'
import { BirdCard, getSpecies } from '@gamepark/cubirds/material/BirdCard'
import { LocationType } from '@gamepark/cubirds/material/LocationType'
import { MaterialType } from '@gamepark/cubirds/material/MaterialType'
import { Side } from '@gamepark/cubirds/material/Row'
import { Species } from '@gamepark/cubirds/material/Species'
import { PlayerId } from '@gamepark/cubirds/PlayerId'
import { CustomMoveType } from '@gamepark/cubirds/rules/CustomMoveType'
import { isCustomMoveType, isMoveItemsAtOnce, MaterialGame, MaterialMove } from '@gamepark/rules-api'

export type Game = MaterialGame<PlayerId, MaterialType, LocationType>
export type Move = MaterialMove<PlayerId, MaterialType, LocationType>

const isGroupMoveTo = (type: LocationType) => (move: Move) => isMoveItemsAtOnce(move) && move.location.type === type

/** The birds of a species, laid at one end of a row */
export const isLaying = (species: Species, row: number, side: Side) => (move: Move, game: Game) => {
  if (!isMoveItemsAtOnce(move) || move.location.type !== LocationType.Row || move.location.id !== row) return false
  const rules = new CuBirdsRules(game)
  const bird = rules.material(MaterialType.BirdCard).getItem<BirdCard>(move.indexes[0])
  return getSpecies(bird.id) === species && new RowHelper(rules, row).getSide(move.location.x!) === side
}

export const isFlock = isGroupMoveTo(LocationType.Flock)
export const isGivingCards = isGroupMoveTo(LocationType.Hand)

export const isEndingTurn = isCustomMoveType(CustomMoveType.EndTurn)
export const isDeclining = isCustomMoveType(CustomMoveType.DeclineCards)
