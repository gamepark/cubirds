import { css } from '@emotion/react'
import { portrait } from './media'

/** The buttons of a window all have the size of the largest one, whatever their number. More specific than the framework, that has its own sizes */
export const dialogFooterCss = css`
  &&& {
    display: grid;
    grid-auto-flow: column;
    grid-auto-columns: 1fr;
    justify-content: center;
    width: max-content;
    max-width: 100%;
    margin-inline: auto;
    gap: 0.6em 1em;
  }

  &&& > * {
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0;
  }

  /* The offer of a rematch is over the buttons. It does not make the window wider */
  &&& > div[data-rematch] {
    display: block;
    grid-column: 1 / -1;
    grid-row: 1;
    width: 0;
    min-width: 100%;
  }

  &&& > div[data-rematch] > div {
    display: grid;
    grid-auto-flow: column;
    grid-auto-columns: 1fr;
    justify-content: center;
  }

  /* Under the thumb: one over the other, from the bottom up, as the framework orders them */
  ${portrait} {
    &&& {
      display: flex;
      flex-flow: column-reverse;
      width: auto;
    }

    &&& > * {
      flex: none;
      width: auto;
    }

    &&& > div[data-rematch] {
      display: flex;
    }
  }
`
