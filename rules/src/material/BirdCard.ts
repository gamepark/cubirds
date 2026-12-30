import { getEnumValues } from '@gamepark/rules-api'
import { range } from 'es-toolkit'
import { Species, SpeciesDescriptions } from './Species'

/** Each card has its own illustration: its id is the species, then the number of the copy from 1. 803 is the third Robin */
export type BirdCard = number

const copies = 100

export const getBirdCard = (species: Species, copy: number): BirdCard => species * copies + copy

export const getSpecies = (card: BirdCard): Species => Math.floor(card / copies)

export const birdCards: BirdCard[] = getEnumValues(Species).flatMap((species) =>
  range(1, SpeciesDescriptions[species].count + 1).map((copy) => getBirdCard(species, copy))
)
