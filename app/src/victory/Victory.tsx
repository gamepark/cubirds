import { css, keyframes } from '@emotion/react'
import { CuBirdsRules } from '@gamepark/cubirds/CuBirdsRules'
import { useRules } from '@gamepark/react-game'
import { FC } from 'react'
import { useTableLayout } from '../locators/useTableLayout'
import { cardImages } from '../material/cardImages'
import { cardBorderRadius, cardRatio, cardWidth } from '../material/cardSize'
import { cloud, cloudShade, displayFont, navy, orangeDark, shadow } from '../theme/colors'
import { useVictoryTexts } from './useVictoryTexts'
import { birdDuration, fadeDuration, getBirdsGrid, getBirdTime, getResultTime, getVictoryBirds } from './victoryBirds'

/** Who wins, in big over the whole table, with the birds of the winner. Nothing flies: the game has just ended with a flock */
export const Victory: FC = () => {
  const rules = useRules<CuBirdsRules>()
  const { table, isPortrait } = useTableLayout()
  const texts = useVictoryTexts()
  if (!rules || !texts) return null

  const birds = getVictoryBirds(rules)
  // The same em as the table when it is not zoomed
  const em = Math.min(window.innerHeight / table.yMax, window.innerWidth / table.xMax)
  const screenWidth = window.innerWidth / em
  const grid = getBirdsGrid(birds.length, isPortrait, screenWidth)
  const titleSize = getTitleSize(texts.title, screenWidth, isPortrait)

  return (
    <div css={victoryCss} style={{ fontSize: `${em}px`, paddingTop: `${table.yMin}em`, animationDelay: `0s, ${getResultTime(birds.length)}ms` }}>
      <strong css={titleCss} style={{ fontSize: `${titleSize}em` }}>
        {texts.title}
      </strong>
      <span css={reasonCss} style={{ fontSize: `${Math.min(5, titleSize * 0.5)}em` }}>
        {texts.reason}
      </span>
      <div css={birdsCss} style={{ width: `${grid.lineWidth + 0.1}em`, gap: `${grid.gap}em` }}>
        {birds.map((bird, rank) => (
          <img
            key={bird}
            src={cardImages[bird]}
            alt=""
            css={birdCss}
            style={{
              width: `${grid.width}em`,
              borderRadius: `${(cardBorderRadius * grid.width) / cardWidth}em`,
              animationDelay: `${getBirdTime(rank, birds.length)}ms`
            }}
          />
        ))}
      </div>
    </div>
  )
}

/** As big as the nickname allows, in 2 lines on a vertical screen. In em; a letter is a little wider than half of its height */
const getTitleSize = (title: string, screenWidth: number, isPortrait: boolean) => {
  const letter = 0.58
  const room = screenWidth - 4
  const line = room / (title.length * letter)
  if (!isPortrait) return Math.min(13, line)
  const longestWord = Math.max(...title.split(' ').map((word) => word.length))
  return Math.min(9, Math.max(line, Math.min(room / (longestWord * letter), (room * 1.6) / (title.length * letter))))
}

const fadeIn = keyframes`
  from { opacity: 0; }
`

const fadeOut = keyframes`
  to { opacity: 0; }
`

/** Under the bar at the top, over the whole table: nothing can be played any more. Everything is there at once for the players who want less motion */
const victoryCss = css`
  position: fixed;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: ${cloudShade}e6;
  color: ${navy};
  font: ${displayFont};
  line-height: 1;
  text-align: center;
  animation:
    ${fadeIn} 0.3s backwards,
    ${fadeOut} ${fadeDuration}ms forwards;

  @media (prefers-reduced-motion: reduce) {
    &&,
    && * {
      animation: none;
    }
  }
`

const popIn = keyframes`
  from { opacity: 0; transform: scale(0.4); }
  60% { opacity: 1; transform: scale(1.1); }
`

const titleCss = css`
  max-width: calc(100vw - 1em);
  font-weight: inherit;
  text-wrap: balance;
  color: ${orangeDark};
  -webkit-text-stroke: 0.14em ${cloud};
  paint-order: stroke fill;
  text-shadow: 0 0.08em 0.1em ${shadow};
  animation: ${popIn} 0.45s ease-out 0.15s backwards;
`

const reasonCss = css`
  margin: 0.6em 0 0.9em;
  animation: ${fadeIn} 0.3s 0.4s backwards;
`

const birdsCss = css`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
`

const birdCss = css`
  aspect-ratio: ${cardRatio};
  box-shadow: 0 0.3em 0.8em ${shadow};
  animation: ${popIn} ${birdDuration}ms ease-out backwards;
`
