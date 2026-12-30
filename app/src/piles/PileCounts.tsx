import { css } from '@emotion/react'
import { CuBirdsRules } from '@gamepark/cubirds/CuBirdsRules'
import { LocationType } from '@gamepark/cubirds/material/LocationType'
import { MaterialType } from '@gamepark/cubirds/material/MaterialType'
import { useRules } from '@gamepark/react-game'
import { FC } from 'react'
import { useTranslation } from 'react-i18next'
import { layers } from '../locators/layers'
import { useTableLayout } from '../locators/useTableLayout'
import { cardRatio } from '../material/cardSize'
import { cloud, displayFont, navy, softShadow, veil } from '../theme/colors'
import { useDimmed } from '../tutorial/useDimmed'

/** The number of cards of both piles, and the place of an empty one */
export const PileCounts: FC = () => {
  const { t } = useTranslation()
  const rules = useRules<CuBirdsRules>()
  const { table, drawPile, discardPile, pileCard, pileCount, isPortrait } = useTableLayout()
  const dimmed = { [LocationType.DrawPile]: useDimmed('drawPile'), [LocationType.DiscardPile]: useDimmed('discardPile') }
  if (!rules) return null
  const height = pileCard / cardRatio
  const piles = [
    { type: LocationType.DrawPile, place: drawPile, name: t('pile.draw', 'Draw pile') } as const,
    { type: LocationType.DiscardPile, place: discardPile, name: t('pile.discard', 'Discard') } as const
  ]
  return piles.map(({ type, place, name }) => {
    const count = rules.material(MaterialType.BirdCard).location(type).length
    return (
      <div key={type} css={placeCss} style={{ left: `${place.x}em`, top: `${place.y - table.yMin}em` }}>
        {!count && <div css={emptyCss} style={{ width: `${pileCard}em`, height: `${height}em` }} />}
        <span
          css={[countCss, dimmed[type]]}
          style={{ fontSize: '1.9em', translate: `${pileCount.x / 1.9}em ${pileCount.y / 1.9}em` }}
          aria-label={`${name}: ${count}`}
        >
          {!isPortrait && <small>{name}</small>}
          <b>{count}</b>
        </span>
      </div>
    )
  })
}

const placeCss = css`
  position: absolute;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 0;
  height: 0;
  pointer-events: none;
  transform: translateZ(${layers.label}em);
`

const emptyCss = css`
  position: absolute;
  border: 0.2em dashed ${cloud};
  box-sizing: border-box;
  border-radius: 0.6em;
  background: ${veil};
`

const countCss = css`
  position: absolute;
  display: flex;
  align-items: baseline;
  gap: 0.35em;
  padding: 0.1em 0.6em;
  border-radius: 1em;
  background: ${navy};
  box-shadow: 0 0.15em 0.4em ${softShadow};
  color: ${cloud};
  white-space: nowrap;

  > small {
    font-size: 0.8em;
    font-weight: 500;
  }

  > b {
    font: ${displayFont};
    font-size: 1.1em;
  }
`
