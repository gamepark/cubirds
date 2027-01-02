import { css, Global } from '@emotion/react'
import { DevToolsHub, GameTable, GameTableNavigation, layoutDurationVariable } from '@gamepark/react-game'
import { ActionButtons } from './actions/ActionButtons'
import { FlightVeil } from './animations/FlightVeil'
import { TestStates } from './dev/TestStates'
import { HandGroups } from './hand/HandGroups'
import { TableLayout } from './locators/TableLayout'
import { useTableLayout } from './locators/useTableLayout'
import { LiveLog } from './logs/LiveLog'
import { Panels } from './panels/Panels'
import { PileCounts } from './piles/PileCounts'
import { backgroundCss } from './theme'
import { zoomButtonsCss } from './theme/zoomButtonsCss'
import { useNoNativeZoom } from './views/useNoNativeZoom'

const margin = { top: 7, left: 0, right: 0, bottom: 0 }

/**
 * How much larger than it is first seen the table is drawn. Firefox and Safari only stretch this drawing for the cards that the locators enlarge,
 * and when the table is zoomed: the cards would be blurred. A phone has less memory for it: an iPhone closes the page when it takes too much
 */
const drawnScale = window.matchMedia('(pointer: coarse)').matches ? 1.5 : 2.5

/** With the usual size, each card takes 32 times the memory of what is seen */
const getTableFontSize = ({ table: { yMin, yMax } }: TableLayout) => ((100 - margin.top) / (yMax - yMin)) * drawnScale

export function GameDisplay() {
  const layout = useTableLayout()
  useNoNativeZoom()
  return (
    <>
      <Global styles={[backgroundCss, layout.rowPages && slowSlideCss]} />
      <GameTable
        key={layout.isPortrait ? 0 : layout.table.xMax}
        {...layout.table}
        zoom
        tableFontSize={getTableFontSize(layout)}
        maxZoom={2}
        snapToCenter={false}
        margin={margin}
      >
        {/* On a vertical phone, there is no room left: two fingers zoom */}
        {!layout.isPortrait && <GameTableNavigation css={zoomButtonsCss} scaleStep={0.25} />}
        <PileCounts />
        <Panels />
        <HandGroups />
        <LiveLog />
        <ActionButtons />
        <FlightVeil />
        {process.env.NODE_ENV === 'development' && (
          <DevToolsHub fabBottom="0.5em">
            <TestStates />
          </DevToolsHub>
        )}
      </GameTable>
    </>
  )
}

/** A page of a row is almost as wide as the screen: with the usual 0.2s, it seems to jump. The swipe still sets its own duration on the table */
const slowSlideCss = css`
  :root {
    ${layoutDurationVariable}: 0.4s;
  }
`
