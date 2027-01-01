import { FailuresDialog, MaterialGameSounds, MaterialHeader, MaterialLoadingScreen, Menu, useGame } from '@gamepark/react-game'
import { MaterialGame } from '@gamepark/rules-api'
import { useCallback, useEffect, useState } from 'react'
import { GameDisplay } from './GameDisplay'
import { HeaderFit } from './headers/HeaderFit'
import { Headers } from './headers/Headers'
import { loadingCss } from './theme'
import { useVictory } from './victory/useVictory'
import { Victory } from './victory/Victory'

/** The table is shown even when an image cannot be loaded: in milliseconds */
const maxLoadingTime = 30000

export function App() {
  const game = useGame<MaterialGame>()
  const [isJustDisplayed, setJustDisplayed] = useState(true)
  const [isImagesLoading, setImagesLoading] = useState(true)
  // Kept: a new one at each render would render all the images again
  const onImagesLoad = useCallback(() => setImagesLoading(false), [])
  useEffect(() => {
    const timeouts = [
      setTimeout(() => setJustDisplayed(false), process.env.NODE_ENV === 'development' ? 0 : 2000),
      setTimeout(() => setImagesLoading(false), maxLoadingTime)
    ]
    return () => timeouts.forEach(clearTimeout)
  }, [])
  const { isCelebrating, resultDelay } = useVictory()
  const loading = !game || isJustDisplayed || isImagesLoading
  return (
    <>
      {!!game && <GameDisplay />}
      {isCelebrating && <Victory />}
      <MaterialLoadingScreen css={loadingCss} display={loading} onImagesLoad={onImagesLoad} />
      <HeaderFit>
        <MaterialHeader rulesStepsHeaders={Headers} loading={loading} />
      </HeaderFit>
      <MaterialGameSounds />
      <Menu resultDialogDelay={resultDelay} />
      <FailuresDialog />
    </>
  )
}
