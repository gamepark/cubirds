import { CuBirdsRules } from '@gamepark/cubirds/CuBirdsRules'
import { BirdCard, getSpecies } from '@gamepark/cubirds/material/BirdCard'
import { LocationType } from '@gamepark/cubirds/material/LocationType'
import { MaterialType } from '@gamepark/cubirds/material/MaterialType'
import { PlayerId } from '@gamepark/cubirds/PlayerId'
import { css } from '@emotion/react'
import { DropAreaDescription, MaterialContext } from '@gamepark/react-game'
import { isMoveItemsAtOnce, Location, MaterialMove } from '@gamepark/rules-api'
import { getSelectedSpecies } from '../hand/selection'
import { getRowSpecies } from '../locators/rowSpecies'
import { getRowPlaces, getTableLayout } from '../locators/TableLayout'
import { cardRatio } from '../material/cardSize'
import { navy } from '../theme/colors'
import { RowEnd } from './RowEnd'

type Context = MaterialContext<PlayerId, MaterialType, LocationType>

/** An end of a row, where all the birds of a species can be laid: by drag and drop, or by a click once they are selected */
class RowEndDescription extends DropAreaDescription<PlayerId, MaterialType, LocationType> {
  content = RowEnd
  extraCss = css`
    && {
      background: none;
      box-shadow: none;
      /* What is inside goes over the cards */
      transform-style: preserve-3d;
      overflow: visible;
    }

    /* The area is much larger than what is seen: the shine of the framework is on the button inside, see RowEnd */
    &::after {
      display: none;
    }
  `

  getLocationSize({ id }: Location<PlayerId, LocationType>, { rules }: Context) {
    const layout = getTableLayout()
    const { left, center } = getRowPlaces(id as number, getRowSpecies(rules as CuBirdsRules, id as number), layout)
    return { width: center - left + layout.rowEnd, height: Math.min(layout.rows[0].height, layout.rowCard / cardRatio) }
  }

  /** Several species can be laid here: only the selected one */
  canShortClick(move: MaterialMove<PlayerId, MaterialType, LocationType>, location: Location<PlayerId, LocationType>, context: Context) {
    const selected = getSelectedSpecies(context.rules as CuBirdsRules)
    if (selected === undefined || !isMoveItemsAtOnce(move) || !this.isMoveToLocation(move, location, context)) return false
    return getSpecies(context.rules.material(MaterialType.BirdCard).getItem<BirdCard>(move.indexes[0]).id) === selected
  }

  canLongClick() {
    return false
  }

  get dropHighlight() {
    return css`
      > div {
        scale: 1.06;
      }

      > div > div {
        outline: 0.5em solid ${navy};
      }
    `
  }
}

export const rowEndDescription = new RowEndDescription()
