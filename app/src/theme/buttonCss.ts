import { css } from '@emotion/react'
import {
  cloud,
  cloudShade,
  disabled,
  navy,
  orange,
  orangeDark,
  orangeDarkHover,
  orangeEdge,
  orangeHover,
  red,
  redDark,
  redEdge,
  redHover,
  shadow,
  shine,
  softShadow,
  textFont
} from './colors'

const baseCss = css`
  border: none;
  border-radius: 2em;
  font-family: ${textFont};
  font-weight: 700;
  line-height: 1.2;
  cursor: pointer;

  &:active:not(:disabled) {
    filter: brightness(0.94);
    translate: 0 0.05em;
  }

  &:focus-visible {
    outline: 0.14em solid ${navy};
    outline-offset: 0.12em;
  }
`

/** What plays a move */
export const orangeButton = css`
  ${baseCss};
  padding: 0.35em 0.9em;
  background: linear-gradient(${orange}, ${orangeDark});
  box-shadow:
    inset 0 0.08em 0 ${shine},
    0 0.14em 0 ${orangeEdge},
    0 0.3em 0.5em ${shadow};
  color: ${cloud};
  text-shadow: 0 0.06em 0.1em ${orangeEdge};

  /* Game Park gives a pale background to the buttons of its windows. No more weight here: the invisible buttons of the game remove it */
  &:focus {
    background: linear-gradient(${orange}, ${orangeDark});
  }

  &:hover {
    background: linear-gradient(${orangeHover}, ${orangeDarkHover});
  }

  &:disabled {
    background: ${disabled};
    box-shadow: none;
    text-shadow: none;
    cursor: default;
  }
`

/** What cannot be taken back: over the orange button, only the colors change */
export const dangerButton = css`
  background: linear-gradient(${red}, ${redDark});
  box-shadow:
    inset 0 0.08em 0 ${shine},
    0 0.14em 0 ${redEdge},
    0 0.3em 0.5em ${shadow};
  color: ${cloud};
  text-shadow: none;

  &:focus:not(:disabled) {
    background: linear-gradient(${red}, ${redDark});
  }

  &:hover:not(:disabled) {
    background: linear-gradient(${redHover}, ${red});
  }
`

/** What declines, or only changes the display */
export const cloudButton = css`
  ${baseCss};
  padding: 0.35em 0.9em;
  background: linear-gradient(${cloud}, ${cloudShade});
  box-shadow:
    0 0.14em 0 ${disabled},
    0 0.3em 0.5em ${softShadow};
  color: ${navy};
  text-shadow: none;

  &:focus:not(:disabled) {
    background: linear-gradient(${cloud}, ${cloudShade});
  }

  &:hover:not(:disabled) {
    background: ${cloud};
  }
`
