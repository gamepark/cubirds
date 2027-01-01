import { CuBirdsRules } from '@gamepark/cubirds/CuBirdsRules'
import { HandHelper } from '@gamepark/cubirds/helpers/HandHelper'
import { Species } from '@gamepark/cubirds/material/Species'
import { PlayerId } from '@gamepark/cubirds/PlayerId'
import { sortBy } from 'es-toolkit/compat'
import { Strip } from '../carousel/strip'
import { minBirdStep, TableLayout } from '../locators/TableLayout'
import { cardRatio } from '../material/cardSize'

export type HandGroup = { species: Species; indexes: number[]; first: number; step: number; center: number; card: number; isPaged: boolean }

/** In width of a card: between 2 birds of the same species, then between 2 species */
const birdStep = 0.3
const groupStep = 1.05

/** How much larger the selected birds are: more would cover the numbers of their neighbours */
const selectedScale = 1.08

/** Between the edge of the screen and the first or the last card, when there are pages */
const margin = 1

/**
 * My hand, one group for each species: the birds of a species are always played together. A species never covers another one: in a large hand, the cards are smaller.
 * When they would be too small, the hand is wider than the screen and seen page by page: these are the places on the first page */
export const getHandGroups = (rules: CuBirdsRules, player: PlayerId, { hand, handCard, handPages }: TableLayout): HandGroup[] => {
  const helper = new HandHelper(rules, player)
  const species = sortBy(helper.species)
  const groups = species.map((species) => ({ species, indexes: helper.getBirds(species).getIndexes() }))
  const birds = groups.reduce((sum, { indexes }) => sum + indexes.length - 1, 0)
  const gaps = Math.max(0, groups.length - 1) * groupStep
  const usualRatio = birds ? Math.min(birdStep, Math.max(minBirdStep, (hand.width / handCard - 1 - gaps) / birds)) : birdStep
  const usualCard = Math.min(handCard, hand.width / (birds * usualRatio + gaps + 1))
  const isPaged = handPages !== undefined && usualCard < handPages.minCard
  const ratio = isPaged ? birdStep : usualRatio
  const card = isPaged ? handPages.card : usualCard
  const steps = birds * ratio + gaps
  const step = ratio * card
  let x = isPaged ? margin + card / 2 : hand.x + hand.width / 2 - (steps * card) / 2
  return groups.map(({ species, indexes }) => {
    const width = (indexes.length - 1) * step
    const group = { species, indexes, first: x, step, center: x + width / 2, card, isPaged }
    x += width + groupStep * card
    return group
  })
}

/** A group as it is seen: the selected one is larger, around its center, and higher. Its neighbours do not move. y is the center of the cards */
export const getSeenGroup = (group: HandGroup, selected: Species | undefined, { hand, handRise }: TableLayout): HandGroup & { y: number } => {
  const y = hand.y + hand.height / 2
  if (group.species !== selected) return { ...group, y }
  const { first, center, step } = group
  const card = group.card * selectedScale
  // It only grows upwards: nothing goes lower than the hand
  const growth = (card - group.card) / cardRatio
  return { ...group, card, step: step * selectedScale, first: center - (center - first) * selectedScale, y: y - handRise - growth / 2 }
}

/** None when the hand is entirely seen */
export const getHandStrip = (groups: HandGroup[], { table }: TableLayout): Strip | undefined => {
  if (!groups[0]?.isPaged) return undefined
  const places = groups.flatMap(({ indexes, first, step }) => indexes.map((_, rank) => first + rank * step))
  return { places, length: places[places.length - 1] + groups[0].card / 2 + margin, screen: table.xMax, isFromLeft: true }
}
