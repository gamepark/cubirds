import { CuBirdsRules } from '@gamepark/cubirds/CuBirdsRules'
import { HandHelper } from '@gamepark/cubirds/helpers/HandHelper'
import { Species } from '@gamepark/cubirds/material/Species'
import { PlayerId } from '@gamepark/cubirds/PlayerId'
import { sortBy } from 'es-toolkit/compat'
import { minBirdStep, TableLayout } from '../locators/TableLayout'

export type HandGroup = { species: Species; indexes: number[]; first: number; step: number; center: number; card: number }

/** In width of a card: between 2 birds of the same species, then between 2 species */
const birdStep = 0.3
const groupStep = 1.05

/** My hand, one group for each species: the birds of a species are always played together. A species never covers another one: in a large hand, the cards are smaller */
export const getHandGroups = (rules: CuBirdsRules, player: PlayerId, { hand, handCard }: TableLayout): HandGroup[] => {
  const helper = new HandHelper(rules, player)
  const species = sortBy(helper.species)
  const groups = species.map((species) => ({ species, indexes: helper.getBirds(species).getIndexes() }))
  const birds = groups.reduce((sum, { indexes }) => sum + indexes.length - 1, 0)
  const gaps = Math.max(0, groups.length - 1) * groupStep
  const ratio = birds ? Math.min(birdStep, Math.max(minBirdStep, (hand.width / handCard - 1 - gaps) / birds)) : birdStep
  const steps = birds * ratio + gaps
  const card = Math.min(handCard, hand.width / (steps + 1))
  const step = ratio * card
  let x = hand.x + hand.width / 2 - (steps * card) / 2
  return groups.map(({ species, indexes }) => {
    const width = (indexes.length - 1) * step
    const group = { species, indexes, first: x, step, center: x + width / 2, card }
    x += width + groupStep * card
    return group
  })
}
