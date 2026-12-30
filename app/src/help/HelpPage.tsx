import { css } from '@emotion/react'
import { FC, PropsWithChildren, ReactNode } from 'react'
import { topBannerCss } from '../theme/bannerCss'

/** A title in the banner of the window, over its content */
export const HelpPage: FC<PropsWithChildren<{ title: ReactNode; className?: string }>> = ({ title, className, children }) => (
  <div css={pageCss} className={className}>
    <h2>{title}</h2>
    {children}
  </div>
)

const pageCss = css`
  max-width: 27em;
  line-height: 1.4;

  > h2 {
    ${topBannerCss};
    border-radius: 0.28em 0.28em 0 0;
    font-size: 1.5em;
  }

  p {
    margin: 0 0 0.7em;
  }
`
