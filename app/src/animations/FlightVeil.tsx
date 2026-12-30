import { css } from '@emotion/react'
import { CuBirdsRules } from '@gamepark/cubirds/CuBirdsRules'
import { LocationType } from '@gamepark/cubirds/material/LocationType'
import { MaterialType } from '@gamepark/cubirds/material/MaterialType'
import { PlayerId } from '@gamepark/cubirds/PlayerId'
import { useAnimations, useRules } from '@gamepark/react-game'
import { isMoveItemsAtOnce, MaterialMove } from '@gamepark/rules-api'
import { FC } from 'react'
import { layers } from '../locators/layers'
import { useTableLayout } from '../locators/useTableLayout'
import { cloudShade } from '../theme/colors'

/** A light mist over the table while a flock flies: its birds stand out from the ones of the rows */
export const FlightVeil: FC = () => {
  const { table, rows } = useTableLayout()
  const rules = useRules<CuBirdsRules>()
  const targets = useAnimations<MaterialMove<PlayerId, MaterialType, LocationType>>().map(({ move }) =>
    isMoveItemsAtOnce(move) ? move.location.type : undefined
  )
  const isFlying = targets.includes(LocationType.Flock) || !!rules?.material(MaterialType.BirdCard).location(LocationType.Flock).length
  const isSeen = isFlying && !targets.includes(LocationType.DiscardPile)
  const top = rows[0].y
  return (
    <div
      css={veilCss}
      style={{ left: 0, top: `${top - table.yMin}em`, width: `${table.xMax}em`, height: `${table.yMax - top}em`, opacity: isSeen ? 0.6 : 0 }}
    />
  )
}

const veilCss = css`
  position: absolute;
  /* Under the wings, over everything else */
  transform: translateZ(${layers.veil}em) scaleX(1.2);
  /* It starts softly under the panels */
  background: linear-gradient(transparent, ${cloudShade} 4em);
  pointer-events: none;
  transition: opacity 0.5s;
`
