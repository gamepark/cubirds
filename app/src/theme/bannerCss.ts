import { css } from '@emotion/react'
import { cloud, displayFont, navy, navyDark } from './colors'
import { wireImage } from './wireCss'

/** The title of a window: a band of the rulebook, over the wire of the fences */
export const topBannerCss = css`
  position: absolute;
  z-index: 2;
  top: 0;
  left: 0;
  right: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  height: 1.95em;
  margin: 0;
  padding: 0 1.8em 0.12em;
  border-radius: 0.4em 0.4em 0 0;
  background:
    ${wireImage} center bottom 0.12em / auto 0.3em repeat-x,
    linear-gradient(${navy}, ${navyDark});
  color: ${cloud};
  font: ${displayFont};
  line-height: 1.05;
  text-align: center;
`

/** A smaller band, in a list or over a table */
export const bandCss = css`
  background:
    ${wireImage} center bottom 0.1em / auto 0.5em repeat-x,
    linear-gradient(${navy}, ${navyDark});
  color: ${cloud};
  text-align: center;
`
