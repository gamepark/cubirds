import { css } from '@emotion/react'
import { CuBirdsRules } from '@gamepark/cubirds/CuBirdsRules'
import { LiveLogContainer, useRules } from '@gamepark/react-game'
import { FC } from 'react'
import { useActions } from '../actions/useActions'
import { layers } from '../locators/layers'
import { TableLayout } from '../locators/TableLayout'
import { useTableLayout } from '../locators/useTableLayout'

/** The last actions, for a few seconds. A click on a line sends it away. It covers no card, and leaves its place to the buttons of my turn */
export const LiveLog: FC = () => {
  const rules = useRules<CuBirdsRules>()
  const layout = useTableLayout()
  const hasActions = useActions().length > 0
  if (!rules || rules.game.tutorial || rules.isOver()) return null
  return (
    <div css={getPlaceCss(layout)} style={{ visibility: hasActions ? 'hidden' : undefined }}>
      {/* On a phone, one smaller line, whole beside the piles */}
      <div style={{ fontSize: layout.isPortrait ? '0.72em' : undefined }}>
        <LiveLogContainer dismissible maxItemDisplayed={layout.isPortrait ? 1 : 2} duration={layout.isPortrait ? 4 : 5} />
      </div>
    </div>
  )
}

const getPlaceCss = ({ table, log }: TableLayout) => css`
  position: absolute;
  left: ${log.x}em;
  top: ${log.y - table.yMin}em;
  width: ${log.width}em;
  height: ${log.height}em;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  overflow: hidden;
  pointer-events: none;
  transform: translateZ(${layers.label}em);

  /* A line is as wide as its text */
  > div {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
  }
`
