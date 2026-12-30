import { css } from '@emotion/react'
import { GameTheme } from '@gamepark/react-game'
import dayPortrait from '../images/table/day-portrait.jpg'
import {
  cloud,
  cloudShade,
  deepShadow,
  flockFrame,
  frame,
  mist,
  navy,
  navyDark,
  navyLight,
  orangeEdge,
  shadow,
  tableColor,
  tableVeil,
  textFont
} from './colors'
import { wireImage } from './wireCss'

/** The band of the top, as high as the header of the game */
const band = '2.75em'

const roundButton = css`
  background: linear-gradient(${cloud}, ${cloudShade});
  color: ${navy};
  box-shadow: 0 0.1em 0.35em ${shadow};

  &:hover,
  &:focus-visible,
  *:hover > & {
    background: ${cloud};
  }
`

/** The landscape of the cards, under a band of the rulebook that carries the tabs */
export const journal: GameTheme['journal'] = {
  panel: css`
    box-sizing: border-box;
    border: none;
    border-radius: 0 0 1em 0;
    background:
      ${wireImage} left top calc(${band} - 0.42em) / auto 0.36em repeat-x,
      linear-gradient(${navy}, ${navyDark}) top / 100% ${band} no-repeat,
      linear-gradient(${tableVeil}, ${tableVeil}),
      url(${dayPortrait}) center bottom / cover ${tableColor};
    box-shadow: 0 0 1.5em ${deepShadow};
    color: ${navy};
    font-family: ${textFont};

    @media (orientation: landscape) {
      width: 17em;
    }
  `,
  tab: css`
    box-sizing: border-box;
    height: 2.2em;
    border: none;
    background: ${frame};
    color: ${navy};
    font-family: ${textFont};
    font-weight: 600;

    &:hover:not(:disabled) {
      background: ${mist};
    }

    &:focus-visible {
      outline: 0.14em solid ${cloud};
      outline-offset: -0.25em;
    }
  `,
  tabSelected: css`
    background: ${flockFrame};
    color: ${cloud};
    text-shadow: 0 0.05em 0.12em ${orangeEdge};
  `,
  historyEntry: css`
    font-family: ${textFont};

    @media (orientation: landscape) {
      font-size: 1.2em;
    }
  `,
  chatBar: css`
    background:
      ${wireImage} left top 0.1em / auto 0.6em repeat-x,
      linear-gradient(${navyLight}, ${navy});
    padding-top: 0.95em;
  `,
  bottomButton: roundButton,
  dismissButton: roundButton
}
