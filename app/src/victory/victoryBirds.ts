import { CuBirdsRules } from '@gamepark/cubirds/CuBirdsRules'
import { CollectionHelper } from '@gamepark/cubirds/helpers/CollectionHelper'
import { BirdCard } from '@gamepark/cubirds/material/BirdCard'
import { sortBy } from 'es-toolkit/compat'
import { getWinners } from '../scoring/getWinners'

/** With more birds, they would be too small: a tie only shows some of them */
const maxBirds = 16

/** The birds of the winners, the rarest ones first */
export const getVictoryBirds = (rules: CuBirdsRules): BirdCard[] => {
  const birds = getWinners(rules).flatMap((player) => new CollectionHelper(rules, player).cards.getItems<BirdCard>().map((card) => card.id))
  return sortBy(birds).slice(0, maxBirds)
}

/** In milliseconds: when a bird appears, one after the other */
export const getBirdTime = (rank: number, count: number) => 500 + rank * Math.min(90, 700 / count)

/** How long a bird takes to appear */
export const birdDuration = 350

/** When the title and all the birds are there. A touch before that was not meant for the victory: it does not skip it */
export const getSkippableTime = (count: number) => getBirdTime(count - 1, count) + birdDuration

/** When the victory gives way to the window of the result */
export const getResultTime = (count: number) => getBirdTime(count - 1, count) + 1700

export const fadeDuration = 300

const gap = 1

/** Whole cards, side by side in a single line, or in 2 lines on a vertical screen. In em of the table */
export const getBirdsGrid = (count: number, isPortrait: boolean, screenWidth: number) => {
  const lines = isPortrait && count > 4 ? 2 : 1
  const columns = Math.ceil(count / lines)
  const width = Math.min(isPortrait ? 12 : 16, (screenWidth - 4 - (columns - 1) * gap) / columns)
  return { lines, width, gap, lineWidth: columns * width + (columns - 1) * gap }
}
