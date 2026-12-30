import { getEnumValues } from '@gamepark/rules-api'
import { countBy, uniq } from 'es-toolkit'
import { describe, expect, it } from 'vitest'
import { birdCards, getSpecies } from '../material/BirdCard'
import { getFlockGain, Species, SpeciesDescriptions } from '../material/Species'

describe('The birds', () => {
  it('are 110 different cards, of 8 species', () => {
    expect(uniq(birdCards)).toHaveLength(110)
    expect(getEnumValues(Species)).toHaveLength(8)
    expect(countBy(birdCards, getSpecies)).toEqual({ 1: 7, 2: 10, 3: 10, 4: 13, 5: 13, 6: 17, 7: 20, 8: 20 })
  })

  it.each(getEnumValues(Species))('have flock numbers that their copies can reach: species %i', (species) => {
    const { smallFlock, bigFlock, count } = SpeciesDescriptions[species]
    expect(getFlockGain(species, smallFlock - 1)).toBe(0)
    expect(getFlockGain(species, smallFlock)).toBe(1)
    expect(getFlockGain(species, bigFlock - 1)).toBe(1)
    expect(getFlockGain(species, bigFlock)).toBe(2)
    expect(count).toBeGreaterThan(bigFlock)
  })
})
