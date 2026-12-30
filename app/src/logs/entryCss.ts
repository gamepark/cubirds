import { css } from '@emotion/react'
import { PlayerId } from '@gamepark/cubirds/PlayerId'
import { cloud, displayFont, flockFrame, flockFrameLight, frame, frameLight, getPlayerColor, navy, softShadow } from '../theme/colors'
import { bandCss } from '../theme/bannerCss'

const entryCss = css`
  box-sizing: border-box;
  width: auto;
  margin: 0 0 0.35em;
  padding: 0.35em 0.5em;
  border-radius: 0.7em;
  line-height: 1.25;
`

/** What a player does, on a cloud. The ring of their portrait is the one of their panel */
export const getActionCss = (player: PlayerId) => [
  entryCss,
  css`
    background: ${cloud};
    box-shadow: 0 0.1em 0.3em ${softShadow};
    color: ${navy};

    > div:first-of-type > * {
      display: block;
      width: 2.1em;
      height: 2.1em;
      margin: 0.1em 0.6em 0.1em 0.1em;
      box-shadow: 0 0 0 0.15em ${getPlayerColor(player)};
    }
  `
]

/** In the orange frame of the flocks */
export const flockCss = css`
  border: 0.18em solid ${flockFrame};
  background: ${flockFrameLight};
`

/** What the game does by itself, under the action that caused it */
export const stepCss = [
  entryCss,
  css`
    margin-left: 1.6em;
    padding-block: 0.2em;
    border: 0.1em solid ${frame};
    background: ${frameLight};
    color: ${navy};
    font-size: 0.92em;

    > div:first-of-type {
      margin: -0.2em 0.35em 0 0;
      font-size: 1.2em;
    }
  `
]

/** A band of the rulebook, over the wire of the fences */
export const titleCss = [
  entryCss,
  css`
    justify-content: center;
    margin-block: 0.7em;
    padding-bottom: 0.75em;
    ${bandCss};

    b {
      font: ${displayFont};
      line-height: 1.2;
    }
  `
]
