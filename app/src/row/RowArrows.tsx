import { css } from '@emotion/react'
import { PlayMoveButton } from '@gamepark/react-game'
import { FC, Fragment } from 'react'
import { useTranslation } from 'react-i18next'
import { CarouselArea } from '../carousel/CarouselArea'
import { CarouselArrows } from '../carousel/CarouselArrows'
import { useSpeciesToLay } from '../hand/selection'
import { layers } from '../locators/layers'
import { useTableLayout } from '../locators/useTableLayout'
import { cardRatio } from '../material/cardSize'
import { cloud, displayFont, navy, shadow } from '../theme/colors'
import { useRowCarousels } from './useRowCarousels'

/** On both sides of a row that is too long: the other cards, and how many there are */
export const RowArrows: FC = () => {
  const { t } = useTranslation()
  const { table, rowEnd } = useTableLayout()
  const isLaying = useSpeciesToLay() !== undefined
  // Beside the places where the birds can be laid
  const edge = isLaying ? rowEnd + 0.2 : 0.6
  return useRowCarousels().map(({ row, carousel, page, places, card, y, getPageMove }) => {
    const top = y - table.yMin
    const height = card / cardRatio
    const hidden = { left: places.filter((x) => x < 0).length, right: places.filter((x) => x > table.xMax).length }
    return (
      <Fragment key={row}>
        {/* No parent around them: they would lose their depth */}
        <CarouselArea carousel={carousel} css={areaCss} style={{ left: 0, top: `${top - height / 2}em`, width: `${table.xMax}em`, height: `${height}em` }} />
        <CarouselArrows carousel={carousel} page={page}>
          {({ side, page, icon }) => (
            <div key={side} css={arrowCss} style={{ top: `${top}em`, [side]: `${edge}em` }}>
              <PlayMoveButton move={getPageMove(page)} transient css={buttonCss} aria-label={t('row.others', 'Other birds of the row')}>
                {icon}
                {hidden[side] > 0 && <b>{hidden[side]}</b>}
              </PlayMoveButton>
            </div>
          )}
        </CarouselArrows>
      </Fragment>
    )
  })
}

/** Under the cards: it only gives its place */
const areaCss = css`
  position: absolute;
  transform: translateZ(0);
  pointer-events: none;
`

const arrowCss = css`
  position: absolute;
  transform: translateY(-50%) translateZ(${layers.label}em);
`

const buttonCss = css`
  && {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 0.1em;
    width: 2.6em;
    height: 3.6em;
    padding: 0;
    border: none;
    border-radius: 0.8em;
    background: ${navy};
    box-shadow: 0 0.15em 0.5em ${shadow};
    color: ${cloud};
    font-size: 1.7em;
    text-shadow: none;

    > b {
      font: ${displayFont};
      line-height: 1;
    }

    /* A finger needs more */
    &::after {
      content: '';
      position: absolute;
      inset: -0.8em -0.4em;
    }
  }
`
