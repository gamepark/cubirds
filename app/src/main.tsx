import { CuBirdsOptionsSpecV2 } from '@gamepark/cubirds/CuBirdsOptions'
import { CuBirdsRules } from '@gamepark/cubirds/CuBirdsRules'
import { CuBirdsSetup } from '@gamepark/cubirds/CuBirdsSetup'
import { addStylesheetUrl, GameProvider } from '@gamepark/react-game'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { gameAnimations } from './animations/GameAnimations'
import { App } from './App'
import { ai } from '@gamepark/cubirds/bot/CuBirdsBot'
import { rulesHelp } from './help/rulesHelp'
import { Locators } from './locators/Locators'
import { CuBirdsLogs } from './logs/CuBirdsLogs'
import { Material } from './material/Material'
import { CuBirdsScoring } from './scoring/CuBirdsScoring'
import { theme } from './theme'
import { fontsUrl } from './theme/colors'
import { Tutorial } from './tutorial/Tutorial'

addStylesheetUrl(fontsUrl)

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <GameProvider
      game="cubirds"
      Rules={CuBirdsRules}
      optionsSpec={CuBirdsOptionsSpecV2}
      GameSetup={CuBirdsSetup}
      material={Material}
      locators={Locators}
      animations={gameAnimations}
      logs={new CuBirdsLogs()}
      scoring={new CuBirdsScoring()}
      theme={theme}
      rulesHelp={rulesHelp}
      ai={ai}
      tutorial={new Tutorial()}
      orientation="any"
    >
      <App />
    </GameProvider>
  </StrictMode>
)
