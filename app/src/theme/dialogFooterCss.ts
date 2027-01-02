import { css } from '@emotion/react'
import { portrait } from './media'

/** The buttons of a window are side by side, with the same size. More specific than the framework, that has its own sizes */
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

  /* Two by two, side by side. When one is left, it has the first line */
  ${portrait} {
    &&& {
      grid-auto-flow: row;
      grid-template-columns: 1fr 1fr;
      width: auto;
      margin-inline: 0;
      gap: 0.6em;
    }

    &&& > * {
      min-width: 0;
      padding-inline: 0.4em;
    }

    &&& > :last-child:nth-child(odd) {
      grid-column: 1 / -1;
      order: -1;
    }

    /* The offer of a rematch is not one of the buttons to count */
    &&& > div[data-rematch] {
      display: flex;
      order: -2;
    }

    &&& > div[data-rematch] ~ :last-child:nth-child(odd) {
      grid-column: auto;
      order: 0;
    }

    &&& > div[data-rematch] ~ :last-child:nth-child(even) {
      grid-column: 1 / -1;
      order: -1;
    }
  }
`
