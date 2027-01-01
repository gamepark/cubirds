import { css } from '@emotion/react'
import { cloud, displayFont, navy, navyDark } from './colors'
import { wireImage } from './wireCss'

/** The title of a window: a band of the rulebook, over the wire of the fences */
export const dialogHeaderCss = css`
  padding-block: 0.4em 0.7em;
  background:
    ${wireImage} center bottom 0.15em / auto 0.45em repeat-x,
    linear-gradient(${navy}, ${navyDark});
  color: ${cloud};

  && h2 {
    font: ${displayFont};
    padding-inline: 0.25em;
    font-size: 1.5em;
    line-height: 1.1;
  }
`

/** A smaller band, in a list or over a table */
export const bandCss = css`
  background:
    ${wireImage} center bottom 0.1em / auto 0.5em repeat-x,
    linear-gradient(${navy}, ${navyDark});
  color: ${cloud};
  text-align: center;
`
