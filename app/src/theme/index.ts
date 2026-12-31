import { css, keyframes } from '@emotion/react'
import { BottomBarNavigation, defaultPalette, GameTheme } from '@gamepark/react-game'
import day from '../images/table/day.jpg'
import { headerFitVariable } from './headerFit'
import dayPortrait from '../images/table/day-portrait.jpg'
import { journal } from './journal'
import { bandCss } from './bannerCss'
import { landscapePhone, portrait } from './media'
import { dangerButton, orangeButton } from './buttonCss'
import {
  cloud,
  cloudShade,
  deepShadow,
  disabled,
  displayFont,
  mist,
  mistDark,
  navy,
  navyDark,
  navyLight,
  orange,
  orangeDark,
  red,
  redDark,
  redHover,
  shadow,
  tableColor,
  tableVeil,
  textFont,
  veilLight
} from './colors'
import { wireImage } from './wireCss'

const getTableImage = (picture: string) => `linear-gradient(${tableVeil}, ${tableVeil}), url(${picture})`

/** The sky and the meadow of the cards */
const tableCss = css`
  background: ${getTableImage(day)} center bottom / cover ${tableColor};

  ${portrait} {
    background-image: ${getTableImage(dayPortrait)};
  }
`

export const backgroundCss = css`
  #root {
    ${tableCss};
  }
`

/** The same picture as the table, that appears behind it */
export const loadingCss = css`
  ${tableCss};
  color: ${navyDark};
`

const windowIcon = css`
  box-sizing: border-box;
  top: 0.36em;
  width: 1.15em;
  height: 1.15em;
  padding: 0.24em;
  border-radius: 50%;
  background: ${cloud};
  color: ${navy};
`

const untouchable = keyframes`
  from, to { pointer-events: none; }
`

/** The colors only: the shape is the one of Game Park. No transform here: the framework places the undo button with it */
const cornerButton = css`
  && {
    background: linear-gradient(${cloud}, ${cloudShade});
    color: ${navy};

    &:hover:not(:disabled) {
      background: ${cloud};
    }
  }

  > svg {
    color: ${navy};
  }

  /* A finger needs more */
  ${landscapePhone} {
    &::after {
      content: '';
      position: absolute;
      inset: 0 0 -0.9em;
    }
  }
`

const mainButton = css`
  ${cornerButton};

  > svg:not([data-icon]) {
    fill: ${navy};
  }
`

/** A title that can take several lines */
const titleBand = css`
  && {
    ${bandCss};
    margin: 0 0 0.7em;
    padding: 0.35em 0.6em 0.75em;
    border-radius: 0.5em;
    font: ${displayFont};
    font-size: 1.3em;
    line-height: 1.2;
  }
`

/** The time spent by each player: a table under the title */
const timeStats = css`
  && > h2 {
    ${titleBand};
    padding-inline: 2em;
  }

  /* The cells touch, unlike the buttons of the other messages */
  && > div:last-child {
    gap: 0;
  }

  /* On the title */
  > svg {
    ${windowIcon};
    top: 1.2em;
    right: 1.2em;
  }
`

export const theme: Partial<GameTheme> = {
  root: { fontFamily: 'Fira Sans', background: { image: '', overlay: 'transparent' } },
  palette: {
    ...defaultPalette,
    primary: navy,
    primaryHover: navyLight,
    primaryActive: navyDark,
    primaryLight: mist,
    primaryLighter: cloudShade,
    surface: cloud,
    onSurface: navy,
    onSurfaceFocus: cloudShade,
    onSurfaceActive: mist,
    danger: red,
    dangerHover: redHover,
    dangerActive: redDark,
    disabled
  },
  buttons: orangeButton,
  header: {
    // The title band of the rulebook, hung on the wire of the fences
    bar: css`
      display: flex;
      align-items: center;
      justify-content: center;
      background:
        ${wireImage} left bottom 0.25em / auto 0.7em repeat-x,
        linear-gradient(${navy}, ${navyDark});
      box-shadow: 0 0.2em 1em ${shadow};
      color: ${cloud};

      > h1 {
        margin: 0;
        padding-bottom: 0.15em;
        /* The sizes of the framework */
        font-size: calc(4.5em * var(${headerFitVariable}, 1));
        font-family: ${textFont};
        font-weight: 600;
      }

      ${portrait} {
        > h1 {
          font-size: calc(min(3.6vw, 3em) * var(${headerFitVariable}, 1));
        }
      }
    `,
    buttons: css`
      margin: 0 0.25em;
      font-size: 0.86em;
      white-space: nowrap;
    `
  },
  menu: {
    mainButton,
    popButton: cornerButton,
    panel: css`
      border-bottom-left-radius: 1em;
      background: linear-gradient(${navy}, ${navyDark});
      box-shadow: 0 0 1.5em ${deepShadow};
      color: ${cloud};

      > h2 {
        align-self: stretch;
        text-align: right;
        font: ${displayFont};
        font-size: 1.5em;
      }
    `,
    button: css`
      border: none;
      border-radius: 2em;
      background: ${cloud};
      color: ${navy};
      font-family: ${textFont};
      font-weight: 600;

      &:hover:not(:disabled) {
        background: ${mist};
      }

      &:disabled {
        background: ${veilLight};
        color: ${mistDark};
      }
    `
  },
  journal,
  dialog: {
    backgroundColor: cloud,
    color: navy,
    navigation: BottomBarNavigation,
    buttons: orangeButton,
    dangerButtons: dangerButton,
    container: css`
      border: none;
      border-radius: 1em;
      background: linear-gradient(${cloud}, ${cloudShade});
      box-shadow: 0 1em 5em ${deepShadow};
      color: ${navy};
      font-family: ${textFont};

      /* On a phone, the touch that opens a dialog also clicks on what appears under the finger */
      > * {
        animation: ${untouchable} 0.4s;
      }

      h3 {
        font: ${displayFont};
        font-size: 1.15em;
      }
    `,
    // What slides is cut at its edge: room for the shadow of a button on the last line
    content: css`
      margin-bottom: -0.7em;
      padding-bottom: 0.7em;
    `,
    closeIcon: windowIcon,
    backIcon: windowIcon,
    helpLayout: css`
      padding: 9em 2em 2.4em;

      ${portrait} {
        padding: 8.6em 1.5em 2em;
      }
    `,
    navigationCss: css`
      padding: 0.45em 1em 0.6em;
      border: none;

      > button {
        border: none;
        background: ${mist};
        color: ${navy};

        &:hover:not(:disabled) {
          background: ${mistDark};
        }
      }
    `,
    title: titleBand,
    // The messages of Game Park: the buttons go to the next line rather than out of the window
    message: css`
      > div:last-child {
        flex-wrap: wrap;
        gap: 0.6em;
      }

      /* The size of the framework is too large for the longest buttons */
      ${portrait} {
        font-size: calc(2.5em * var(--gp-scale));
      }
    `
  },
  result: {
    border: orange,
    icon: orangeDark,
    // The cross of the window is over the first lines
    container: css`
      ${portrait} {
        padding-top: 6em;
      }
    `,
    header: titleBand,
    table: css`
      margin-top: 0.6em;

      /* 5 players without sliding */
      ${portrait} {
        font-size: 0.86em;
      }
    `
  },
  timeStats: { container: timeStats, thinkBackground: mist, waitBackground: cloud },
  playerPanel: { activeRingColors: [orange, navy] }
}
