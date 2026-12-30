import { CuBirdsRules } from '@gamepark/cubirds/CuBirdsRules'
import { RowHelper } from '@gamepark/cubirds/helpers/RowHelper'
import { BirdCard, getSpecies } from '@gamepark/cubirds/material/BirdCard'
import { sortBy } from 'es-toolkit/compat'

/** The species of the birds of a row, from left to right */
export const getRowSpecies = (rules: CuBirdsRules, row: number) =>
  sortBy(new RowHelper(rules, row).cards.getItems<BirdCard>(), (item) => item.location.x).map((item) => getSpecies(item.id))
