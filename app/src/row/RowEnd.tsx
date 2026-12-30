import { css } from '@emotion/react'
import { CuBirdsRules } from '@gamepark/cubirds/CuBirdsRules'
import { RowHelper } from '@gamepark/cubirds/helpers/RowHelper'
import { BirdCard, getSpecies } from '@gamepark/cubirds/material/BirdCard'
import { Side } from '@gamepark/cubirds/material/Row'
import { getShineEffect, useLegalMoves, useRules } from '@gamepark/react-game'
import { isMoveItemsAtOnce, Location } from '@gamepark/rules-api'
import { countBy } from 'es-toolkit'
import { FC } from 'react'
import { useSpeciesToLay } from '../hand/selection'
import { layers } from '../locators/layers'
import { useTableLayout } from '../locators/useTableLayout'
import { cardRatio } from '../material/cardSize'
import { SpeciesIcon } from '../species/SpeciesIcon'
import { cloud, displayFont, navy } from '../theme/colors'
import { activeFrameCss, activeTabCss, frameCss, tabCss } from '../theme/frameCss'

/** At an end of a row, once a species is chosen: what would be taken by laying it there */
export const RowEnd: FC<{ location: Location }> = ({ location }) => {
  const rules = useRules<CuBirdsRules>()
  const species = useSpeciesToLay()
  const { rowEnd, rowCard } = useTableLayout()
  const canLay = useLegalMoves(isMoveItemsAtOnce).some(({ location: { id, x } }) => id === location.id && x === location.x)
  if (!rules || species === undefined) return null
  // The tutorial asks for a single end
  if (rules.game.tutorial && !canLay) return null
  const row = new RowHelper(rules, location.id as number)
  const side = row.getSide(location.x!)
  const taken = row.getSurrounded(species, side).getItems<BirdCard>()
  const counts = Object.entries(countBy(taken, (item) => getSpecies(item.id)))
  const width = rowEnd - 0.6
  const height = rowCard / cardRatio - 0.2
  const tab = width * 0.38
  const birdsSize = counts.length > 6 ? width / 3.7 : counts.length > 1 ? width / 2.6 : width / 1.6
  const isTaking = taken.length > 0
  return (
    <div css={[endCss, side === Side.Left ? leftCss : rightCss]} style={{ width: `${width}em`, height: `${height}em` }}>
      <b css={[tabCss, gainCss, isTaking && activeTabCss]} style={{ fontSize: `${width * 0.34}em` }}>
        {isTaking ? `+${taken.length}` : 0}
      </b>
      <div css={[frameCss, placeCss, isTaking && activeFrameCss, getShineEffect({ width, height: height - tab })]} style={{ top: `${tab}em` }}>
        <span css={birdsCss} style={{ fontSize: `${birdsSize}em` }}>
          {counts.map(([bird, count]) => (
            <span key={bird} css={birdCss}>
              <SpeciesIcon species={Number(bird)} />
              {count > 1 && <small>{count}</small>}
            </span>
          ))}
        </span>
      </div>
    </div>
  )
}

/** A free place at the end of the row, of the same size whatever is taken */
const endCss = css`
  position: absolute;
  top: 50%;
  /* Over the cards, that slide under it in a carousel */
  transform: translateY(-50%) translateZ(${layers.rowEnd}em);
`

const leftCss = css`
  left: 0.3em;
`

const rightCss = css`
  right: 0.3em;
`

const gainCss = css`
  left: 0.35em;
  right: 0.35em;
  height: 1.25em;
  border-radius: 0.3em 0.3em 0 0;
  font: ${displayFont};
  line-height: 1.15;
`

const placeCss = css`
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border-width: 0.4em;
  border-radius: 1em;
  transition: background 0.15s;

  *:hover > div > & {
    background: ${cloud};
  }
`

const birdsCss = css`
  position: relative;
  /* Over the shine, that would fade the numbers */
  z-index: 2;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.08em;
`

const birdCss = css`
  position: relative;
  display: flex;

  > small {
    position: absolute;
    right: -0.25em;
    bottom: -0.2em;
    min-width: 1.15em;
    border-radius: 1em;
    background: ${navy};
    color: ${cloud};
    font-size: 0.48em;
    font-weight: 700;
    line-height: 1.3;
    text-align: center;
  }
`
