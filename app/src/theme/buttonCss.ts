import { css } from '@emotion/react'
import { cloud, cloudShade, disabled, navy, orange, orangeDark, orangeDarkHover, orangeEdge, orangeHover, shadow, shine, softShadow, textFont } from './colors'

/** What a finger needs, whatever the size of the button on the screen */
const fingerSize = '44px'

/** The area that answers to the finger, around a small button. A large one keeps its own size */
export const fingerArea = css`
  position: relative;

  &::before {
    content: '';
    position: absolute;
    inset: min(0px, (100% - ${fingerSize}) / 2) 0;
  }
`

/** The same, only over the button: there are cards under it */
export const fingerAreaAbove = css`
  ${fingerArea};

  &::before {
    inset: min(0px, 100% - ${fingerSize}) 0 0;
  }
`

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

  &:where(:hover:not(:disabled)) {
    background: linear-gradient(${orangeHover}, ${orangeDarkHover});
  }

  &:disabled {
    background: ${disabled};
    box-shadow: none;
    text-shadow: none;
    cursor: default;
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

  &:where(:hover:not(:disabled)) {
    background: ${cloud};
  }
`
