import { css } from '@emotion/react'
import { cloud, flockFrame, flockFrameLight, frame, frameLight, navy, orangeEdge, softShadow } from './colors'

/** The framed examples of the rulebook: a tab over a rounded frame. They are orange, as the flocks, for what matters now */
export const tabCss = css`
  position: absolute;
  top: 0;
  box-sizing: border-box;
  background: ${frame};
  color: ${navy};
  text-align: center;
  white-space: nowrap;
`

export const activeTabCss = css`
  background: ${flockFrame};
  color: ${cloud};
  text-shadow: 0 0.05em 0.12em ${orangeEdge};
`

export const frameCss = css`
  position: absolute;
  box-sizing: border-box;
  border-style: solid;
  border-color: ${frame};
  background: ${frameLight};
  box-shadow: 0 0.2em 0.6em ${softShadow};
`

export const activeFrameCss = css`
  border-color: ${flockFrame};
  background: ${flockFrameLight};
`
