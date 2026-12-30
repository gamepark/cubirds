import { CollectionHelper, speciesToWin } from '@gamepark/cubirds/helpers/CollectionHelper'
import { Species } from '@gamepark/cubirds/material/Species'
import { getEnumValues } from '@gamepark/rules-api'
import { Rect, TableLayout } from '../locators/TableLayout'

/** On a phone, from 4 players, the panels only have room for the birds that are collected */
export const isCompactPanel = (players: number, { isPortrait }: TableLayout) => isPortrait && players > 3

export const getShownSpecies = (collection: CollectionHelper, players: number, layout: TableLayout): Species[] =>
  isCompactPanel(players, layout) ? collection.species : getEnumValues(Species)

/** The icons of the species in a panel: a line under the counts, or 2 lines on a phone */
export const getSpeciesGrid = ({ width, height }: Rect, shown: Species[], players: number, layout: TableLayout) => {
  const { isPortrait } = layout
  const columns = !isPortrait ? 8 : isCompactPanel(players, layout) && shown.length < speciesToWin ? 3 : 4
  const lines = isPortrait ? 2 : 1
  const side = isPortrait ? 0.6 : 0.8
  const top = isPortrait ? 5.5 : height > 15 ? 8.4 : 6.9
  const cellWidth = (width - 2 * side) / columns
  const cellHeight = (height - top - (isPortrait ? 0.6 : 1)) / lines
  return { columns, top, side, cellWidth, cellHeight, icon: Math.min(4.6, cellWidth * 1.06, cellHeight * 1.04) }
}

/** The center of the icon of a species, on the table */
export const getSpeciesPlace = (species: Species, panel: Rect, shown: Species[], players: number, layout: TableLayout) => {
  const { columns, top, side, cellWidth, cellHeight } = getSpeciesGrid(panel, shown, players, layout)
  const index = Math.max(0, shown.indexOf(species))
  return { x: panel.x + side + ((index % columns) + 0.5) * cellWidth, y: panel.y + top + (Math.floor(index / columns) + 0.5) * cellHeight }
}
